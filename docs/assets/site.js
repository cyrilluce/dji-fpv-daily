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
    ['地面硬件','软件平台 / 固件','MOD / 版本','天空端 / 固件','验证情况','稳定性 / 延迟','核对日'].map(s=>'<th>'+s+'</th>').join('')+
    '<th></th></tr></thead><tbody>';
  for(const r of data) {
    html+='<tr data-id="'+r.id+'"><td><button class="detail">'+safe(r.hardware)+'</button><small>'+safe(r.featureLabel)+'</small></td>'+
      '<td>'+splitCell(r.platform,r.firmwareText)+'</td><td>'+splitCell(r.mod,r.modBuild)+'</td><td>'+splitCell(r.air,r.airFirmware)+'</td>'+
      '<td>'+badge(r.status)+'<small>'+safe(r.release)+'</small></td>'+
      '<td>'+splitCell(r.stability,r.timingText)+'</td><td>'+safe(r.checked)+'</td><td>›</td></tr>';
  }
  return html+'</tbody></table></div>';
}
function cardView({ids,name,status,tag,title,lines}) {
  const multi=ids.length>1;
  const id=multi?'data-ids':'data-id';
  const header=tag?'<span>'+safe(tag)+(multi?' ›':'')+'</span>':'';
  const body=lines.map(({text,warning})=>warning?badge(warning,text):'<span>'+safe(text)+'</span>');
  return '<button '+id+'="'+ids.join(',')+'" data-status="'+safe(status)+'" title="'+safe(title)+'"'+
    (multi?' aria-haspopup="dialog"':'')+'><strong>'+safe(name)+header+'</strong>'+body.join('')+'</button>';
}
function gridView({columns,rows}) {
  let html='<div class="scroll" tabindex="0"><table class="cross"><thead><tr>'+
    columns.map(c=>'<th scope="col">'+safe(c)+'</th>').join('')+'</tr></thead><tbody>';
  for(const {hardware,cells} of rows) {
    html+='<tr><th scope="row">'+safe(hardware)+'</th>';
    for(const cards of cells) {
      html+=cards.length?'<td><div>'+cards.map(cardView).join('')+'</div></td>':'<td>—</td>';
    }
    html+='</tr>';
  }
  return '<p class="hint">底色表示筛选范围内的最佳验证结果，可能来自旧版。点击查看各版本证据。</p>'+html+'</tbody></table></div>';
}
function evidence(url,label) {
  return '<a class="btn" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(label)+' ↗</a>';
}
function recordDetails(r) {
  const pairs=[['软件平台',r.platform],['固件 / 环境',r.firmwareText||'未注明'],
    ['MOD / 版本',[r.mod,r.modBuild].filter(Boolean).join(' · ')],['天空端固件',r.airFirmware],
    ['实飞稳定性',r.stability],['延迟',r.timingText]];
  return '<div class="stamp">'+safe(r.featureLabel)+'　 /　'+safe(r.checked)+' 核对</div>'+badge(r.status)+'　'+safe(r.release)+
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
  return title+'<h3>'+safe(r.schemeName)+'</h3><small>'+safe(r.featureLabel)+'</small>'+group.map(v=>{
    const info=[v.softwareVersion&&v.platform,v.firmwareText,v.airFirmware!=='未注明'&&v.airFirmware,
      v.latency&&v.timingText].filter(Boolean);
    return '<details class="variant" data-version="'+v.id+'"><summary>'+badge(v.status)+' '+safe(v.variantName)+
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
    scheme:config.scheme?.split(' '),highlights:config.highlights?.split(' '),statuses:config.statuses?.split(' ')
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
  $('.legend').innerHTML=matrix.legend.map(({name,status})=>status?badge(status):'<span>'+safe(name)+'</span>').join('');
  const imageButton=$('#copy-matrix');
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
      const text=plain(r.search);
      return terms.every(term=>text.includes(term));
    });
    const {grid,total}=summarize(matrix,rows,{filtered:params.size>0,list:view==='list'});
    imageButton.hidden=$('.legend').hidden=!grid;
    features.forEach(el=>el.setAttribute('aria-pressed',el.dataset.feature===feature));
    all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
    $('#total').textContent=total;
    imageButton.onclick=grid?()=>copyGrid(imageButton,grid):null;
    const empty=params.has('stability','实飞稳定')
      ? '实飞稳定需要同版本多方反复实飞、连续运行和弱信号恢复记录。可放宽筛选查看现有实测。'
      : '尚未收录不代表不兼容。可减少筛选条件，或查看相邻版本。';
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
    $('#record').innerHTML=recordView(ids.split(',').map(id=>data[Number(id)]));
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
