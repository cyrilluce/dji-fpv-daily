"""Build GitHub Pages under docs/ from the reviewed public reports."""
from datetime import date, datetime, timezone, timedelta
from email.utils import format_datetime
from hashlib import sha256
from html import escape as e, unescape
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree as ET
import argparse
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs'
URL = 'https://cyrilluce.github.io/dji-fpv-daily/'
GH = 'https://github.com/cyrilluce/dji-fpv-daily'
STATUS = ('官方支持','实飞记录','实机验证','作者验证','项目支持','待验证','实测异常','已移除')


# The scheme and version keys are independent of display labels and release dates.
SCHEME = ('hardware', 'software', 'mod', 'air', 'feature', 'reception')
RECEPTIONS = {'图传': ('眼镜直收','独立接收器','网卡接收'), '遥控': (None,)}
VERSION = ('firmware', 'softwareVersion', 'build', 'airFirmware', 'versionType')
HIGHLIGHTS = ('最新发布','近期实测','插件稳定版','修复版','同场对照')
STAGES = {'实机验证': ('连续运行','修复待复测'),
          '实飞记录': ('短飞验证','独立试飞','多方试飞','实飞稳定')}
TIMINGS = ('端到端','首像素','相对差值','机内计时','局部耗时','官方标称')
MATURITY = ('稳定可用','初步可用','实验阶段','地面验证','开发中')
VERSION_TYPES = ('正式版','测试版','开发版','自编译版','未知')
FLIGHTS = ('个人实飞','多方实飞','长期实飞')
VERIFICATION = ('证据不足','理论支持','地面测试',*FLIGHTS)
PERFORMANCES = ('本次未见异常','有轻微问题','有明显问题','表现未说明')


def check_flights(r, sources):
    stage = r['verification']
    flights = r.get('flights', [])
    if not isinstance(flights, list) or bool(flights) != (stage in FLIGHTS):
        raise ValueError(f'Expected flight reports only for flights: {r}')
    pilots, urls, scopes = set(), set(), set()
    for f in flights:
        if (not isinstance(f, dict) or set(f) - {'basis'} != {'pilot','scope','performance','detail','source'}
                or not all(isinstance(v, str) and v.strip() for v in f.values())
                or f['source'] not in sources or f['performance'] not in PERFORMANCES):
            raise ValueError(f'Invalid flight evidence: {f}')
        if f['performance'] == '本次未见异常':
            if f.get('basis') not in ('作者明确反馈','实测数据'):
                raise ValueError(f'Expected explicit flight assessment: {f}')
        elif 'basis' in f:
            raise ValueError(f'Unexpected basis: {f}')
        if f['performance'] == '有明显问题' and (not r['issue'] or r['issue']['impact'] not in ('影响使用','阻断使用')):
            raise ValueError(f'Review flight issue: {f}')
        pilot = f['pilot'].strip().casefold()
        key = (pilot, f['scope'].strip())
        if key in scopes:
            raise ValueError(f'Duplicate flight scope: {f}')
        scopes.add(key)
        pilots.add(pilot)
        urls.add(f['source'])
    multiple = stage == '多方实飞' or r.get('stability') in ('多方试飞','实飞稳定')
    if (stage == '个人实飞' and len(pilots) != 1) or (multiple and min(len(pilots), len(urls)) < 2):
        raise ValueError(f'Check independent pilots and sources: {r}')


def check_maturity(r, sources):
    grade, kind, stage = r['maturity'], r['versionType'], r['verification']
    status, issue = r['status'], r['issue']
    if grade not in (*MATURITY,'暂无进展') or kind not in VERSION_TYPES or stage not in VERIFICATION:
        raise ValueError(f'Invalid maturity, version type or verification: {r}')
    if issue is not None and (not isinstance(issue, dict) or set(issue) != {'impact','text'}
            or issue['impact'] not in ('使用限制','风险提示','影响使用','阻断使用')
            or not isinstance(issue['text'], str) or not issue['text'].strip()):
        raise ValueError(f'Invalid issue: {r}')
    impact = issue and issue['impact']
    flown = stage in FLIGHTS
    tested = stage == '地面测试' or flown
    factory_test = (status == '官方支持' and stage == '地面测试'
                    and r['software'] == '原厂固件' and r['feature'] == '图传')
    if (tested != (factory_test or status in ('实机验证','作者验证','实飞记录','实测异常'))
            or (flown and status not in ('实飞记录','实测异常'))
            or (status == '实飞记录' and not flown)
            or (status == '实测异常' and impact not in ('影响使用','阻断使用'))
            or ((status == '已移除' or r['release'] == '无对应包') and stage != '证据不足')):
        raise ValueError(f'Conflicting verification: {r}')
    received = r.get('received')
    downlink_only = received == '仅下行' and r['feature'] == '图传' and impact == '阻断使用'
    ran = flown or received is True or downlink_only
    if ('received' in r and ((received is not True and not downlink_only) or stage != '地面测试')
            or (factory_test and (grade != '地面验证' or received is not True))
            or ('preferred' in r and r['preferred'] is not True)
            or (impact == '阻断使用' and status != '实测异常')
            or (grade == '初步可用' and (not flown or impact in ('影响使用','阻断使用')))
            or (grade == '实验阶段' and (not ran or impact not in ('影响使用','阻断使用')))
            or (grade == '地面验证' and (not ran or flown or status == '实测异常'))
            or (grade in ('开发中','暂无进展') and ran)
            or grade == '稳定可用'):
        raise ValueError(f'Conflicting maturity: {r}')
    check_flights(r, sources)


