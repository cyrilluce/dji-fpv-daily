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
function listView(data) {
  let html='<div class="scroll"><table class="list"><thead><tr>'+
    ['地面硬件','软件平台 / 固件','MOD / 版本','天空端 / 固件','验证情况','核对日'].map(s=>'<th>'+s+'</th>').join('')+
    '<th></th></tr></thead><tbody>';
  for(const r of data) {
    html+='<tr data-id="'+r.id+'"><td><button class="detail">'+safe(r.hardware)+'</button><small>'+safe(r.kind)+'</small></td>'+
      '<td>'+splitCell(r.software,r.firmware)+'</td><td>'+splitCell(r.mod,r.build)+'</td><td>'+splitCell(r.air,r.airFirmware)+'</td>'+
      '<td>'+badge(r.status)+'<small>'+safe(r.release)+'</small></td><td>'+safe(r.checked)+'</td><td>›</td></tr>';
  }
  return html+'</tbody></table></div>';
}
function gridOption(r) {
  const version=(name,value)=>value&&value!=='未注明' ? name+' '+value : name;
  const details=r.mod==='无 MOD'
    ? [version(r.software,r.build),r.firmware]
    : [version(r.software,r.firmware),version('MOD '+r.mod,r.build)];
  if(r.airFirmware!=='未注明') details.push('天空端 '+r.airFirmware);
  return '<button data-id="'+r.id+'" data-status="'+safe(r.status)+'" title="'+safe(r.note)+'">'+
    '<strong>'+safe(r.status)+'<span>'+safe(r.kind)+'</span></strong>'+
    details.filter(text=>text!=='未注明').map(text=>'<span>'+safe(text)+'</span>').join('')+'</button>';
}
function gridView(data) {
  const cols=unique(data.map(r=>r.air));
  const groups=new Map();
  for(const r of data) {
    if(!groups.has(r.hardware)) groups.set(r.hardware,[]);
    groups.get(r.hardware).push(r);
  }
  let html='<div class="scroll" tabindex="0"><table class="cross"><thead><tr><th scope="col">地面硬件</th>'+
    cols.map(c=>'<th scope="col">'+safe(c)+'</th>').join('')+'</tr></thead><tbody>';
  for(const [hardware,group] of groups) {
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
  const data=(await response.json()).map((r,id)=>({...r,id,mod:r.mod||'无 MOD'}));
  const form=$('#filters')||$('#quick');
  const options=name=>unique(data.map(r=>r[name]));
  if(form.id==='quick') {
    for(const select of all('select',form)) {
      for(const val of options(select.name)) select.add(new Option(val,val));
    }
    $('#stats').textContent=options('hardware').length+' 类硬件　·　'+data.length+' 条组合记录';
    return;
  }
  $('#checked').textContent='最近核对　'+data.map(r=>r.checked).sort().pop();
  const aliases={'DJI Goggles 3':'G3 zv902','DJI Goggles N3':'N3 zv300','DJI Goggles 2':'G2 zv900','DJI FPV Goggles V2':'V2'};
  let kind='',view='list';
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
  if(incoming.get('view')==='grid') view='grid';
  function draw() {
    const params=new URLSearchParams(new FormData(form));
    const query=form.elements.q.value.trim();
    if(!query)params.delete('q');
    if(kind)params.set('kind',kind);
    if(view==='grid')params.set('view',view);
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
    const rows=data.filter(r=>{
      if(kind&&r.kind!==kind)return false;
      if(!filters.every(([name,values])=>values.includes(r[name])))return false;
      if(!terms.length)return true;
      const text=plain([r.hardware,aliases[r.hardware]||'',r.software,r.firmware,r.mod,r.build,r.air,r.airFirmware,r.note,r.status,r.kind,r.release].join(' '));
      return terms.every(term=>text.includes(term));
    });
    $('.legend').hidden=view!=='grid'||!rows.length;
    all('[data-kind]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.kind===kind));
    all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
    $('#total').textContent=rows.length+' / '+data.length+' 条';
    output.innerHTML=rows.length ? (view==='grid'?gridView(rows):listView(rows)) :
      '<div class="blank"><h3>暂无这个组合的记录</h3><p>尚未收录不代表不兼容。可减少筛选条件，或查看相邻版本。</p><button class="btn primary" id="clear">清除筛选</button></div>';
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
    $('#record').innerHTML='<div class="stamp">'+safe(r.kind)+'　 /　'+safe(r.checked)+' 核对</div>'+
      '<h2>'+safe(r.hardware)+' × '+safe(r.air)+'</h2>'+badge(r.status)+'　'+safe(r.release)+
      '<dl>'+[['软件平台',r.software+' · '+r.firmware],['MOD / 版本',[r.mod,r.build].filter(Boolean).join(' · ')],['天空端固件',r.airFirmware]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+safe(v)+'</dd>').join('')+
      '</dl><p>'+safe(r.note)+'</p><a class="btn primary" href="'+safe(r.source)+'" target="_blank" rel="noopener noreferrer">查看原始证据 ↗</a>';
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
