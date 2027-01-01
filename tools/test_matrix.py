"""Guard version identity, editorial choices and evidence boundaries."""
import json
import unittest

from tools.site import OUT, check_matrix


class MatrixTest(unittest.TestCase):
    row = dict(hardware='G3', software='Platform', mod='Analog', air='5.8G', feature='图传', reception='眼镜直收',
               firmware='1', softwareVersion='2', build='3', airFirmware='NTSC',
               release='发布包', status='实机验证', checked='2026-12-31',
               versionType='正式版', verification='地面测试', maturity='地面验证', issue=None, received=True,reason='真机图传正常',
               note='真机测试记录', source='https://example.org/bench')

    def test_version_identity(self):
        check_matrix([self.row, dict(self.row, softwareVersion='2.1'), dict(self.row, build='4')])
        with self.assertRaisesRegex(ValueError, 'combination'):
            check_matrix([self.row, dict(self.row, note='补充来源不能新建同版记录')])

    def test_feature_and_reception(self):
        for change in (dict(feature='网卡'), dict(feature='遥控'), dict(reception=None),
                       dict(reception='无'), dict(kind='网卡')):
            with self.subTest(change=change), self.assertRaises(ValueError):
                check_matrix([dict(self.row, **change)])

    def test_highlight_scoped_to_scheme(self):
        with self.assertRaisesRegex(ValueError,'Recent test'):
            check_matrix([dict(self.row, highlight='近期实测',status='项目支持',verification='理论支持')])
        latest = dict(self.row, highlight='最新发布')
        check_matrix([latest, dict(latest, feature='遥控', reception=None), dict(latest, hardware='N3'),
                      dict(latest, reception='网卡接收'), dict(latest, reception='独立接收器')])
        with self.assertRaisesRegex(ValueError, 'highlight'):
            check_matrix([latest, dict(latest, build='4')])

    def test_fix_must_be_tested_in_same_scheme(self):
        failure = dict(self.row, build='2', status='实测异常', source='https://example.org/issue',
                       maturity='开发中', issue=dict(impact='阻断使用', text='冻结'), fixSource=self.row['source'])
        del failure['received']
        check_matrix([failure, self.row])
        with self.assertRaisesRegex(ValueError, 'fixSource'):
            check_matrix([failure, self.row, dict(self.row, build='4')])
        for change in (dict(hardware='N3'), dict(status='项目支持'), dict(source='https://example.org/other'),
                       dict(feature='遥控', reception=None), dict(reception='网卡接收')):
            with self.subTest(change=change), self.assertRaisesRegex(ValueError, 'fixSource'):
                check_matrix([failure, dict(self.row, **change)])

    def test_claims_require_evidence(self):
        for change in [dict(stability='实飞稳定'), dict(status='实飞记录', stability='实飞稳定'),
                       dict(highlight='同场对照'), dict(reports=[dict(title='重复', source=self.row['source'])]),
                       dict(reports=[dict(title='无效', source='http://example.org')])]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                check_matrix([dict(self.row, **change)])

    def test_scheme_endorsement_is_separate_from_versions(self):
        proof = dict(basis='上游标稳', source=self.row['source'], reason='固件 1 的组合明确标稳',
                     config='固件 1', community=[])
        endorsed = dict(self.row, stableProof=proof)
        check_matrix([endorsed])
        for change in [dict(maturity='稳定可用'), dict(air='P1（未分型）'),
                       dict(stableProof=dict(proof, basis='正式支持与社区实飞')),
                       dict(stableProof=dict(proof, source='https://example.org/unknown')),
                       dict(stableProof=dict(proof, basis='版本名叫 stable'))]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                check_matrix([dict(endorsed, **change)])
        url='https://example.org/flight'
        proof.update(basis='正式支持与社区实飞',community=[url])
        row = dict(self.row,source=url,build='4',status='实飞记录',verification='个人实飞',
                   maturity='初步可用',flights=[dict(pilot='A',source=url,scope='户外',detail='实飞反馈良好',
                       performance='本次未见异常',basis='作者明确反馈')])
        del row['received']
        with self.assertRaisesRegex(ValueError,'community'):
            check_matrix([endorsed,row])
        other='https://example.org/other'
        proof['community'].append(other)
        repeat=dict(row,source=other,build='5',flights=[dict(row['flights'][0],source=other)])
        with self.assertRaisesRegex(ValueError,'community'):
            check_matrix([endorsed,row,repeat])
        repeat['flights'][0]['pilot']='B'
        check_matrix([endorsed,row,repeat])
        for change in [dict(feature='遥控',reception=None),dict(air='另一个板型'),dict(software='其他软件'),
                       dict(reception='独立接收器'), dict(flights=[dict(row['flights'][0],performance='表现未说明')])]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                check_matrix([endorsed,repeat,dict(row,**change)])

    def test_no_inferred_ground_success(self):
        check_matrix([dict(self.row, versionType='开发版')])
        for change in [dict(maturity='初步可用'), dict(maturity='实验阶段'), dict(verification='个人实飞'),
                       dict(status='实测异常',issue=dict(impact='阻断使用',text='入口无响应')),
                       dict(received=False), dict(verification='理论支持'), dict(reason='')]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                check_matrix([dict(self.row, **change)])
        row=dict(self.row)
        del row['received']
        with self.assertRaises(ValueError):
            check_matrix([row])
        check_matrix([dict(row,status='实测异常',maturity='开发中',issue=dict(impact='阻断使用',text='未出图'))])

    def test_flight_scope_performance_and_sources(self):
        normal = dict(pilot='A', scope='第 1 次', source=self.row['source'], detail='NTSC 四天线两分钟正常',
                      performance='本次未见异常', basis='作者明确反馈')
        incident = dict(pilot='A', scope='第 2 次', source=self.row['source'], detail='重连延迟尖峰',
                        performance='有明显问题')
        row = dict(self.row, verification='个人实飞', status='实飞记录', maturity='实验阶段',
                   issue=dict(impact='影响使用',text='重连高延迟'), flights=[normal,incident])
        del row['received']
        check_matrix([row])
        check_matrix([dict(row, flights=[dict(incident, performance='表现未说明')], issue=None, maturity='初步可用')])
        for change in [dict(flights=[]),dict(issue=None),dict(maturity='初步可用',issue=None),dict(verification='多方实飞'),
                       dict(flights=[normal,normal]), dict(flights=[dict(incident,source='https://other.org')]),
                       dict(flights=[dict(incident,performance='本次未见异常')]),
                       dict(flights=[dict(normal,scope=' ')]),dict(flights=[dict(incident,performance='实飞稳定')])]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                check_matrix([dict(row,**change)])
        with self.assertRaises(ValueError):
            check_matrix([dict(self.row, flights=[normal])])

    def test_release_branch_and_platform_boundaries(self):
        records = json.loads((OUT/'compatibility.json').read_text())
        for hardware in ('DJI Goggles N3','DJI Goggles 3'):
            analog = [r for r in records if r['hardware']==hardware and r['mod']=='Analog FPV']
            package, = [r for r in analog if r['build']=='0.11.0' and r['versionType']=='正式版']
            branch, = [r for r in analog if r['build']=='PR #93']
            self.assertEqual((package['verification'], package['maturity']),('理论支持','开发中'))
            self.assertEqual((branch['verification'], branch['maturity']),('地面测试','地面验证'))
        versions = {r.get('softwareVersion'):r['maturity'] for r in records
                    if r['hardware']=='DJI Goggles N3' and r['mod']=='Analog FPV' and r['build']=='0.10.0'}
        self.assertEqual(versions[None],'开发中')
        self.assertEqual(versions['0.5.0-dev-b824d5ee'],'开发中')

    def test_factory_ground_evidence(self):
        rows=json.loads((OUT/'compatibility.json').read_text())
        stock=[r for r in rows if r['status']=='官方支持' and r['verification']=='地面测试']
        self.assertTrue(all(r['feature']=='图传' and r['maturity']=='地面验证'
                            and r['received'] and not r.get('flights') for r in stock))
        for model,limits in [('3',(20,15)),('N3',(24,19)),('2',(35,30)),('Integra',(35,30))]:
            for suffix,ms in zip(('',' Pro'), limits):
                r,=[v for v in stock if v['hardware']=='DJI Goggles '+model and v['air']=='O4 Air Unit'+suffix]
                self.assertEqual(r['latency']['result'],f'低至 {ms} ms')
                self.assertEqual(r['latency']['source'],'https://www.dji.com/o4-air-unit/specs')
                self.assertEqual('合列' in r['reason'],model in ('2','Integra'))
                self.assertEqual('竞速' in r['reason'],model in ('3','N3'))
        n3,=[v for v in stock if v['hardware']=='DJI Goggles N3' and v['air']=='Avata 2']
        self.assertIn('亮度 6',n3['reason'])
        for changes in [dict(received=False),dict(feature='遥控',reception=None),dict(received='仅下行')]:
            with self.assertRaises(ValueError):
                check_matrix([dict(n3,**changes)])

    def test_p1_review(self):
        records = json.loads((OUT/'compatibility.json').read_text())
        check_matrix(records)
        n3 = [r for r in records if r['hardware']=='DJI Goggles N3' and r['firmware']=='01.00.0900'
              and r['mod']=='fpvOS' and r['feature']=='图传']
        for build, kind, peak in [('dfc9c6e431','开发版','930.7'), ('c382a9a9（本地构建）','自编译版','936.6')]:
            row, = [r for r in n3 if r['build']==build]
            self.assertEqual((row['air'],row['versionType'],row['verification'],row['maturity']),
                             ('P1 AIO',kind,'个人实飞','实验阶段'))
            self.assertIn('betafpv,p1-aio',row['note'])
            self.assertIn('重连',row['issue']['text'])
            self.assertIn(peak,row['latency']['result'])
            self.assertEqual(len(row['flights']), 2 if build.startswith('dfc') else 1)
            self.assertEqual({f['performance'] for f in row['flights']},{'有明显问题'})
            self.assertIn(peak,row['flights'][-1]['detail'])
        beta = {r['air']:r for r in n3 if r['build']=='0.2.0-beta.1'}
        for board in ('P1 AIO','P1（未分型）'):
            self.assertIn(beta[board]['maturity'],('开发中','暂无进展'))
            self.assertNotIn('latency',beta[board])
        self.assertTrue(any(r['build']=='PR #25' and r['air']=='P1（未分型）'
                            and r['verification']=='地面测试' for r in n3))