def check_proof(r, sources, data):
    proof = r['stableProof']
    if (not isinstance(proof, dict) or set(proof) != {'basis','reason','source','config','community'}
            or not all(isinstance(proof[k],str) and proof[k].strip() for k in proof if k != 'community')
            or proof['basis'] not in ('上游标稳','正式支持与社区实飞')
            or proof['source'] not in sources or '未分型' in r['air']+r['hardware']
            or not isinstance(proof['community'],list)
            or not all(isinstance(url,str) for url in proof['community'])):
        raise ValueError(f'Invalid scheme endorsement: {proof}')
    urls = set(proof['community'])
    flights = [f for v in data if all(v.get(k)==r[k] for k in SCHEME)
               for f in v.get('flights',[]) if f['source'] in urls]
    normal = [f for f in flights if f['performance'] in ('本次未见异常','有轻微问题')]
    if (len(urls) != len(proof['community']) or urls != {f['source'] for f in flights}
            or (proof['basis'] == '正式支持与社区实飞' and
                (len({f['pilot'].strip().casefold() for f in normal}) <= 1
                 or len({f['source'] for f in normal}) <= 1))):
        raise ValueError(f'Check community evidence in this scheme: {proof}')


def check_source(url):
    u = urlparse(url)
    if u.scheme != 'https' or not u.hostname or u.username is not None:
        raise ValueError(f'Invalid evidence URL: {url}')


def check_reports(r):
    urls = {r['source']}
    if 'reports' in r and not isinstance(r['reports'], list):
        raise ValueError('Expected a list of additional reports')
    for report in r.get('reports', []):
        if (not isinstance(report, dict) or set(report) != {'title','source'}
                or not all(isinstance(v, str) and v.strip() for v in report.values())
                or report['source'] in urls):
            raise ValueError(f'Invalid or duplicate report: {report}')
        check_source(report['source'])
        urls.add(report['source'])
    return urls


