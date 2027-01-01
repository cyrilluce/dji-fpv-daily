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
// Release labels order the detail dialog only.
function detailOrder(a,b) {
  return (b.versionType==='正式版')-(a.versionType==='正式版') ||
    a.order-b.order || a.identity.localeCompare(b.identity,'zh-CN',{numeric:true});
}
const flightStages=['实飞稳定','多方试飞','独立试飞','单方试飞','短飞验证'];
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
  r.buildLabel=r.modBuild || r.firmware;
  r.flights=raw.flights||[];
  r.performance=r.flights.length?unique(r.flights.map(f=>f.performance)):['暂无实飞'];
  r.flightLines=r.flights.map(f=>f.scope+'｜'+f.performance);
  r.verdict=r.status==='已移除'?'已移除':r.release==='无对应包'?'无对应包':
    r.status==='实测异常'?r.issue.impact:r.verification;
  r.stageLabel=r.status==='官方支持'&&r.verification==='理论支持'?'官方支持 · 未收录实测':r.maturity;
  r.issueText=r.issue ? r.issue.impact+' · '+r.issue.text : '未收录';
  r.timingText=r.latency ? r.timing+' · '+r.latency.result : '延迟未收录';
  r.featureLabel=[r.feature,r.reception].filter(Boolean).join(' · ');
  r.schemeName=r.software+(r.mod==='无 MOD'?'':' · '+r.mod);
  r.variantName=[r.highlight,r.buildLabel].filter(Boolean).join(' ');
  r.search=[r.hardware,aliases[r.hardware],r.platform,r.firmware,r.mod,r.build,r.air,r.airFirmware,r.note,
    r.reason,r.config,r.stableProof?.basis,r.stageLabel,r.versionType,r.verification,r.issueText,...r.performance,...r.flights.flatMap(f=>[f.pilot,f.scope,f.detail]),r.status,r.feature,r.reception,r.release,r.stability,r.timingText,r.latency?.test,r.highlight,
    ...(r.reports||[]).map(x=>x.title)].join(' ');
  return r;
}

export function prepareMatrix(records,rules={}) {
  const {features=[],receptions=[],timings=[],grades=[],verification=[],types=[],performances=[],highlights=[]}=rules;
  const data=records.map(prepareRecord);
  for(const r of data) {
    r.order=r.highlight ? highlights.indexOf(r.highlight) : highlights.length;
    r.key=JSON.stringify((rules.scheme||[]).map(k=>r[k]));
    r.identity=JSON.stringify([r.featureLabel,r.schemeName,r.platform,r.firmware,r.build,r.airFirmware,r.versionType]);
  }
  const axes={
    hardware:ordered(data.map(r=>r.hardware),hardwareOrder),
    air:ordered(data.map(r=>r.air),airOrder,djiAir),
    reception:ordered(data.map(r=>r.reception).filter(Boolean),receptions),
    maturity:[...grades,'暂无进展'],verification,versionType:types,performance:performances,
    build:unique(data.map(r=>r.buildLabel)),
    stability:ordered(['实飞稳定',...data.map(r=>r.stability)],[...flightStages,'连续运行','暂无实飞','修复待复测','已知异常']),
    timing:ordered(data.map(r=>r.timing),timings)
  };
  const sorted=[...data].sort((a,b)=>
    djiAir.includes(a.air)-djiAir.includes(b.air)||
    axes.hardware.indexOf(a.hardware)-axes.hardware.indexOf(b.hardware)||
    axes.air.indexOf(a.air)-axes.air.indexOf(b.air)||
    features.indexOf(a.feature)-features.indexOf(b.feature));
  const checked=data.map(r=>r.checked).sort().pop();
  const legend=grades.map(status=>({name:status==='开发中'?'开发中 / 仅声明支持':status,status}));
  legend.push({name:'— 暂无进展',status:null});
  return {data,axes,sorted,checked,checkedText:'最近核对　'+checked,legend,rules};
}

