import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareMatrix, summarize } from '../docs/assets/matrix.js';

const rules={
  scheme:['hardware','software','mod','air','feature','reception'],
  features:['图传','遥控'],highlights:['最新发布','修复版','同场对照'],
  statuses:['实飞记录','实机验证','待验证','实测异常']
};
const sample={
  hardware:'DJI Goggles 3',software:'Platform',mod:'Analog',air:'5.8G 模拟',feature:'图传',reception:'眼镜直收',
  firmware:'未注明',airFirmware:'未注明',release:'发布包',checked:'2026-12-31',status:'实机验证'
};

test('历史实飞决定底色，发布版和同场延迟各自带版号',()=>{
  const records=[
    {...sample,build:'old',status:'实飞记录',stability:'多方试飞',highlight:'同场对照',
      latency:{type:'首像素',result:'12 ms'}},
    {...sample,build:'new',highlight:'最新发布'}
  ];
  const matrix=prepareMatrix(records,rules);
  const {rows}=summarize(matrix).grid;
  const [card]=rows[0].cells[0];
  assert.deepEqual(card.ids,[1,0]);
  assert.equal(card.status,'实飞记录');
  assert.equal(card.tag,'2 条');
  assert.deepEqual(card.lines.map(l=>l.text),['多方实飞 · old','最新发布 new · 实机验证','old · 首像素 · 12 ms']);
  const filtered=summarize(matrix,[matrix.data[1]],{filtered:true}).grid;
  assert.deepEqual(filtered.legend.map(l=>l.status),['实机验证']);
  assert.equal(filtered.rows[0].cells[0][0].tag,'');
  assert(!JSON.stringify(filtered).includes('12 ms'));
  assert.deepEqual(summarize(matrix).grid.rows,rows);
});

test('修复版只收起对应故障，筛选掉修复版后恢复原告警',()=>{
  const failure={...sample,build:'old',status:'实测异常',fixSource:'fix'};
  const matrix=prepareMatrix([failure,{...sample,build:'patch',highlight:'修复版',source:'fix',stability:'修复待复测'},
    {...sample,build:'later',status:'实测异常'}],rules);
  const {rows,legend}=summarize(matrix).grid;
  const [card]=rows[0].cells[0];
  assert.deepEqual(legend.map(l=>l.status),['实机验证','实测异常']);
  assert.deepEqual(card.lines.filter(l=>l.warning),[{text:'later · 实测异常',warning:'实测异常'}]);
  assert(card.title.includes('old · 实测异常'));
  const old=summarize(matrix,[matrix.data[0]],{filtered:true}).grid;
  assert.equal(old.rows[0].cells[0][0].status,'实测异常');
});

test('同格的图传和遥控互不借用状态，空格和纯图传不添加角标',()=>{
  const matrix=prepareMatrix([{...sample,feature:'遥控',reception:null,status:'待验证'},sample,
    {...sample,hardware:'DJI Goggles N3',air:'HDZero',note:'<原始证据>'}],rules);
  const {columns,rows,legend}=summarize(matrix).grid;
  assert.deepEqual(columns,['地面硬件','5.8G 模拟','HDZero']);
  assert.deepEqual(rows[0].cells[0].map(c=>[c.tag,c.status]),[['图传','实机验证'],['遥控','待验证']]);
  assert.deepEqual(rows[0].cells[1],[]);
  assert.equal(rows[1].cells[1][0].tag,'');
  assert.equal(rows[1].cells[1][0].title,'<原始证据>');
  assert.deepEqual(legend.map(l=>l.status),['实机验证','待验证',null]);
});

test('列表和空结果只统计方案与记录，不生成交叉表',()=>{
  const matrix=prepareMatrix(Object.freeze([Object.freeze({...sample}),{...sample,build:'other'}]),rules);
  assert.deepEqual(summarize(matrix,matrix.sorted,{list:true}),{total:'1 个方案 · 2 / 2 条',grid:null});
  assert.deepEqual(summarize(matrix,[]),{total:'0 个方案 · 0 / 2 条',grid:null});
});