def check_matrix(data):
    keys = set(SCHEME + VERSION) | {'release','status','note','source','checked','verification','maturity','issue','reason'}
    keys.remove('softwareVersion')
    optional = {'stability','latency','softwareVersion','reports','highlight','fixSource','flights','stableProof','config','preferred','received'}
    marked = set()
    seen = set()
    for r in data:
        if set(r) - optional != keys:
            raise ValueError(f'Invalid fields: {r}')
        for k in (keys - {'issue'}) | (r.keys() & {'softwareVersion','highlight','fixSource','config'}):
            if k in ('mod', 'build', 'reception') and r[k] is None:
                continue
            if not isinstance(r[k],str) or not r[k].strip():
                raise ValueError(f'Invalid {k} in {r}')
        check_source(r['source'])
        sources = check_reports(r)
        scheme = tuple(r[k] for k in SCHEME)
        if 'stableProof' in r:
            check_proof(r, sources, data)
        if 'fixSource' in r:
            fixes = [v for v in data if v is not r and v.get('source') == r['fixSource'] and all(v.get(k) == r[k] for k in SCHEME)]
            if (r['status'] != '实测异常' or len(fixes) != 1
                    or fixes[0].get('status') not in ('实机验证','实飞记录','作者验证')
                    or fixes[0].get('maturity') in ('开发中','暂无进展')):
                raise ValueError(f'Expected one tested fixSource in the same scheme: {r}')
        if 'highlight' in r:
            slot = (scheme, r['highlight'])
            if r['highlight'] not in HIGHLIGHTS or slot in marked:
                raise ValueError(f'Invalid or duplicate highlight: {slot}')
            if r['highlight']=='同场对照' and (not r['build'] or 'latency' not in r):
                raise ValueError(f'Comparison needs a build and measurement: {r}')
            if r['highlight']=='近期实测' and r['verification'] not in ('地面测试', *FLIGHTS):
                raise ValueError(f'Recent test needs measured evidence: {r}')
            marked.add(slot)
        if 'stability' in r and r['stability'] not in STAGES.get(r['status'], ()):
            raise ValueError(f'Conflicting stability evidence: {r}')
        check_maturity(r, sources)
        if 'latency' in r:
            m = r['latency']
            if (not isinstance(m, dict) or set(m) - {'source'} != {'type','result','test'}
                    or not all(isinstance(v, str) and v.strip() for v in m.values())
                    or m['type'] not in TIMINGS
                    or 'ms' not in m['result']):
                raise ValueError(f'Invalid latency evidence: {r}')
            if 'source' in m:
                check_source(m['source'])
        identity = scheme + tuple(r.get(k) for k in VERSION)
        if r['reception'] not in RECEPTIONS.get(r['feature'], ()):
            raise ValueError(f'Invalid feature/reception combination: {identity}')
        if identity in seen or r['status'] not in STATUS:
            raise ValueError(f'Check compatibility combination {identity}')
        date.fromisoformat(r['checked'])
        seen.add(identity)


def markdown(source, text, base):
    body = subprocess.check_output(['pandoc','-f','gfm-raw_html','-t','html5','--wrap=none'],
                                   input=text, text=True)
    def url(match):
        raw = unescape(match[1])
        if raw.startswith('https://'):
            return f'href="{e(raw)}" target="_blank" rel="noopener noreferrer"'
        if raw.startswith('#'):
            return f'href="{e(raw)}"'
        dest = (source.parent / raw).resolve().relative_to(ROOT).as_posix()
        if dest == 'README.md':
            link = base
        elif dest == 'daily/README.md':
            link = base+'archive/'
        elif dest == 'summary.md':
            link = base+'summary/'
        elif dest.startswith('skills/'):
            link = GH+'/blob/main/'+dest
        elif re.fullmatch(r'daily/\d{4}-\d{2}-\d{2}/(README.md|brief.txt|sources.md)',dest):
            link = base+dest.rsplit('/',1)[0]+'/'+{'README.md':'','sources.md':'#sources','brief.txt':'#brief'}[dest.split('/')[-1]]
        else:
            raise ValueError(f'Unexpected Markdown link: {raw}')
        return 'href="'+e(link)+'"'
    body = re.sub(r'href="([^"]+)"',url,body)
    body = re.sub(r'<colgroup>.*?</colgroup>','',body,flags=re.S)
    return re.sub(r'<table[^>]*>', '<div class="scroll"><table>',body).replace('</table>', '</table></div>')


def asset(name):
    path = 'assets/' + name
    version = sha256((OUT/path).read_bytes()).hexdigest()[:12]
    return f'{path}?v={version}'


