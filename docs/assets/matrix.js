// Pure data transformations. No browser state or markup belongs here.
const unique = list => [...new Set(list)];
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
function featureLabel(r,{showFeature=true,showReception=true}={}) {
  return [showFeature && r.feature,showReception && r.reception].filter(Boolean).join(' · ');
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
const aliases={'DJI Goggles Integra':'飞行眼镜一体版 G2一体','DJI Goggles 3':'G3 zv902','DJI Goggles N3':'N3 zv300','DJI Goggles 2':'G2 zv900','DJI FPV Goggles V2':'V2'};
const stages={'实飞记录':'单方试飞','实机验证':'暂无实飞','实测异常':'已知异常','已移除':'不适用'};

function prepareRecord(raw,id) {
  const r={...raw,id,mod:raw.mod||'无 MOD',stability:raw.stability||stages[raw.status]||'未评估',
    timing:raw.latency?.type||'未收录'};
  const software=r.software==='Visor'?'Visor Core':r.software;
  const prefix=r.hardware.startsWith('DJI ') && r.software!=='原厂固件'?'DJI 固件 ':'';
  r.platform=[software,r.softwareVersion].filter(Boolean).join(' ');
  r.firmwareText=r.firmware==='未注明'?'':prefix+r.firmware;
  r.modBuild=r.build || (r.mod!=='无 MOD'?'版本未知':'');
  r.timingText=r.latency ? r.timing+' · '+r.latency.result : '延迟未收录';
  r.featureLabel=featureLabel(r);
  r.schemeName=r.software+(r.mod==='无 MOD'?'':' · '+r.mod);
  r.variantName=[r.highlight||r.release,r.build].filter(Boolean).join(' ');
  r.search=[r.hardware,aliases[r.hardware],r.platform,r.firmware,r.mod,r.build,r.air,r.airFirmware,r.note,
    r.status,r.feature,r.reception,r.release,r.stability,r.timingText,r.latency?.test,r.highlight,
    ...(r.reports||[]).map(x=>x.title)].join(' ');
  return r;
}

export function prepareMatrix(records,rules={}) {
  const {features=[],receptions=[],timings=[],statuses=[]}=rules;
  const data=records.map(prepareRecord);
  const axes={
    hardware:ordered(data.map(r=>r.hardware),hardwareOrder),
    air:ordered(data.map(r=>r.air),airOrder,djiAir),
    reception:ordered(data.map(r=>r.reception).filter(Boolean),receptions),
    stability:ordered(['实飞稳定',...data.map(r=>r.stability)],[...flightStages,'连续运行','暂无实飞','修复待复测','已知异常']),
    timing:ordered(data.map(r=>r.timing),timings)
  };
  const sorted=[...data].sort((a,b)=>
    djiAir.includes(a.air)-djiAir.includes(b.air)||
    axes.hardware.indexOf(a.hardware)-axes.hardware.indexOf(b.hardware)||
    axes.air.indexOf(a.air)-axes.air.indexOf(b.air)||
    features.indexOf(a.feature)-features.indexOf(b.feature));
  const checked=data.map(r=>r.checked).sort().pop();
  const legend=statuses.map(status=>({name:status,status}));
  legend.push({name:'— 暂无记录',status:null});
  return {data,axes,sorted,checked,checkedText:'最近核对　'+checked,legend,rules};
}

function singleCard(r) {
  const version=(name,value)=>value&&value!=='未注明' ? name+' '+value : name;
  const details=r.mod==='无 MOD'
    ? [version(r.platform,r.build),r.firmwareText]
    : [r.platform,version('MOD '+r.mod,r.modBuild),r.firmwareText];
  if(r.airFirmware!=='未注明') details.push('天空端 '+r.airFirmware);
  if(r.stability==='未评估' || (r.mod!=='无 MOD' && !r.build)) details.push(r.release);
  if(r.status==='实飞记录' || (r.status==='实机验证' && r.stability!=='暂无实飞')) details.push(r.stability);
  if(r.latency) details.push(r.timingText);
  return {name:r.status,status:r.status,title:r.note,
    lines:details.filter(Boolean).map(text=>({text,warning:null}))};
}

function versionCard(group) {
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
    lines.push({text,warning:warn?status:null});
  }
  if(best!==r) {
    const version=best.build || (best.softwareVersion && best.platform) || best.firmwareText;
    line(grade+' · '+(version||'版号未注明'));
  }
  line(r.variantName+' · '+(best===r?grade:r.status),r.status);
  line(r.firmwareText);
  if(r.stability==='修复待复测')line(r.stability);
  for(const issue of issues) {
    if(issue===r.status || issue===best.status)continue;
    const affected=summary.filter(v=>v.status===issue);
    if(!affected.length)continue;
    const label=affected.length===1 && affected[0].build ? affected[0].build : affected.length+' 条记录';
    line(label+' · '+issue,issue);
  }
  const measured=group.find(v=>v.highlight==='同场对照'&&v.latency);
  if(measured)line(measured.build+' · '+measured.timingText);
  else if(r.latency)line(r.timingText);
  const title=group.map(v=>[v.variantName,v.firmwareText,v.status,v.latency&&v.timingText].filter(Boolean).join(' · ')).join('\n');
  return {name:r.schemeName,status:best.status,title,lines};
}

function cellCards(groups) {
  if(!groups)return [];
  const mixed=unique(groups.map(([r])=>r.feature)).length>1;
  const showReception=unique(groups.map(([r])=>r.reception).filter(Boolean)).length>1;
  return groups.map(group=>{
    const r=group[0];
    const label=featureLabel(r,{showFeature:mixed || r.feature==='遥控',showReception});
    const tag=[label,group.length>1 && group.length+' 条'].filter(Boolean).join(' · ');
    const card=group.length===1?singleCard(r):versionCard(group);
    return {...card,tag,ids:group.map(v=>v.id)};
  });
}

// One card has {ids, name, status, tag, title, lines: [{text, warning}]}.
// Both renderers receive plain text. Only the web renderer adds links and markup.
export function summarize(matrix,records=matrix.sorted,{filtered=false,list=false}={}) {
  const {rules,data}=matrix;
  const groups=schemes(records,rules.scheme,rules.highlights);
  const total=groups.length+' 个方案 · '+records.length+' / '+data.length+' 条';
  if(list || !groups.length)return {total,grid:null};
  return {total,grid:buildGrid(groups,matrix,total,filtered)};
}

function buildGrid(groups,{axes,checked,checkedText,legend},total,filtered) {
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
  const used=new Set();
  const rows=axes.hardware.filter(hardware=>cells.has(hardware)).map(hardware=>{
    const row=cells.get(hardware);
    const values=cols.map(air=>{
      const cards=cellCards(row.get(air));
      if(!cards.length)used.add(null);
      for(const card of cards) {
        used.add(card.status);
        for(const line of card.lines)if(line.warning)used.add(line.warning);
      }
      return cards;
    });
    return {hardware,cells:values};
  });
  return {columns:['地面硬件',...cols],rows,total,checked,checkedText,filtered,
    legend:legend.filter(entry=>used.has(entry.status))};
}
