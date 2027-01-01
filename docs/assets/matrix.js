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
// Sort for the detail dialog only. Array order and maturity never decide the verdict.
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
  r.verdict=r.status==='已移除'?'已移除 · 不适用':r.release==='无对应包'?'无对应包 · 待验证':r.maturity;
  r.issueText=r.issue ? r.issue.impact+' · '+r.issue.text : '未收录';
  r.timingText=r.latency ? r.timing+' · '+r.latency.result : '延迟未收录';
  r.featureLabel=[r.feature,r.reception].filter(Boolean).join(' · ');
  r.schemeName=r.software+(r.mod==='无 MOD'?'':' · '+r.mod);
  r.variantName=[r.highlight,r.buildLabel].filter(Boolean).join(' ');
  r.search=[r.hardware,aliases[r.hardware],r.platform,r.firmware,r.mod,r.build,r.air,r.airFirmware,r.note,
    r.maturity,r.versionType,r.verification,r.issueText,...r.performance,...r.flights.flatMap(f=>[f.pilot,f.scope,f.detail]),r.status,r.feature,r.reception,r.release,r.stability,r.timingText,r.latency?.test,r.highlight,
    ...(r.reports||[]).map(x=>x.title)].join(' ');
  return r;
}

export function prepareMatrix(records,rules={}) {
  const {features=[],receptions=[],timings=[],grades=[],verification=[],types=[],performances=[],highlights=[]}=rules;
  const data=records.map(prepareRecord);
  for(const r of data) {
    r.order=r.highlight ? highlights.indexOf(r.highlight) : highlights.length;
    r.identity=JSON.stringify([r.featureLabel,r.schemeName,r.platform,r.firmware,r.build,r.airFirmware,r.versionType]);
  }
  const axes={
    hardware:ordered(data.map(r=>r.hardware),hardwareOrder),
    air:ordered(data.map(r=>r.air),airOrder,djiAir),
    reception:ordered(data.map(r=>r.reception).filter(Boolean),receptions),
    maturity:grades,verification,versionType:types,performance:performances,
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
  const legend=grades.map(status=>({name:status,status}));
  legend.push({name:'— 暂无记录',status:null});
  return {data,axes,sorted,checked,checkedText:'最近核对　'+checked,legend,rules};
}

function cellSummary(records) {
  if(!records)return null;
  const sorted=records.sort(detailOrder);
  const mixed=unique(sorted.map(r=>r.feature)).length>1;
  const official=sorted.filter(r=>r.versionType==='正式版');
  let candidates=official.length?official:sorted;
  const preferred=official.length?['最新发布','插件稳定版']:['近期实测','插件稳定版','最新发布'];
  for(const mark of preferred) {
    const marked=candidates.filter(r=>r.highlight===mark);
    if(marked.length) {
      candidates=marked;
      break;
    }
  }
  const label=r=>{
    if(r.status==='已移除' || r.release==='无对应包')return r.verdict;
    const kind=r.versionType!=='未知'?r.versionType:r.release==='原厂配套'?'原厂配套':'类型未明';
    return [r.feature==='遥控' && '遥控',kind,r.maturity].filter(Boolean).join(' · ');
  };
  const labels=unique(candidates.map(label));
  const neutral=mixed || labels.length!==1;
  const representative=!neutral && candidates.length===1 ? candidates[0] : null;
  const ids=sorted.map(r=>r.id);
  if(representative)ids.unshift(...ids.splice(ids.indexOf(representative.id),1));
  return {ids, name:mixed?'图传与遥控分看':neutral?'分版本查看':labels[0],
    status:neutral?null:candidates[0].maturity, expand:!!representative};
}

// Both renderers receive plain text. Only the web renderer adds links and markup.
export function summarize(matrix,records=matrix.sorted,{filtered=false,list=false}={}) {
  const {rules,data}=matrix;
  const groups=new Set(records.map(r=>JSON.stringify(rules.scheme.map(k=>r[k]))));
  const total=groups.size+' 个方案 · '+records.length+' / '+data.length+' 条';
  if(list || !groups.size)return {total,grid:null};
  return {total,grid:buildGrid(records,matrix,total,filtered)};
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
      if(!cell || cell.status)used.add(cell?.status??null);
      return cell;
    });
    return {hardware,cells:values};
  });
  return {columns:['地面硬件',...cols],rows,total,checked,checkedText,filtered,
    legend:legend.filter(entry=>used.has(entry.status))};
}
