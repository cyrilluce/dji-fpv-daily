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

const colors = {'官方支持':'green','实飞记录':'green','台架出图':'blue','作者验证':'blue',
  '项目支持':'grey','待验证':'amber','实测异常':'red','已移除':'red'};
function badge(state) {
  return '<span class="badge '+colors[state]+'">'+safe(state)+'</span>';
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
function gridView(data) {
  const cols=unique(data.map(r=>r.air));
  const groups=new Map();
  for(const r of data) {
    const key=JSON.stringify([r.hardware,r.software,r.firmware,r.mod,r.build,r.kind]);
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(r);
  }
  let html='<div class="scroll" tabindex="0"><table class="cross"><thead><tr><th>地面硬件 · 软件 · MOD</th>'+
    cols.map(c=>'<th>'+safe(c)+'</th>').join('')+'</tr></thead><tbody>';
  for(const group of groups.values()) {
    const first=group[0];
    const sw=[first.software,first.firmware,first.mod,first.build].filter(Boolean).join(' · ');
    html+='<tr><th scope="row">'+splitCell(first.hardware,sw)+'</th>';
    for(const air of cols) {
      const rows=group.filter(r=>r.air===air);
      html+='<td>'+(rows.map(r=>'<button data-id="'+r.id+'" title="'+safe(r.note)+'">'+badge(r.status)+
        (rows.length>1 ? '<small>'+safe(r.airFirmware)+'</small>':'')+'</button>').join('') || '—')+'</td>';
    }
    html+='</tr>';
  }
  return '<p class="hint">左右滑动查看天空端。点状态查看证据。横杠表示暂无对应记录。</p>'+html+'</tbody></table></div>';
}
async function start() {
  const response=await fetch(document.body.dataset.base+'compatibility.json');
  if(!response.ok) throw Error('matrix');
  const data=(await response.json()).map((r,id)=>({...r,id,mod:r.mod||'无 MOD'}));
  const form=$('#filters')||$('#quick');
  for(const select of all('select',form)) {
    const values=unique(data.map(r=>r[select.name]));
    for(const val of values) select.add(new Option(val,val));
  }
  if(form.id==='quick') {
    $('#stats').textContent=unique(data.map(r=>r.hardware)).length+' 类硬件　·　'+data.length+' 条组合记录';
    form.onsubmit=event=>{
      event.preventDefault();
      const params=new URLSearchParams([...new FormData(form)].filter(([,v])=>v));
      location.href='matrix/'+(params.size?'?'+params:'');
    };
    return;
  }
  $('#checked').textContent='最近核对　'+data.map(r=>r.checked).sort().pop();
  const aliases={'DJI Goggles 3':'G3 zv902','DJI Goggles N3':'N3 zv300','DJI Goggles 2':'G2 zv900','DJI FPV Goggles V2':'V2'};
  let kind='',view='list';
  const output=$('#results'), dialog=$('#evidence');
  const incoming=new URLSearchParams(location.search);
  for(const el of all('select,input',form)) {
    if(incoming.has(el.name)) el.value=incoming.get(el.name);
    if(el.selectedIndex===-1) el.selectedIndex=0;
  }
  if(all('[data-kind]').some(el=>el.dataset.kind===incoming.get('kind'))) kind=incoming.get('kind');
  if(incoming.get('view')==='grid') view='grid';
  function draw() {
    const entries=[...new FormData(form)].filter(([,val])=>val.trim());
    const params=new URLSearchParams(entries);
    if(kind)params.set('kind',kind);
    if(view==='grid')params.set('view',view);
    history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
    const rows=data.filter(r=>(!kind||r.kind===kind)&&entries.every(([name,val])=>
      name==='q' ? val.trim().split(/\s+/).every(part=>plain([r.hardware,aliases[r.hardware]||'',r.software,r.firmware,r.mod,r.build,r.air,r.airFirmware,r.note,r.status,r.kind,r.release].join(' ')).includes(plain(part))) : r[name]===val));
    all('[data-kind]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.kind===kind));
    all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===view));
    $('#total').textContent=rows.length+' / '+data.length+' 条';
    output.innerHTML=rows.length ? (view==='grid'?gridView(rows):listView(rows)) :
      '<div class="blank"><h3>暂无这个组合的记录</h3><p>尚未收录不代表不兼容。可减少筛选条件，或查看相邻版本。</p><button class="btn dark" id="clear">清除筛选</button></div>';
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
      '</dl><p>'+safe(r.note)+'</p><a class="btn dark" href="'+safe(r.source)+'" target="_blank" rel="noopener noreferrer">查看原始证据 ↗</a>';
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