def shell(path, title, active, content, description):
    base = '../' * path.count('/') or './'
    modules = {'': ('matrix',), 'matrix/': ('matrix', 'matrix-image')}.get(path, ())
    preloads = ''.join(f'<link rel="modulepreload" id="{name}-module" href="{base}{asset(name + ".js")}">'
                       for name in modules)
    nav = ''.join(f'<a href="{base+link}" class="{"current" if active==name else ""}">{name}</a>'
                  for link,name in [('', '今日速览'),('matrix/','兼容矩阵'),('archive/','日报归档'),('summary/','阶段总结')])
    return f'''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)} · FPV 日报</title><meta name="description" content="{e(description)}">
<link rel="canonical" href="{URL+path}"><meta property="og:title" content="{e(title)} · FPV 日报">
<meta property="og:description" content="{e(description)}"><meta property="og:url" content="{URL+path}">
<link rel="icon" href="{base}assets/mark.svg">
<link rel="stylesheet" href="{base}{asset('theme.css')}"><link rel="stylesheet" href="{base}{asset('site.css')}">
<link rel="alternate" type="application/rss+xml" href="{base}feed.xml" title="FPV 日报">
{preloads}<script defer src="{base}{asset('site.js')}"></script></head>
<body data-base="{base}"><header><div class="wrap bar">
<a class="brand" href="{base}"><img src="{base}assets/mark.svg" width="40" height="35" alt="">FPV 日报</a>
<nav>{nav}</nav>
<div class="external"><a aria-label="RSS 订阅" title="RSS 订阅" href="{base}feed.xml"><svg viewBox="0 0 24 24"><circle cx="5" cy="19" r="2.3" fill="currentColor" stroke="none"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/></svg></a>
<a href="{GH}" target="_blank" rel="noopener" aria-label="GitHub 仓库"><svg viewBox="0 0 24 24"><path d="M9 21v-3c-4 1-4-2-6-2m12 5v-3c0-1-.3-1.8-1-2.3 4.8-.6 6.8-2.6 6.8-6.4 0-1.6-.6-2.7-1.6-3.7.3-1 .4-2.5-.2-3.6-1.4.1-2.8.7-4 1.6a14 14 0 0 0-6 0C8 2.8 6.4 2 5 2c-.5 1.2-.5 2.6-.1 3.6C3.8 6.7 3.3 8 3.3 9.4c0 3.6 1.8 5.6 6.6 6.3-.6.5-.9 1.2-.9 2.5"/></svg>GitHub</a></div></div></header>
<main class="wrap">{content}</main>
<footer class="wrap"><span>FPV 日报　/　独立社区资料汇编</span><span><a href="{GH}/blob/main/skills/dji-fpv-daily/references/sources.md">信息源</a>　<a href="{base}feed.xml">RSS</a>　<a href="{GH}/issues">提交反馈 ↗</a></span></footer>
<div id="notice" role="status"></div></body></html>'''


def read(day):
    directory = ROOT/'daily'/day
    detail = directory/'README.md'
    src = directory/'sources.md'
    brief = (directory/'brief.txt').read_text().strip()
    lines = [line.strip() for line in brief.splitlines() if line.strip()]
    groups = {}
    if brief.startswith('本期速览｜'):
        clock = re.fullmatch(r'截至北京时间 (\d\d:\d\d)', lines[1])
        notes = []
        entries = iter(lines[2:-2])
        for line in entries:
            if line.startswith(('🥽 ', '📡 ', '📺 ', '📱 ', '🎮 ')):
                if len(notes)+1 in groups:
                    raise ValueError(f'{day}: empty brief group')
                groups[len(notes)+1] = line
                continue
            body = next(entries, '')
            if not groups or not re.fullmatch(r'[^。｜]+｜[^。｜]+', line) or not body or '｜' in body or body[0] in '🥽📡📺📱🎮':
                raise ValueError(f'{day}: invalid brief line: {line}')
            notes.append(line + '。' + body)
        if len(notes)+1 in groups:
            raise ValueError(f'{day}: missing brief text')
    else:
        notes = [re.sub(r'^[①-⑳\d.、 ]+', '', s) for s in lines[1:-1]]
        clock = re.search(r'(\d\d:\d\d)',lines[0])
    if not clock or not notes:
        raise ValueError('Expected cutoff time in brief title and at least one news item')
    return detail,src,brief,notes,clock[1],groups


def copy_button():
    return '<button class="btn" data-copy="brief-text"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"/></svg>复制群聊速览</button>'


def front(day, count):
    _,src,brief,notes,clock,groups=read(day)
    href=f'daily/{day}/'
    items=''
    for i,line in enumerate(notes,1):
        if i in groups:
            items+=f'<h3>{e(groups[i])}</h3>'
        title,_,body=line.partition('。')
        if not body:
            title,body=line,''
        items+=f'<a class="news" href="{href}#item-{i}"><b>{i:02d}</b><div><h3>{e(title)}</h3><p>{e(body)}</p></div><span>↗</span></a>'
    heading='今日看点'
    if groups:
        heading=e(brief.splitlines()[0])
        items+=f'<p><a href="{href}#details">技术详报</a> · <a href="matrix/">兼容性矩阵</a></p>'
    events=[]
    for line in src.read_text().splitlines():
        cells=[c.strip() for c in line.strip('|').split('|')]
        if len(cells)==3 and re.match(r'\d\d:\d\d',cells[0]):
            events.append((cells[0][-5:],cells[1]))
    recent=''.join(f'<a href="{href}#sources"><time>{e(t)}</time>{e(msg)}</a>' for t,msg in sorted(events,reverse=True)[:5])
    return f'''<section class="hero"><div class="stamp"><i></i>第 {count:03d} 期　 /　{day.replace('-','.')}　 {clock} 北京时间</div>
<h1>DJI 眼镜与开放 FPV</h1><p>追踪图传、接收硬件与开源社区的每日进展</p>
<div class="actions"><a class="btn primary" href="{href}">阅读完整日报 <span>→</span></a>{copy_button()}</div>
<textarea hidden id="brief-text">{e(brief)}</textarea></section>
<div class="columns"><section class="paper newsbox"><div class="head"><h2>{heading}</h2><a href="{href}#sources">事件与来源 ↗</a></div>{items}</section>
<aside><section class="paper quick"><h2>兼容速查</h2><p>查找眼镜、接收器与天空端的组合</p>
<form action="matrix/" id="quick"><label>地面硬件<select name="hardware"><option value="">全部硬件</option></select></label>
<label>天空端<select name="air"><option value="">全部天空端</option></select></label>
<button class="btn accent">查看兼容矩阵 <span>→</span></button></form>
<small id="stats"></small></section>
<section class="paper updates"><div class="head"><h2>最近动态</h2><a href="{href}#sources">全部 →</a></div>{recent}</section></aside></div>'''


