'use strict';
const $ = (query, root = document) => root.querySelector(query);
const all = (query, root = document) => Array.from(root.querySelectorAll(query));
const safe = value => String(value ?? '').replace(/[&<>"']/g, c => (
  {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const unique = list => [...new Set(list)];
const plain = value => String(value).toLowerCase().replace(/[-.\s]/gu,'');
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

function badge(state) {
  return '<span class="badge" data-status="'+safe(state)+'">'+safe(state)+'</span>';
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
function listView(data) {
  let html='<div class="scroll"><table class="list"><thead><tr>'+
    ['地面硬件','软件平台 / 固件','MOD / 版本','天空端 / 固件','验证情况','稳定性 / 延迟','核对日'].map(s=>'<th>'+s+'</th>').join('')+
    '<th></th></tr></thead><tbody>';
  for(const r of data) {
    html+='<tr data-id="'+r.id+'"><td><button class="detail">'+safe(r.hardware)+'</button><small>'+safe(r.kind)+'</small></td>'+
      '<td>'+splitCell(platform(r),firmware(r))+'</td><td>'+splitCell(r.mod,modBuild(r))+'</td><td>'+splitCell(r.air,r.airFirmware)+'</td>'+
      '<td>'+badge(r.status)+'<small>'+safe(r.release)+'</small></td>'+
      '<td>'+splitCell(r.stability,timingText(r))+'</td><td>'+safe(r.checked)+'</td><td>›</td></tr>';
  }
  return html+'</tbody></table></div>';
}
function gridOption(r) {
  const version=(name,value)=>value&&value!=='未注明' ? name+' '+value : name;
  const details=r.mod==='无 MOD'
    ? [version(platform(r),r.build),firmware(r)]
    : [platform(r),version('MOD '+r.mod,modBuild(r)),firmware(r)];
  if(r.airFirmware!=='未注明') details.push('天空端 '+r.airFirmware);
  if(r.stability==='未评估' || (r.mod!=='无 MOD' && !r.build)) details.push(r.release);
  if(r.status==='实飞记录' || (r.status==='台架出图' && r.stability!=='仅台架')) details.push(r.stability);
  if(r.latency) details.push(timingText(r));
  return '<button data-id="'+r.id+'" data-status="'+safe(r.status)+'" title="'+safe(r.note)+'">'+
    '<strong>'+safe(r.status)+'<span>'+safe(r.kind)+'</span></strong>'+
    details.filter(Boolean).map(text=>'<span>'+safe(text)+'</span>').join('')+'</button>';
}
function gridView(data,axes) {
  const present=new Set(data.map(r=>r.air));
  const cols=axes.air.filter(air=>present.has(air));
  const groups=new Map();
  for(const r of data) {
    if(!groups.has(r.hardware)) groups.set(r.hardware,[]);
    groups.get(r.hardware).push(r);
  }
  let html='<div class="scroll" tabindex="0"><table class="cross"><thead><tr><th scope="col">地面硬件</th>'+
    cols.map(c=>'<th scope="col">'+safe(c)+'</th>').join('')+'</tr></thead><tbody>';
  for(const hardware of axes.hardware) {
    const group=groups.get(hardware);
    if(!group)continue;
    html+='<tr><th scope="row">'+safe(hardware)+'</th>';
    for(const air of cols) {
      const options=group.filter(r=>r.air===air).map(gridOption).join('');
      html+=options ? '<td><div>'+options+'</div></td>' : '<td>—</td>';
    }
    html+='</tr>';
  }
  return '<p class="hint">每行一种地面硬件，左右滑动对比天空端。每个色块代表一种方案，点击查看证据。</p>'+html+'</tbody></table></div>';
}
async function start() {
  const response=await fetch(document.body.dataset.base+'compatibility.json',{cache:'no-cache'});
  if(!response.ok) throw Error('matrix');
  const stages={'实飞记录':'单方试飞','台架出图':'仅台架','实测异常':'已知异常','已移除':'不适用'};
  const data=(await response.json()).map((r,id)=>({...r,id,mod:r.mod||'无 MOD',
    stability:r.stability||stages[r.status]||'未评估',timing:r.latency?.type||'未收录'}));
  const form=$('#filters')||$('#quick');
  const axes={
    hardware:ordered(data.map(r=>r.hardware),hardwareOrder),
    air:ordered(data.map(r=>r.air),airOrder,djiAir),
    stability:ordered(['实飞稳定',...data.map(r=>r.stability)],['实飞稳定','多方试飞','独立试飞','单方试飞','短飞验证','连续台架','仅台架','修复待复测','已知异常']),
    timing:ordered(data.map(r=>r.timing),['端到端','首像素','相对差值','机内计时','局部耗时','官方标称'])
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
  const sorted=[...data].sort((a,b)=>
    djiAir.includes(a.air)-djiAir.includes(b.air)||
    axes.hardware.indexOf(a.hardware)-axes.hardware.indexOf(b.hardware)||
    axes.air.indexOf(a.air)-axes.air.indexOf(b.air));
  const aliases={'DJI Goggles Integra':'飞行眼镜一体版 G2一体','DJI Goggles 3':'G3 zv902','DJI Goggles N3':'N3 zv300','DJI Goggles 2':'G2 zv900','DJI FPV Goggles V2':'V2'};
  let kind='',view='grid';
  const output=$('#results'), dialog=$('#evidence');
  const incoming=new URLSearchParams(location.search);
  form.elements.q.value=incoming.get('q')||'';
  const fields=all('[data-field]',form);
  for(const field of fields) {
    const name=field.dataset.field;
    const selected=incoming.getAll(name);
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
  if(all('[data-kind]').some(el=>el.dataset.kind===incoming.get('kind'))) kind=incoming.get('kind');
  if(incoming.get('view')==='list') view='list';
  function draw() {
    const params=new URLSearchParams(new FormData(form));
    const query=form.elements.q.value.trim();
    if(!query)params.delete('q');
    if(kind)params.set('kind',kind);
    if(view==='list')params.set('view',view);
    history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
    const filters=[];
    for(const field of fields) {
      const name=field.dataset.field;
      const values=params.getAll(name);
      const label=$('summary span',field);
      label.textContent=values.length>1 ? '已选 '+values.length+' 项' : values[0]||'全部';
      label.title=values.join('、');
      if(values.length)filters.push([name,values]);
    }
    const terms=query.split(/\s+/).filter(Boolean).map(plain);
    const rows=sorted.filter(r=>{
      if(kind&&r.kind!==kind)return false;
      if(!filters.every(([name,values])=>values.includes(r[name])))return false;
      if(!terms.length)return true;
      const text=plain([r.hardware,aliases[r.hardware]||'',platform(r),r.firmware,r.mod,r.build,r.air,r.airFirmware,r.note,r.status,r.kind,r.release,
        r.stability,timingText(r),r.latency?.test].join(' '));
      return terms.every(term=>text.includes(term));
    });
    $('.legend').hidden=view!=='grid'||!rows.length;
    all('[data-kind]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.kind===kind));
    all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
    $('#total').textContent=rows.length+' / '+data.length+' 条';
    const empty=params.has('stability','实飞稳定')
      ? '实飞稳定需要同版本多方反复实飞、连续运行和弱信号恢复记录。可放宽筛选查看现有实测。'
      : '尚未收录不代表不兼容。可减少筛选条件，或查看相邻版本。';
    output.innerHTML=rows.length ? (view==='grid'?gridView(rows,axes):listView(rows)) :
      '<div class="blank"><h3>暂无这个组合的记录</h3><p>'+empty+'</p><button class="btn primary" id="clear">清除筛选</button></div>';
    if($('#clear'))$('#clear').onclick=()=>form.reset();
  }
  all('[data-kind]').forEach(el=>el.onclick=()=>{kind=el.dataset.kind;draw()});
  all('[data-view]').forEach(el=>el.onclick=()=>{view=el.dataset.view;draw()});
  form.oninput=draw;
  form.onsubmit=ev=>ev.preventDefault();
  form.onreset=()=>{kind='';setTimeout(draw,0)};
  $('#share').onclick=()=>copy(location.href);
  output.onclick=ev=>{
    const trigger=ev.target.closest('[data-id]');
    if(!trigger)return;
    const r=data[Number(trigger.dataset.id)];
    const evidence=(url,label)=>'<a class="btn" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
    $('#record').innerHTML='<div class="stamp">'+safe(r.kind)+'　 /　'+safe(r.checked)+' 核对</div>'+
      '<h2>'+safe(r.hardware)+' × '+safe(r.air)+'</h2>'+badge(r.status)+'　'+safe(r.release)+
      '<dl>'+[['软件平台',platform(r)],['固件 / 环境',firmware(r)||'未注明'],
        ['MOD / 版本',[r.mod,modBuild(r)].filter(Boolean).join(' · ')],['天空端固件',r.airFirmware],
        ['实飞稳定性',r.stability],['延迟',timingText(r)]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+safe(v)+'</dd>').join('')+
      '</dl><p>'+safe(r.note)+'</p>'+(r.latency?'<p><b>延迟测试</b>　'+safe(r.latency.test)+'</p>':'')+
      '<div class="actions">'+evidence(r.source,'原始证据')+(r.versionSource?evidence(r.versionSource,'固件依据'):'')+
      (r.latency?.source?evidence(r.latency.source,'延迟来源'):'')+'</div>';
    dialog.showModal();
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
