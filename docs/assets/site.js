'use strict';
const $ = (query, root = document) => root.querySelector(query);
const all = (query, root = document) => Array.from(root.querySelectorAll(query));
const safe = value => String(value ?? '').replace(/[&<>"']/g, c => (
  {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const unique = list => [...new Set(list)];
const plain = value => String(value).toLowerCase().replace(/[-.\s]/gu,'');
// Shared links can outlive the labels shown in the filters.
const oldLabels=new Map([['台架出图','实机验证'],['仅台架','暂无实飞'],['连续台架','连续运行'],['台架','实机验证']]);
const currentLabel=value=>oldLabels.get(value)||value;
let timer;
function notice(message) {
  const box = $('#notice');
  box.textContent = message;
  box.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => box.classList.remove('show'), 2400);
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    notice('已复制到剪贴板');
  } catch {
    const input = document.createElement('textarea');
    input.value = text;
    (document.querySelector('dialog[open]') || document.body).append(input);
    input.select();
    const ok = document.execCommand('copy');
    input.remove();
    if (ok) notice('已复制到剪贴板');
    else window.prompt('请手动复制', text);
  }
}
all('[data-copy]').forEach(button => button.onclick = () => copy(document.getElementById(button.dataset.copy).value));
if ($('#search')) {
  $('#search').oninput = function () {
    const rows = all('[data-search]');
    rows.forEach(row => row.hidden = !plain(row.dataset.search).includes(plain(this.value)));
    $('#empty').hidden = rows.some(row => !row.hidden);
  };
}

function badge(state,label=state) {
  return '<span class="badge" data-status="'+safe(state)+'">'+safe(label)+'</span>';
}
function splitCell(top,sub) {
  return '<div>'+safe(top || '无')+'</div>'+(sub ? '<small>'+safe(sub)+'</small>' : '');
}
// 排序只影响展示。暂未排序的新型号放在 DJI 原厂天空端之前。
const hardwareOrder=[
  'DJI Goggles 3','DJI Goggles N3','DJI Goggles 2','DJI Goggles Integra',
  'DJI FPV Goggles V2','DJI FPV Goggles V1','RTL8812BU','Ascent VRX Pro','Ascent VRX',
  'BETAFPV VR04 HD','P1 HD VRX 标准版','BETAFPV VR04 HD Pro','MT7921AU',
  'P1 HD VRX Nano','Skyzone SteadyDigital','HGLRC Draco VRX','USB 网卡（未分型）'
];
const airOrder=[
  '5.8G 模拟','HDZero','Walksnail Moonlight','Ascent Lite','Ascent Lite+',
  'P1 AIO','P1 Air','P1（未分型）','fpvOS（未分型）'
];
const djiAir=['O4 Air Unit Pro','O4 Air Unit','O3 Air Unit','DJI FPV Air Unit（初代）','Avata 2','Neo'];
function ordered(values,first,last=[]) {
  const present=new Set(values);
  const extra=[...present].filter(v=>!first.includes(v)&&!last.includes(v));
  return [...first,...extra,...last].filter(v=>present.has(v));
}
function platform(r) {
  const name=r.software==='Visor' ? 'Visor Core' : r.software;
  return [name,r.softwareVersion].filter(Boolean).join(' ');
}
function firmware(r) {
  if(r.firmware==='未注明') return '';
  return (r.hardware.startsWith('DJI ') && r.software!=='原厂固件' ? 'DJI 固件 ' : '')+r.firmware;
}
function modBuild(r) {
  return r.build || (r.mod!=='无 MOD' ? '版本未知' : '');
}
function timingText(r) {
  return r.latency ? r.timing+' · '+r.latency.result : '延迟未收录';
}
function featureLabel(r,{showFeature=true,showReception=true}={}) {
  return [showFeature && r.feature,showReception && r.reception].filter(Boolean).join(' · ');
}
function listView(data) {
  let html='<div class="scroll"><table class="list"><thead><tr>'+
    ['地面硬件','软件平台 / 固件','MOD / 版本','天空端 / 固件','验证情况','稳定性 / 延迟','核对日'].map(s=>'<th>'+s+'</th>').join('')+
    '<th></th></tr></thead><tbody>';
  for(const r of data) {
    html+='<tr data-id="'+r.id+'"><td><button class="detail">'+safe(r.hardware)+'</button><small>'+safe(featureLabel(r))+'</small></td>'+
      '<td>'+splitCell(platform(r),firmware(r))+'</td><td>'+splitCell(r.mod,modBuild(r))+'</td><td>'+splitCell(r.air,r.airFirmware)+'</td>'+
      '<td>'+badge(r.status)+'<small>'+safe(r.release)+'</small></td>'+
      '<td>'+splitCell(r.stability,timingText(r))+'</td><td>'+safe(r.checked)+'</td><td>›</td></tr>';
  }
  return html+'</tbody></table></div>';
}
function cardHeading(name,...tags) {
  const label=tags.filter(Boolean).join(' · ');
  return '<strong>'+safe(name)+(label?'<span>'+safe(label)+'</span>':'')+'</strong>';
}
function gridOption(r,tag) {
  const version=(name,value)=>value&&value!=='未注明' ? name+' '+value : name;
  const details=r.mod==='无 MOD'
    ? [version(platform(r),r.build),firmware(r)]
    : [platform(r),version('MOD '+r.mod,modBuild(r)),firmware(r)];
  if(r.airFirmware!=='未注明') details.push('天空端 '+r.airFirmware);
  if(r.stability==='未评估' || (r.mod!=='无 MOD' && !r.build)) details.push(r.release);
  if(r.status==='实飞记录' || (r.status==='实机验证' && r.stability!=='暂无实飞')) details.push(r.stability);
  if(r.latency) details.push(timingText(r));
  return '<button data-id="'+r.id+'" data-status="'+safe(r.status)+'" title="'+safe(r.note)+'">'+
    cardHeading(r.status,tag)+
    details.filter(Boolean).map(text=>'<span>'+safe(text)+'</span>').join('')+'</button>';
}
// Filter exact records first. Never copy a measurement between builds.
function schemes(rows,fields,highlights) {
  const groups=new Map();
  for(const r of rows) {
    const key=JSON.stringify(fields.map(k=>r[k]));
    if(!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(r);
  }
  function rank(r) {
    return r.highlight ? highlights.indexOf(r.highlight) : highlights.length;
  }
  return Array.from(groups.values(),group=>group.sort((a,b)=>rank(a)-rank(b)));
}
// Release order selects the build to show. Evidence order selects the card's color.
const flightStages=['实飞稳定','多方试飞','独立试飞','单方试飞','短飞验证'];
const issues=['实测异常','已移除'];
const evidenceOrder=[...flightStages,'实飞记录','官方支持','连续运行','实机验证','作者验证','项目支持',...issues,'待验证'];
function bestEvidence(group) {
  for(const level of evidenceOrder) {
    const record=group.find(v=>v.stability===level||v.status===level);
    if(record)return record;
  }
  return group[0];
}
function schemeName(r) {
  return r.software+(r.mod==='无 MOD' ? '' : ' · '+r.mod);
}
function variantName(r) {
  return [r.highlight||r.release,r.build].filter(Boolean).join(' ');
}
function groupCard(group,tag) {
  if(group.length===1)return gridOption(group[0],tag);
  // Only retire an alert while its documented fix is in the filtered group.
  const summary=group.filter(v=>!v.fixSource || !group.some(fix=>fix.source===v.fixSource));
  const r=summary[0];
  const best=bestEvidence(summary);
  const grade=best.stability==='多方试飞' ? '多方实飞'
    : ['实飞稳定','短飞验证','连续运行'].includes(best.stability) ? best.stability : best.status;
  const lines=[];
  function line(text,status) {
    if(!text)return;
    const warn=issues.includes(status) && status!==best.status;
    lines.push(warn ? badge(status,text) : '<span>'+safe(text)+'</span>');
  }
  if(best!==r) {
    const version=best.build || (best.softwareVersion && platform(best)) || firmware(best);
    line(grade+' · '+(version||'版号未注明'));
  }
  line(variantName(r)+' · '+(best===r?grade:r.status),r.status);
  line(firmware(r));
  if(r.stability==='修复待复测')line(r.stability);
  for(const issue of issues) {
    if(issue===r.status || issue===best.status)continue;
    const affected=summary.filter(v=>v.status===issue);
    if(!affected.length)continue;
    const label=affected.length===1 && affected[0].build ? affected[0].build : affected.length+' 条记录';
    line(label+' · '+issue,issue);
  }
  const measured=group.find(v=>v.highlight==='同场对照'&&v.latency);
  if(measured)line(measured.build+' · '+timingText(measured));
  else if(r.latency)line(timingText(r));
  const title=group.map(v=>[variantName(v),firmware(v),v.status,v.latency&&timingText(v)].filter(Boolean).join(' · ')).join('\n');
  return '<button data-ids="'+group.map(v=>v.id).join(',')+'" data-status="'+safe(best.status)+'" title="'+safe(title)+'" aria-haspopup="dialog">'+
    cardHeading(schemeName(r),tag,group.length+' 条 ›')+
    lines.join('')+'</button>';
}
function gridCell(groups) {
  if(!groups)return '<td>—</td>';
  const mixed=unique(groups.map(([r])=>r.feature)).length>1;
  const showReception=unique(groups.map(([r])=>r.reception).filter(Boolean)).length>1;
  const cards=groups.map(group=>{
    const r=group[0];
    return groupCard(group,featureLabel(r,{showFeature:mixed || r.feature==='遥控',showReception}));
  });
  return '<td><div>'+cards.join('')+'</div></td>';
}
function gridView(groups,axes) {
  const cells=new Map();
  const present=new Set();
  for(const group of groups) {
    const {hardware,air}=group[0];
    present.add(air);
    if(!cells.has(hardware)) cells.set(hardware,new Map());
    const row=cells.get(hardware);
    if(!row.has(air))row.set(air,[]);
    row.get(air).push(group);
  }
  const cols=axes.air.filter(air=>present.has(air));
  let html='<div class="scroll" tabindex="0"><table class="cross"><thead><tr><th scope="col">地面硬件</th>'+
    cols.map(c=>'<th scope="col">'+safe(c)+'</th>').join('')+'</tr></thead><tbody>';
  for(const hardware of axes.hardware) {
    const row=cells.get(hardware);
    if(!row)continue;
    html+='<tr><th scope="row">'+safe(hardware)+'</th>';
    for(const air of cols)html+=gridCell(row.get(air));
    html+='</tr>';
  }
  return '<p class="hint">底色表示筛选范围内的最佳验证结果，可能来自旧版。点击查看各版本证据。</p>'+html+'</tbody></table></div>';
}
function evidence(url,label) {
  return '<a class="btn" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(label)+' ↗</a>';
}
function recordDetails(r) {
  const pairs=[['软件平台',platform(r)],['固件 / 环境',firmware(r)||'未注明'],
    ['MOD / 版本',[r.mod,modBuild(r)].filter(Boolean).join(' · ')],['天空端固件',r.airFirmware],
    ['实飞稳定性',r.stability],['延迟',timingText(r)]];
  return '<div class="stamp">'+safe(featureLabel(r))+'　 /　'+safe(r.checked)+' 核对</div>'+badge(r.status)+'　'+safe(r.release)+
    '<dl>'+pairs.map(([k,v])=>'<dt>'+k+'</dt><dd>'+safe(v)+'</dd>').join('')+
    '</dl><p>'+safe(r.note)+'</p>'+(r.latency?'<p><b>延迟测试</b>　'+safe(r.latency.test)+'</p>':'')+
    '<div class="actions">'+evidence(r.source,'原始证据')+(r.fixSource?evidence(r.fixSource,'后续修复说明'):'')+
    (r.reports||[]).map(x=>evidence(x.source,x.title)).join('')+
    (r.latency?.source?evidence(r.latency.source,'延迟来源'):'')+'</div>';
}
function recordView(group) {
  const r=group[0];
  const title='<h2>'+safe(r.hardware)+' × '+safe(r.air)+'</h2>';
  if(group.length===1)return title+recordDetails(r);
  return title+'<h3>'+safe(schemeName(r))+'</h3><small>'+safe(featureLabel(r))+'</small>'+group.map(v=>{
    const info=[v.softwareVersion&&platform(v),firmware(v),v.airFirmware!=='未注明'&&v.airFirmware,
      v.latency&&timingText(v)].filter(Boolean);
    return '<details class="variant" data-version="'+v.id+'"><summary>'+badge(v.status)+' '+safe(variantName(v))+
      (info.length?'<small>'+safe(info.join(' · '))+'</small>':'')+'</summary>'+recordDetails(v)+'</details>';
  }).join('');
}
function matrixParams(search) {
  const params=new URLSearchParams(search);
  // Older links treated video via a Wi-Fi adapter as a separate kind.
  if(!params.has('feature') && !params.has('reception')) {
    const kind=params.get('kind');
    if(kind==='遥控')params.set('feature','遥控');
    if(kind==='网卡')params.set('reception','网卡接收');
    if(kind==='图传') {
      params.append('reception','眼镜直收');
      params.append('reception','独立接收器');
    }
  }
  return params;
}
async function start() {
  const response=await fetch(document.body.dataset.base+'compatibility.json',{cache:'no-cache'});
  if(!response.ok) throw Error('matrix');
  const stages={'实飞记录':'单方试飞','实机验证':'暂无实飞','实测异常':'已知异常','已移除':'不适用'};
  const data=(await response.json()).map((r,id)=>({...r,id,mod:r.mod||'无 MOD',
    stability:r.stability||stages[r.status]||'未评估',timing:r.latency?.type||'未收录'}));
  const form=$('#filters')||$('#quick');
  const config=$('#matrix')?.dataset;
  const axes={
    hardware:ordered(data.map(r=>r.hardware),hardwareOrder),
    air:ordered(data.map(r=>r.air),airOrder,djiAir),
    reception:ordered(data.map(r=>r.reception).filter(Boolean),config?.receptions.split(' ')||[]),
    stability:ordered(['实飞稳定',...data.map(r=>r.stability)],[...flightStages,'连续运行','暂无实飞','修复待复测','已知异常']),
    timing:ordered(data.map(r=>r.timing),config?.timings.split(' ')||[])
  };
  const options=name=>axes[name]||unique(data.map(r=>r[name]));
  if(form.id==='quick') {
    for(const select of all('select',form)) {
      for(const val of options(select.name)) select.add(new Option(val,val));
    }
    $('#stats').textContent=options('hardware').length+' 类硬件　·　'+data.length+' 条组合记录';
    return;
  }
  $('#checked').textContent='最近核对　'+data.map(r=>r.checked).sort().pop();
  const features=all('[data-feature]');
  const featureOrder=features.map(el=>el.dataset.feature);
  const sorted=[...data].sort((a,b)=>
    djiAir.includes(a.air)-djiAir.includes(b.air)||
    axes.hardware.indexOf(a.hardware)-axes.hardware.indexOf(b.hardware)||
    axes.air.indexOf(a.air)-axes.air.indexOf(b.air)||
    featureOrder.indexOf(a.feature)-featureOrder.indexOf(b.feature));
  const aliases={'DJI Goggles Integra':'飞行眼镜一体版 G2一体','DJI Goggles 3':'G3 zv902','DJI Goggles N3':'N3 zv300','DJI Goggles 2':'G2 zv900','DJI FPV Goggles V2':'V2'};
  const fieldsInScheme=config.scheme.split(' '), highlights=config.highlights.split(' ');
  const output=$('#results'), dialog=$('#evidence');
  const incoming=matrixParams(location.search);
  let feature=featureOrder.includes(incoming.get('feature'))?incoming.get('feature'):'';
  let view=incoming.get('view')==='list'?'list':'grid';
  form.elements.q.value=incoming.get('q')||'';
  const fields=all('[data-field]',form);
  for(const field of fields) {
    const name=field.dataset.field;
    const selected=incoming.getAll(name).map(currentLabel);
    const choices=$('.choices',field);
    choices.innerHTML=options(name).map(value=>
      '<label><input type="checkbox" name="'+name+'" value="'+safe(value)+'">'+safe(value)+'</label>'
    ).join('')+'<button type="button">清空本项</button>';
    const inputs=all('input',choices);
    for(const input of inputs) input.checked=selected.includes(input.value);
    $('button',choices).onclick=()=>{
      for(const input of inputs) input.checked=false;
      field.open=false;
      $('summary',field).focus();
      draw();
    };
  }
  document.addEventListener('click',event=>{
    for(const field of fields) if(!field.contains(event.target)) field.open=false;
  });
  form.onkeydown=event=>{
    const field=event.target.closest('details[open]');
    if(event.key==='Escape'&&field) {
      field.open=false;
      $('summary',field).focus();
    }
  };
  function draw() {
    if(feature==='遥控') {
      for(const input of all('input[name="reception"]:checked',form))input.checked=false;
    }
    const params=new URLSearchParams(new FormData(form));
    const query=form.elements.q.value.trim();
    if(!query)params.delete('q');
    if(feature)params.set('feature',feature);
    if(view==='list')params.set('view',view);
    history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
    const filters=[];
    for(const field of fields) {
      const name=field.dataset.field;
      const values=params.getAll(name);
      const label=$('summary span',field);
      const controlOnly=name==='reception' && feature==='遥控';
      label.textContent=controlOnly?'不适用':values.length>1?'已选 '+values.length+' 项':values[0]||'全部';
      label.title=controlOnly?'选择接收方式会切换到图传':values.join('、');
      if(values.length)filters.push([name,values]);
    }
    const terms=query.split(/\s+/).filter(Boolean).map(term=>plain(currentLabel(term)));
    const rows=sorted.filter(r=>{
      if(feature&&r.feature!==feature)return false;
      if(!filters.every(([name,values])=>values.includes(r[name])))return false;
      if(!terms.length)return true;
      const text=plain([r.hardware,aliases[r.hardware]||'',platform(r),r.firmware,r.mod,r.build,r.air,r.airFirmware,r.note,r.status,r.feature,r.reception,r.release,
        r.stability,timingText(r),r.latency?.test,r.highlight,...(r.reports||[]).map(x=>x.title)].join(' '));
      return terms.every(term=>text.includes(term));
    });
    $('#copy-matrix').hidden=$('.legend').hidden=view!=='grid'||!rows.length;
    features.forEach(el=>el.setAttribute('aria-pressed',el.dataset.feature===feature));
    all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
    const groups=schemes(rows,fieldsInScheme,highlights);
    $('#total').textContent=groups.length+' 个方案 · '+rows.length+' / '+data.length+' 条';
    const empty=params.has('stability','实飞稳定')
      ? '实飞稳定需要同版本多方反复实飞、连续运行和弱信号恢复记录。可放宽筛选查看现有实测。'
      : '尚未收录不代表不兼容。可减少筛选条件，或查看相邻版本。';
    output.innerHTML=rows.length ? (view==='grid'?gridView(groups,axes):listView(rows)) :
      '<div class="blank"><h3>暂无这个组合的记录</h3><p>'+empty+'</p><button class="btn primary" id="clear">清除筛选</button></div>';
    if($('#clear'))$('#clear').onclick=()=>form.reset();
  }
  features.forEach(el=>el.onclick=()=>{feature=el.dataset.feature;draw()});
  all('[data-view]').forEach(el=>el.onclick=()=>{view=el.dataset.view;draw()});
  form.oninput=ev=>{
    if(ev.target.name==='reception' && feature==='遥控')feature='图传';
    draw();
  };
  form.onsubmit=ev=>ev.preventDefault();
  form.onreset=()=>{feature='';setTimeout(draw,0)};
  $('#share').onclick=()=>copy(location.href);
  output.onclick=ev=>{
    const trigger=ev.target.closest('[data-id],[data-ids]');
    if(!trigger)return;
    const ids=trigger.dataset.ids||trigger.dataset.id;
    $('#record').innerHTML=recordView(ids.split(',').map(id=>data[Number(id)]));
    dialog.showModal();
    dialog.scrollTop=0;
  };
  dialog.onclick=ev=>{if(ev.target===dialog)dialog.close()};
  draw();
}
if($('#matrix')||$('#quick'))start().catch(()=>{
  const box=$('#results')||$('#quick');
  box.textContent='暂时无法读取兼容表，请刷新页面或查看原始数据。';
  const a=document.createElement('a');
  a.href=document.body.dataset.base+'compatibility.json';a.textContent='查看原始数据 ↗';
  box.append(a);
});