def matrix_view():
    fields={'hardware':'硬件平台','firmware':'固件 / 环境','reception':'接收方式','software':'软件平台','mod':'MOD','air':'天空端','build':'构建 / 版本',
            'maturity':'方案最高阶段','versionType':'版本类型','verification':'验证程度','performance':'实飞表现','status':'原始状态','stability':'测试细节','timing':'延迟口径'}
    features=''.join(f'<button data-feature="{name}">{name or "全部"}</button>' for name in ('', *RECEPTIONS))
    filters=''.join(f'<details name="filters" data-field="{k}"><summary>{title}<span>全部</span></summary>'
                    f'<div class="choices" role="group" aria-label="{title}"></div></details>' for k,title in fields.items())
    return f'''<section class="intro"><div class="stamp"><i></i><span id="checked">兼容性记录</span></div>
<h1>兼容矩阵</h1><p>看各搭配的历史最高阶段。新包未测或后来遇到故障，保留过去的成果。</p></section>
<section id="matrix" class="paper" data-performances="{" ".join(PERFORMANCES)} 暂无实飞" data-grades="{" ".join(MATURITY)}" data-verification="{" ".join(VERIFICATION)}" data-types="{" ".join(VERSION_TYPES)}" data-scheme="{" ".join(SCHEME)}" data-highlights="{" ".join(HIGHLIGHTS)}" data-timings="{" ".join(TIMINGS)}" data-receptions="{" ".join(RECEPTIONS['图传'])}"><form id="filters"><div class="tools"><input type="search" name="q" aria-label="关键词" placeholder="搜索型号、固件或关键词，如 N3、0900、P1 AIO">
<button type="reset" class="text">重置筛选</button><button type="button" class="btn" id="share">复制筛选链接</button>
<button type="button" class="btn primary" id="copy-matrix" hidden>复制矩阵图</button></div>
<details id="criteria" open><summary>筛选设备、版本与实测<span></span></summary><div class="fields">{filters}</div></details></form>
<div class="switches"><div class="group" role="group" aria-label="功能">{features}</div>
<span id="total" aria-live="polite"></span><div class="group"><button data-view="grid">交叉表</button><button data-view="list">列表</button></div></div>
<div class="legend" hidden></div>
<div id="results">载入数据中…</div>
<details class="guide"><summary>如何理解历史阶段与实飞表现？</summary>同一方案跨版本看历史，图传、遥控与板型分开核实。稳定可用表示上游明确将该搭配标稳，或正式支持并有充分社区正常实飞佐证。初步可用表示实飞基本可用，验证有限。实验阶段表示曾运行但有明显问题。地面验证表示真机测试成功，未确认实飞。灰色表示有开发进展或仅有支持声明。原厂只列兼容而无实测时，显示“官方支持 · 未收录实测”。“—”表示暂无进展。带方案名的格子可查限制和原始证据。筛选版本只比较匹配记录，不沿用方案标稳。一次实飞命中筛选会保留同版其他结果，表现未说明不代表无异常。延迟只在相同测法与配置下可比。<a href="../compatibility.json">查看数据 ↗</a></details></section>
<dialog id="evidence"><form method="dialog"><button aria-label="关闭">×</button></form><div id="record"></div></dialog>'''


