"""Guard version identity, editorial choices and evidence boundaries."""
import unittest

from tools.site import check_matrix


class MatrixTest(unittest.TestCase):
    row = dict(hardware='G3', software='Platform', mod='Analog', air='5.8G', feature='图传', reception='眼镜直收',
               firmware='1', softwareVersion='2', build='3', airFirmware='NTSC',
               release='发布包', status='实机验证', checked='2026-12-31',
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
        latest = dict(self.row, highlight='最新发布')
        check_matrix([latest, dict(latest, feature='遥控', reception=None), dict(latest, hardware='N3'),
                      dict(latest, reception='网卡接收'), dict(latest, reception='独立接收器')])
        with self.assertRaisesRegex(ValueError, 'highlight'):
            check_matrix([latest, dict(latest, build='4')])

    def test_fix_must_be_tested_in_same_scheme(self):
        failure = dict(self.row, build='2', status='实测异常', source='https://example.org/issue',
                       fixSource=self.row['source'])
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
