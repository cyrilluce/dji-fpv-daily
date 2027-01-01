import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareMatrix, summarize } from '../docs/assets/matrix.js';

const rules={
  scheme:['hardware','software','mod','air','feature','reception'],
  features:['图传','遥控'],highlights:['最新发布','近期实测','修复版','同场对照'],
  grades:['稳定可用','初步可用','实验阶段','地面验证','开发中']
};
const sample={
  hardware:'DJI Goggles 3',software:'Platform',mod:'Analog',air:'5.8G 模拟',feature:'图传',reception:'眼镜直收',
  maturity:'实验阶段',versionType:'开发版',verification:'地面测试',firmware:'未注明',airFirmware:'未注明',release:'发布包',checked:'2026-12-31',status:'实机验证'
};

const cell=(matrix,rows)=>summarize(matrix,rows).grid.rows[0].cells[0];

test('历史最高与新包独立，后续故障、下架、乱序都不抹去旧成果',()=>{
  const old={...sample,build:'1.0',config:'1.0',maturity:'初步可用',verification:'个人实飞'};
  const beta={...sample,versionType:'测试版',build:'1.1-beta',verification:'个人实飞',maturity:'实验阶段',
    flights:[{scope:'第一飞',performance:'本次未见异常'},{scope:'重连',performance:'有明显问题'}]};
  const next={...sample,versionType:'正式版',build:'1.1',highlight:'最新发布',verification:'理论支持',maturity:'开发中'};
  const removed={...next,build:'1.2',status:'已移除'};
  for(const input of [[beta,old,next],[next,beta,old,removed],[old,next,beta]]) {
    const m=prepareMatrix(input,rules);
    assert.equal(cell(m).status,'初步可用');
    assert.equal(cell(m).name,'Platform · Analog 1.0');
    assert.equal(m.data[cell(m).ids[0]].build,'1.0');
    assert.equal(cell(m,m.data.filter(r=>r.build==='1.1')).status,'开发中');
    const matched=m.data.filter(r=>r.performance.includes('本次未见异常'));
    assert.equal(cell(m,matched).status,'实验阶段');
    assert.deepEqual(matched[0].flightLines,['第一飞｜本次未见异常','重连｜有明显问题']);
    assert.deepEqual(summarize(m).grid.legend.map(l=>l.status),['初步可用']);
  }
});

test('官方标稳仅指明搭配，正式包和其他方案不借色',()=>{
  const declaration={...sample,firmware:'1600',build:'0.11.0',maturity:'开发中',verification:'理论支持',
    stableProof:{config:'1600',basis:'上游标稳',reason:'仅限该机型和固件'}};
  const branch={...sample,firmware:'1600',build:'PR93',maturity:'地面验证'};
  const visor={...sample,software:'Visor',build:'test',maturity:'初步可用'};
  const m=prepareMatrix([branch,visor,declaration],rules);
  assert.equal(cell(m).name,'Platform · Analog 1600');
  assert.equal(cell(m).status,'稳定可用');
  assert.equal(cell(m,[m.data[2]]).status,'开发中');
  assert.equal(cell(m,[m.data[1]]).status,'初步可用');
  assert.equal(cell(m,[m.data[0]]).status,'地面验证');
  assert.deepEqual(summarize(m,m.data,{stages:['稳定可用']}).rows.map(r=>r.build),['PR93','0.11.0']);
  assert.equal(summarize(m,m.data,{versionScope:true}).grid.rows[0].cells[0].status,'初步可用');
});

test('同级只数并列方案，优先有代表性证据的配置，不按发布标记选取',()=>{
  const a={...sample,build:'new',highlight:'最新发布'};
  const b={...sample,build:'test',preferred:true,mod:'Other'};
  for(const rows of [[a,b],[b,a]]) {
    const m=prepareMatrix([...rows,{...a,build:'old'}],rules);
    assert.equal(cell(m).name,'Platform · Other');
    assert.equal(cell(m).label,'实验阶段 · 并列 2');
    assert.equal(cell(m).ids.length,3);
  }
});

test('同一板型历史实飞与未测 Beta 分开，其他板型保留暂无进展',()=>{
  const a={...sample,air:'P1 AIO',config:'0900',build:'local'};
  const beta={...a,build:'beta',maturity:'暂无进展'};
  const m=prepareMatrix([a,beta,{...beta,air:'P1（未分型）'}],rules);
  assert.equal(cell(m).status,'实验阶段');
  assert.equal(cell(m,[m.data[1]]).label,'—');
  assert.equal(summarize(m).grid.rows[0].cells[1].status,null);
});

test('图传、遥控和接收方式独立，无记录与无进展的证据分开',()=>{
  const m=prepareMatrix([{...sample,feature:'遥控',reception:null,maturity:'开发中'},sample,
    {...sample,reception:'网卡接收',maturity:'地面验证'},
    {...sample,hardware:'DJI Goggles N3',air:'HDZero'}],rules);
  const {columns,rows,legend}=summarize(m).grid;
  assert.deepEqual(columns,['地面硬件','5.8G 模拟','HDZero']);
  assert.equal(rows[0].cells[0].label,'图传 · 实验阶段');
  assert.equal(rows[0].cells[0].ids.length,3);
  assert.equal(rows[0].cells[1],null);
  assert.equal(cell(m,[m.data[0]]).label,'遥控 · 开发中');
  assert.equal(cell(m,[m.data[2]]).status,'地面验证');
  assert.deepEqual(legend.map(l=>l.status),['实验阶段',null]);
});

test('列表和空结果不生成表格，原始记录保持不变',()=>{
  const m=prepareMatrix(Object.freeze([Object.freeze({...sample}),{...sample,build:'other'}]),rules);
  assert.equal(summarize(m,m.sorted,{list:true}).total,'1 个方案 · 2 / 2 条');
  assert.deepEqual(summarize(m,[]),{total:'0 个方案 · 0 / 2 条',grid:null,rows:[]});
});

test('同方案地面复测优先展示成功配置，保留旧问题且不覆盖飞行故障',()=>{
  const source='https://example.org/77';
  const old={...sample,source,build:'beta2',fixSource:source,issue:{impact:'影响使用'},status:'实测异常'};
  const fix={...sample,source,build:'PR77',config:'PR77',maturity:'地面验证',received:true};
  for(const input of [[old,fix],[fix,old]]) {
    const m=prepareMatrix(input,rules);
    assert.equal(cell(m).status,'地面验证');
    assert.deepEqual(cell(m).ids.map(i=>m.data[i].build),['PR77','beta2']);
    assert.equal(cell(m,m.data.filter(r=>r.build==='beta2')).status,'实验阶段');
  }
  for(const other of [{...fix,stability:'修复待复测'},{...fix,mod:'其他插件'},{...fix,source:'其他来源'}])
    assert.equal(cell(prepareMatrix([old,other],rules)).status,'实验阶段');
  assert.equal(cell(prepareMatrix([{...old,verification:'个人实飞'},fix],rules)).status,'实验阶段');
});

test('厂商兼容声明和原厂实测按范围展示',()=>{
  const stock={...sample,status:'官方支持',verification:'理论支持',maturity:'开发中'};
  const specs='https://example.org/specs';
  const measured={...stock,verification:'地面测试',maturity:'地面验证',latency:{source:specs}};
  const m=prepareMatrix([stock,measured],rules);
  assert.equal(cell(m,[m.data[0]]).label,'官方支持 · 未收录实测');
  assert.equal(cell(m).label,'地面验证');
  assert.equal(summarize(m).rows[0].peak.source,specs);
});