// A scheme may have a project-wide endorsement. It never describes a single download.
function assess(r,versionScope,grades) {
  const proof=!versionScope && r.stableProof;
  const status=proof?'稳定可用':r.maturity;
  const name=[r.schemeName,proof?proof.config:r.config].filter(Boolean).join(' ');
  const rank=status==='暂无进展'?grades.length:grades.indexOf(status);
  const source=r.status==='官方支持'&&r.latency?.source?r.latency.source:r.source;
  return {id:r.id,key:r.key,name,status,rank,reason:proof?proof.reason:r.reason,
    label:proof?status:r.stageLabel,proof,source,preferred:!!r.preferred,identity:r.identity};
}

function bestFirst(a,b) {
  return a.rank-b.rank || b.preferred-a.preferred || a.identity.localeCompare(b.identity,'zh-CN',{numeric:true});
}

function cellSummary(records) {
  if(!records)return null;
  const peaks=unique(records.map(r=>r.peak)).sort(bestFirst);
  const best=peaks[0];
  const tied=peaks.filter(p=>p.status===best.status).length;
  const sorted=records.sort((a,b)=>peaks.indexOf(a.peak)-peaks.indexOf(b.peak) ||
    (b.id===b.peak.id)-(a.id===a.peak.id) || detailOrder(a,b));
  const feature=sorted[0].feature;
  const label=[(feature==='遥控'||sorted.some(r=>r.feature!==feature))&&feature,
    best.status==='暂无进展'?'—':best.label,sorted[0].received==='仅下行'&&'无视频',
    (sorted[0].status==='已移除'||sorted[0].release==='无对应包')&&sorted[0].verdict,tied>1&&'并列 '+tied].filter(Boolean).join(' · ');
  return {ids:sorted.map(r=>r.id),name:best.name,label,status:best.status==='暂无进展'?null:best.status};
}

// Filter versions first, then compare within each scheme, then across schemes in a cell.
export function summarize(matrix,records=matrix.sorted,{filtered=false,list=false,versionScope=false,stages=[]}={}) {
  const {rules,data}=matrix;
  const groups=new Map();
  const allowed=new Set(records);
  for(const r of records) {
    // Only a matching, successful ground retest can supersede a ground fault here.
    // Keep the fault in the dialog and when its own version is selected.
    if(r.fixSource && r.verification==='地面测试' && records.some(v=>
      v.key===r.key && v.source===r.fixSource && v.received===true && v.maturity==='地面验证' && v.stability!=='修复待复测'))continue;
    const partial=r.stableProof && data.some(v=>v.key===r.key && !allowed.has(v) &&
      (v.firmware===r.firmware || r.stableProof.basis==='正式支持与社区实飞'));
    const candidate=assess(r,versionScope||partial,rules.grades);
    if(!groups.has(r.key)||bestFirst(candidate,groups.get(r.key))<0)groups.set(r.key,candidate);
  }
  const rows=[];
  for(const r of records) {
    const peak=groups.get(r.key);
    if(!stages.length||stages.includes(peak.status))rows.push({...r,peak});
  }
  const total=unique(rows.map(r=>r.key)).length+' 个方案 · '+rows.length+' / '+data.length+' 条';
  const grid=list||!rows.length?null:buildGrid(rows,matrix,total,filtered);
  return {total,grid,rows};
}

function buildGrid(records,{axes,checked,checkedText,legend},total,filtered) {
  const cells=new Map();
  const present=new Set();
  for(const record of records) {
    const {hardware,air}=record;
    present.add(air);
    if(!cells.has(hardware)) cells.set(hardware,new Map());
    const row=cells.get(hardware);
    if(!row.has(air))row.set(air,[]);
    row.get(air).push(record);
  }
  const cols=axes.air.filter(air=>present.has(air));
  const used=new Set();
  const rows=axes.hardware.filter(hardware=>cells.has(hardware)).map(hardware=>{
    const row=cells.get(hardware);
    const values=cols.map(air=>{
      const cell=cellSummary(row.get(air));
      used.add(cell?.status??null);
      return cell;
    });
    return {hardware,cells:values};
  });
  return {columns:['地面硬件',...cols],rows,total,checked,checkedText,filtered,
    legend:legend.filter(entry=>used.has(entry.status))};
}
