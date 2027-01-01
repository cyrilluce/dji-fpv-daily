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
function listView(data) {
  let html='<div class="scroll"><table class="list"><thead><tr>'+
    ['地面硬件','软件平台 / 固件','MOD / 版本','天空端 / 固件','方案阶段 / 本条验证 / 实飞表现','已知问题 / 延迟','核对日'].map(s=>'<th>'+s+'</th>').join('')+
    '<th></th></tr></thead><tbody>';
  for(const r of data) {
    html+='<tr data-id="'+r.id+'"><td><button class="detail">'+safe(r.hardware)+'</button><small>'+safe(r.featureLabel)+'</small></td>'+
      '<td>'+splitCell(r.platform,r.firmwareText)+'</td><td>'+splitCell(r.mod,[r.modBuild,r.versionType].filter(Boolean).join(' · '))+'</td><td>'+splitCell(r.air,r.airFirmware)+'</td>'+
      '<td>'+badge(r.peak.status,'方案 · '+r.peak.label)+'<small>本条 · '+safe(r.verdict)+' · '+safe(r.stageLabel)+'</small>'+r.flightLines.map(line=>'<small class="flight">'+safe(line)+'</small>').join('')+'</td>'+
      '<td>'+splitCell(r.issueText,r.timingText)+'</td><td>'+safe(r.checked)+'</td><td>›</td></tr>';
  }
  return html+'</tbody></table></div>';
}
function cellView(cell) {
  if(!cell)return '<td>—</td>';
  const {ids,name,label,status}=cell;
  const key=ids.length===1?'data-id':'data-ids';
  return '<td><button '+key+'="'+ids.join(',')+'" data-status="'+safe(status)+'"'+
    ' aria-haspopup="dialog"><span>'+safe(name)+'</span><b>'+safe(label)+'</b></button></td>';
}
function gridView({columns,rows}) {
  let html='<div class="scroll" tabindex="0"><table class="cross"><thead><tr>'+
    columns.map(c=>'<th scope="col">'+safe(c)+'</th>').join('')+'</tr></thead><tbody>';
  for(const {hardware,cells} of rows) {
    html+='<tr><th scope="row"><span>'+safe(hardware)+'</span></th>';
    html+=cells.map(cellView).join('')+'</tr>';
  }
  return '<p class="hint">每格显示当前筛选下的历史最佳方案。点开查看各版本实测与问题。</p>'+html+'</tbody></table></div>';
}
function evidence(url,label) {
  return '<a class="btn" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(label)+' ↗</a>';
}
function recordDetails(r,variant=false) {
  const pairs=[['软件平台',r.platform],['固件 / 环境',r.firmwareText||'未注明'],
    ['MOD / 版本',[r.mod,r.modBuild].filter(Boolean).join(' · ')],['天空端固件',r.airFirmware],
    ['本条阶段',r.stageLabel],['判定理由',r.reason],['版本类型',r.versionType],['验证程度',r.verification],['已知问题',r.issueText],
    ['原始状态',r.status],['测试细节',r.stability],['延迟',r.timingText]];
  return '<div class="stamp">'+safe(r.featureLabel)+'　 /　'+safe(r.checked)+' 核对</div>'+(variant?'':badge(r.maturity,r.verdict))+'　'+safe(r.release)+
    '<dl>'+pairs.map(([k,v])=>'<dt>'+k+'</dt><dd>'+safe(v)+'</dd>').join('')+
    '</dl><p>'+safe(r.note)+'</p>'+(r.latency?'<p><b>延迟测试</b>　'+safe(r.latency.test)+'</p>':'')+
    (r.flights.length?'<h3>实飞表现</h3>'+r.flights.map(f=>
      '<p class="flight"><b>'+safe(f.scope)+'｜'+safe(f.performance)+'</b><br>'+
      safe([f.pilot,f.basis].filter(Boolean).join(' · '))+'　'+evidence(f.source,'实飞原文')+
      '<br>'+safe(f.detail)+'</p>').join(''):'<p>暂无实飞</p>')+
    '<div class="actions">'+evidence(r.source,'原始证据')+(r.fixSource?evidence(r.fixSource,'后续修复说明'):'')+
    (r.reports||[]).map(x=>evidence(x.source,x.title)).join('')+
    (r.latency?.source?evidence(r.latency.source,'延迟来源'):'')+'</div>';
}
function peakView(r) {
  const {name,status,label,reason,proof,source}=r.peak;
  return '<section class="peak">'+badge(status,label)+' <b>'+safe(name)+'</b>'+
    '<small>'+safe(r.featureLabel)+' · 筛选范围内的历史最高阶段</small>'+
    '<p>'+safe(reason)+'</p><div class="actions">'+evidence(proof?proof.source:source,proof?proof.basis:'判定依据')+
    (proof?.community||[]).map((url,i)=>evidence(url,'实飞佐证 '+(i+1))).join('')+'</div></section>';
}
function recordView(group) {
  const r=group[0];
  const title='<h2>'+safe(r.hardware)+' × '+safe(r.air)+'</h2>';
  if(group.length===1)return title+peakView(r)+recordDetails(r);
  return title+'<small>共 '+group.length+' 条。各版验证独立，点击展开证据。</small>'+group.map((v,i)=>{
    const info=[v.featureLabel,v.versionType,v.verification!==v.verdict&&v.verification,v.softwareVersion&&v.platform,
      v.modBuild&&v.firmwareText,v.airFirmware!=='未注明'&&v.airFirmware].filter(Boolean);
    return (v.id===v.peak.id?peakView(v):'')+'<details class="variant" data-version="'+v.id+'"'+(!i?' open':'')+'><summary>'+
      badge(v.maturity,v.verdict)+' '+safe(v.schemeName+' · '+v.variantName)+
      '<small>'+safe(info.join(' · '))+'</small></summary>'+recordDetails(v,true)+'</details>';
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
// Read only theme styles. The PNG receives the same content as gridView.
function imageTheme(statuses) {
  const style=getComputedStyle(document.body);
  const color=name=>style.getPropertyValue('--'+name);
  const palette={};
  const swatch=document.createElement('span');
  document.body.append(swatch);
  for(const {status} of statuses) {
    if(!status)continue;
    swatch.dataset.status=status;
    const css=getComputedStyle(swatch);
    palette[status]={ink:css.color,bg:css.backgroundColor};
  }
  swatch.remove();
  return {color,palette,fontFamily:style.fontFamily};
}

async function copyGrid(button,grid) {
  button.disabled=true;
  const url=new URL($('link[rel=canonical]').href);
  const png=import($('#matrix-image-module').href).then(({matrixPng})=>
    matrixPng(grid,imageTheme(grid.legend),url.host+url.pathname));
  try {
    // Start writing in the click event, before the PNG is ready.
    await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);
    notice('矩阵图已复制，可直接粘贴');
  } catch {
    try {
      const link=document.createElement('a');
      link.href=URL.createObjectURL(await png);
      link.download='FPV-兼容矩阵-'+grid.checked+'.png';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      notice('无法写入剪贴板，已改为下载 PNG');
    } catch {
      notice('图片生成失败，请缩小筛选范围后重试');
    }
  } finally {
    button.disabled=false;
  }
}

async function start(root) {
  const config=root.dataset;
  const [response,{prepareMatrix,summarize}]=await Promise.all([
    fetch(document.body.dataset.base+'compatibility.json',{cache:'no-cache'}),
    import($('#matrix-module').href)
  ]);
  if(!response.ok)throw Error('matrix');
  const form=$('#filters')||$('#quick');
  const features=all('[data-feature]');
  const featureOrder=features.map(el=>el.dataset.feature);
  const matrix=prepareMatrix(await response.json(),{
    features:featureOrder,receptions:config.receptions?.split(' '),timings:config.timings?.split(' '),
    scheme:config.scheme?.split(' '),highlights:config.highlights?.split(' '),grades:config.grades?.split(' '),
    performances:config.performances?.split(' '),verification:config.verification?.split(' '),types:config.types?.split(' ')
  });
  const {data,sorted,axes}=matrix;
  const options=name=>axes[name]||unique(data.map(r=>r[name]));
  if(form.id==='quick') {
    for(const select of all('select',form)) {
      for(const val of options(select.name)) select.add(new Option(val,val));
    }
    $('#stats').textContent=options('hardware').length+' 类硬件　·　'+data.length+' 条组合记录';
    return;
  }
  $('#checked').textContent=matrix.checkedText;
  $('.legend').innerHTML=matrix.legend.map(({name,status})=>status?badge(status,name):'<span>'+safe(name)+'</span>').join('');
  const imageButton=$('#copy-matrix');
  const output=$('#results'), dialog=$('#evidence');
  const incoming=matrixParams(location.search);
  let feature=featureOrder.includes(incoming.get('feature'))?incoming.get('feature'):'';
  let view=incoming.get('view')==='list'?'list':'grid';
  form.elements.q.value=incoming.get('q')||'';
  const fields=all('[data-field]',form);
  const optionLabel=(name,value)=>name==='maturity'?matrix.legend.find(x=>x.status===value)?.name||value:value;
  const criteria=$('#criteria');
  criteria.open=!matchMedia('(max-width:820px)').matches;
  for(const field of fields) {
    const name=field.dataset.field;
    const selected=incoming.getAll(name).map(currentLabel);
    const choices=$('.choices',field);
    choices.innerHTML=options(name).map(value=>
      '<label><input type="checkbox" name="'+name+'" value="'+safe(value)+'">'+safe(optionLabel(name,value))+'</label>'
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
  let visible;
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
      label.textContent=controlOnly?'不适用':values.length>1?'已选 '+values.length+' 项':optionLabel(name,values[0])||'全部';
      label.title=controlOnly?'选择接收方式会切换到图传':values.map(v=>optionLabel(name,v)).join('、');
      if(values.length)filters.push([name,values]);
    }
    $('summary span',criteria).textContent=filters.length?' · 已选 '+filters.length+' 类':'';
    const terms=query.split(/\s+/).filter(Boolean).map(term=>plain(currentLabel(term)));
    const matched=sorted.filter(r=>{
      if(feature&&r.feature!==feature)return false;
      if(!filters.every(([name,values])=>name==='maturity'||(name==='performance'
        ? values.some(value=>r.performance.includes(value))
        : values.includes(name==='build'?r.buildLabel:r[name]))))return false;
      if(!terms.length)return true;
      const text=plain(r.search);
      return terms.every(term=>text.includes(term));
    });
    const versionScope=filters.some(([name])=>!['maturity','firmware',...matrix.rules.scheme].includes(name));
    const {grid,total,rows}=summarize(matrix,matched,{filtered:params.size>0,list:view==='list',
      versionScope,stages:params.getAll('maturity')});
    visible=new Map(rows.map(r=>[r.id,r]));
    imageButton.hidden=!grid;
    $('.legend').hidden=!rows.length;
    features.forEach(el=>el.setAttribute('aria-pressed',el.dataset.feature===feature));
    all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
    $('#total').textContent=total;
    imageButton.onclick=grid?()=>copyGrid(imageButton,grid):null;
    const empty='尚未收录不代表不兼容。可减少筛选条件，或查看相邻版本。';
    output.innerHTML=rows.length ? (view==='grid'?gridView(grid):listView(rows)) :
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
    $('#record').innerHTML=recordView(ids.split(',').map(id=>visible.get(Number(id))));
    dialog.showModal();
    dialog.scrollTop=0;
  };
  dialog.onclick=ev=>{if(ev.target===dialog)dialog.close()};
  draw();
}
const root=$('#matrix')||$('#quick');
if(root)start(root).catch(()=>{
  const box=$('#results')||root;
  box.textContent='暂时无法读取兼容表，请刷新页面或查看原始数据。';
  const a=document.createElement('a');
  a.href=document.body.dataset.base+'compatibility.json';a.textContent='查看原始数据 ↗';
  box.append(a);
});