def report(day):
    detail,src,brief,notes,_,groups=read(day)
    lines=detail.read_text().splitlines()
    text='\n'.join(line for line in lines[1:] if not line.startswith('[群聊速览]'))
    if groups:
        blurb=f'<h2 id="brief">{e(brief.splitlines()[0])}</h2>'
        for i,line in enumerate(notes,1):
            if i in groups:
                blurb+=f'<h3>{e(groups[i])}</h3>'
            title,_,body=line.partition('。')
            blurb+=f'<p id="item-{i}"><strong>{e(title)}</strong><br>{e(body)}</p>'
        blurb+='<p><a href="#details">技术详报</a> · <a href="../../matrix/">兼容性矩阵</a></p><h2 id="details">技术详报</h2>'
    else:
        items=''.join(f'<li id="item-{i}">{e(line)}</li>' for i,line in enumerate(notes,1))
        blurb=f'<h2 id="brief">本期速览</h2><ol>{items}</ol>'
    log='\n'.join(src.read_text().splitlines()[1:])
    return f'''<article class="paper long"><div class="stamp"><a href="../../archive/">← 日报归档</a>　 /　{day}</div>
<h1>DJI 眼镜与开放 FPV 日报</h1><div class="actions">{copy_button()}<a class="btn primary" href="../../matrix/">查兼容矩阵 →</a><a href="#sources">查看来源 ↓</a></div>
<textarea hidden id="brief-text">{e(brief)}</textarea>
{blurb}
{markdown(detail,text,'../../')}
<h2 id="sources">当期事件与证据</h2>
{markdown(src,log,'../../')}
</article>'''


def build(check):
    data=json.loads((OUT/'compatibility.json').read_text())
    check_matrix(data)
    files={}
    days=sorted([p.parent.name for p in (ROOT/'daily').glob('????-??-??/brief.txt')],reverse=True)
    day=days[0]
    def page(path,title,active,content,desc):
        files[path+'index.html']=shell(path,title,active,content,desc)
    page('', 'DJI 眼镜与开放 FPV', '今日速览',front(day,len(days)),read(day)[3][0])
    page('matrix/','兼容矩阵','兼容矩阵',matrix_view(),'眼镜与接收器 × 软件平台 × MOD × 天空端，按机型查历史最高阶段、版本、已知问题与原始证据。')
    summary=ROOT/'summary.md'
    page('summary/','阶段总结','阶段总结','<article class="paper long">'+markdown(summary,summary.read_text(),'../')+'</article>','按用途了解当前能用的设备组合、实测范围和限制。')
    archive='<section class="intro"><h1>日报归档</h1><p>按日期回看速览、详报和当期原始记录。</p></section><section class="paper archive"><input id="search" type="search" placeholder="搜索日期、标题或速览" aria-label="搜索归档">'
    feed=ET.Element('rss',version='2.0')
    channel=ET.SubElement(feed,'channel')
    for k,v in [('title','DJI 眼镜与开放 FPV 日报'),('link',URL),('description','社区进展、实测与兼容矩阵'),('language','zh-CN')]:
        ET.SubElement(channel,k).text=v
    for i,d in enumerate(days):
        _,_,_,notes,clock,_=read(d)
        path='daily/'+d+'/'
        page(path,d+' 日报','日报归档',report(d),notes[0])
        title=notes[0].partition('。')[0]
        archive+=f'<a href="../{path}" data-search="{e(d+" "+" ".join(notes))}"><time>{d}</time><div><h3>{e(title)}</h3><p>{e(" · ".join(line.partition("。")[0] for line in notes[1:4]))}</p></div><span>→</span></a>'
        if i<30:
            post=ET.SubElement(channel,'item')
            stamp=datetime.fromisoformat(d+'T'+clock).replace(tzinfo=timezone(timedelta(hours=8)))
            for key,v in [('title',d+' · '+title),('link',URL+path),('guid',URL+path),('pubDate',format_datetime(stamp)),('description','<br/><br/>'.join(map(e,notes)))]:
                ET.SubElement(post,key).text=v
    archive+='<p hidden id="empty">没有匹配的日报，试试其他关键词。</p></section>'
    page('archive/','日报归档','日报归档',archive,'历史速览、技术详报与事件来源')
    files['feed.xml']=ET.tostring(feed,encoding='unicode',xml_declaration=True)
    for name,text in files.items():
        p=OUT/name
        if check:
            if not p.exists() or p.read_text()!=text:
                raise ValueError('Stale page: '+name)
        else:
            p.parent.mkdir(parents=True,exist_ok=True)
            p.write_text(text)
    print(f'{len(days)} editions, {len(data)} combinations, {len(files)} generated files')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    build(parser.parse_args().check)
