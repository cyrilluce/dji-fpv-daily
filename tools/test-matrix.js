import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareMatrix, summarize } from '../docs/assets/matrix.js';

const rules={
  scheme:['hardware','software','mod','air','feature','reception'],
  features:['图传','遥控'],highlights:['最新发布','近期实测','修复版','同场对照'],
  grades:['稳定可用','初步可用','实验阶段','无法正常使用','待验证']
};
const sample={
  hardware:'DJI Goggles 3',software:'Platform',mod:'Analog',air:'5.8G 模拟',feature:'图传',reception:'眼镜直收',
  maturity:'实验阶段',versionType:'开发版',verification:'地面测试',firmware:'未注明',airFirmware:'未注明',release:'发布包',checked:'2026-12-31',status:'实机验证'
};

const cell=(matrix,rows)=>summarize(matrix,rows).grid.rows[0].cells[0];

test('同格只显示当前正式版，乱序、筛选和导出不改变评级',()=>{
  const stable={...sample,versionType:'正式版',build:'1.0',verification:'长期实飞',maturity:'稳定可用'};
  const beta={...sample,versionType:'测试版',build:'1.1-beta',verification:'个人实飞',maturity:'无法正常使用',
    flights:[{scope:'第一飞',performance:'本次未见异常'},{scope:'重连',performance:'有明显问题'}]};
  const next={...sample,versionType:'正式版',build:'1.1',highlight:'最新发布',verification:'理论支持',maturity:'待验证'};
  for(const input of [[beta,stable,next],[next,beta,stable],[stable,next,beta]]) {
    const matrix=prepareMatrix(input,rules);
    assert.equal(cell(matrix).name,'正式版 · 待验证');
    assert.deepEqual(cell(matrix).ids.map(i=>matrix.data[i].build),['1.1','1.0','1.1-beta']);
    assert.deepEqual(summarize(matrix).grid.legend.map(l=>l.status),['待验证']);
    assert.equal(cell(matrix,matrix.data.filter(r=>r.build!=='1.1')).name,'正式版 · 稳定可用');
    const matched=matrix.data.filter(r=>r.performance.includes('本次未见异常'));
    assert.equal(cell(matrix,matched).name,'测试版 · 无法正常使用');
    assert.deepEqual(matched[0].flightLines,['第一飞｜本次未见异常','重连｜有明显问题']);
  }
});

test('未标明当前版本且结论有分歧时保留中性入口，修复不抹除旧故障',()=>{
  const failure={...sample,build:'old',status:'实测异常',maturity:'无法正常使用',fixSource:'fix'};
  const patch={...sample,build:'patch',highlight:'修复版',source:'fix',stability:'修复待复测'};
  for(const pair of [[failure,patch],[patch,failure]]) {
    const matrix=prepareMatrix(pair,rules);
    assert.equal(cell(matrix).name,'分版本查看');
    assert.equal(cell(matrix).status,null);
    assert(!cell(matrix).expand);
    assert.equal(cell(matrix,matrix.data.filter(r=>r.fixSource)).status,'无法正常使用');
  }
});

test('近期实测先于未测预发布，所有构建在同一弹窗且不向其他板型借色',()=>{
  const recent={...sample,air:'P1 AIO',versionType:'自编译版',build:'local',highlight:'近期实测'};
  const beta={...recent,versionType:'测试版',build:'beta',highlight:'最新发布',verification:'证据不足',maturity:'待验证'};
  for(const rows of [[recent,beta],[beta,recent]]) {
    const matrix=prepareMatrix([...rows,{...beta,air:'P1（未分型）'}],rules);
    assert.equal(cell(matrix).name,'自编译版 · 实验阶段');
    assert(cell(matrix).expand);
    assert.deepEqual(cell(matrix).ids.map(i=>matrix.data[i].build),['local','beta']);
    assert.equal(summarize(matrix).grid.rows[0].cells[1].name,'测试版 · 待验证');
    assert.equal(cell(matrix,matrix.data.filter(r=>r.build==='beta')).status,'待验证');
  }
});

test('图传和遥控共用入口但互不背书，空格不等于待验证',()=>{
  const matrix=prepareMatrix([{...sample,feature:'遥控',reception:null,maturity:'待验证'},sample,
    {...sample,hardware:'DJI Goggles N3',air:'HDZero'}],rules);
  const {columns,rows,legend}=summarize(matrix).grid;
  assert.deepEqual(columns,['地面硬件','5.8G 模拟','HDZero']);
  assert.equal(rows[0].cells[0].name,'图传与遥控分看');
  assert.equal(rows[0].cells[0].ids.length,2);
  assert.equal(rows[0].cells[1],null);
  assert.equal(cell(matrix,[matrix.data[0]]).name,'遥控 · 开发版 · 待验证');
  assert.deepEqual(legend.map(l=>l.status),['实验阶段',null]);
});

test('列表和空结果只统计方案与记录，不生成交叉表',()=>{
  const matrix=prepareMatrix(Object.freeze([Object.freeze({...sample}),{...sample,build:'other'}]),rules);
  assert.deepEqual(summarize(matrix,matrix.sorted,{list:true}),{total:'1 个方案 · 2 / 2 条',grid:null});
  assert.deepEqual(summarize(matrix,[]),{total:'0 个方案 · 0 / 2 条',grid:null});
});
