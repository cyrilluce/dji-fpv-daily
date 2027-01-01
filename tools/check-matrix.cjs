const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function checkImage(page) {
  // Capture the actual ClipboardItem without changing the tester's clipboard.
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {value: {async write([item]) {
      const png = await item.getType('image/png');
      window.copiedPng = png;
      const bitmap = await createImageBitmap(png);
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.drawImage(bitmap, 0, 0);
      window.capture = {type:png.type, width:bitmap.width, height:bitmap.height,
        pixel:[...ctx.getImageData(0,0,1,1).data]};
      bitmap.close();
    }}});
  });
  const copy = async () => {
    await page.evaluate(() => { window.capture = null; });
    await page.click('#copy-matrix');
    await page.waitForFunction(() => window.capture && !document.querySelector('#copy-matrix').disabled);
    return page.evaluate(() => window.capture);
  };
  await page.locator('#results .scroll').evaluate(el => el.scrollTo(el.scrollWidth, el.scrollHeight));
  const full = await copy();
  assert.equal(full.type, 'image/png');
  assert(full.width > page.viewportSize().width && full.height > page.viewportSize().height);
  await page.emulateMedia({colorScheme:'light'});
  await page.fill('input[name="q"]','OpenN3Display');
  const small = await copy();
  assert(small.width < full.width && small.height < full.height);
  assert.notDeepEqual(small.pixel, full.pixel);
  // A renderer-only change must not alter the exported content.
  await page.evaluate(() => {
    window.originalPng = window.copiedPng;
    document.querySelector('#results').replaceChildren();
    document.querySelector('#total').textContent = 'Custom counter';
  });
  await copy();
  assert(await page.evaluate(async () => {
    const a = new Uint8Array(await window.originalPng.arrayBuffer());
    const b = new Uint8Array(await window.copiedPng.arrayBuffer());
    return a.length === b.length && a.every((byte, i) => byte === b[i]);
  }));
  await page.evaluate(() => { navigator.clipboard.write = () => Promise.reject(new Error('denied')); });
  const [file] = await Promise.all([page.waitForEvent('download'), page.click('#copy-matrix')]);
  assert(file.suggestedFilename().endsWith('.png'));
  assert.equal(await file.failure(), null);
  await page.fill('input[name="q"]','no-such-device-for-export');
  assert(await page.locator('#copy-matrix').isHidden());
  await page.fill('input[name="q"]','');
}

async function check(browser) {
  const page = await browser.newPage({ colorScheme: 'light' });
  const base = process.argv[2] || 'http://127.0.0.1:8090/';
  const data = await (await page.request.get(base + 'compatibility.json')).json();
  const hardware = ['DJI Goggles N3', 'DJI Goggles 3'];
  const air = ['P1 AIO', 'Ascent Lite+'];
  const expected = data.flatMap((r,i) => hardware.includes(r.hardware) && air.includes(r.air) ? [i] : []);
  assert(expected.length > 0);
  await page.goto(base + 'matrix/?hardware=DJI+Goggles+N3');
  await page.waitForSelector('.cross');
  assert.equal(await page.locator('input:checked').count(), 1);
  for (const [name, values] of Object.entries({ hardware, air })) {
    await page.click('[data-field="' + name + '"] summary');
    for (const value of values) await page.check('input[value="' + value + '"]');
    await page.keyboard.press('Escape');
    assert.deepEqual(new URL(page.url()).searchParams.getAll(name).sort(), [...values].sort());
  }
  const ids = () => page.locator('#results [data-id], #results [data-ids]').evaluateAll(nodes =>
    nodes.flatMap(n => (n.dataset.ids || n.dataset.id).split(',').map(Number)).sort((a,b) => a-b));
  assert.deepEqual(await ids(), expected);
  assert.equal(new URL(page.url()).searchParams.has('view'), false);
  await page.reload();
  await page.waitForSelector('.cross');
  assert.deepEqual(await ids(), expected);
  const colors = () => page.locator('.cross [data-status]:not([data-status=""])').evaluateAll(cells => cells.map(c => getComputedStyle(c).backgroundColor));
  const light = await colors();
  assert.equal(light.length,new Set(expected.filter(i=>data[i].maturity!=='暂无进展').map(i=>data[i].hardware+'|'+data[i].air)).size);
  await page.emulateMedia({ colorScheme: 'dark' });
  assert.notDeepEqual(await colors(), light);
  await page.click('[type="reset"]');
  await page.waitForFunction(() => !location.search.includes('hardware='));
  assert.deepEqual(await ids(), data.map((_,i) => i));
  const rows = await page.locator('.cross tbody th').allTextContents();
  const cols = await page.locator('.cross thead th').allTextContents();
  const choices = name => page.locator('input[name="'+name+'"]').evaluateAll(xs => xs.map(x => x.value));
  assert.deepEqual(rows, await choices('hardware'));
  assert.deepEqual(cols.slice(1), await choices('air'));
  assert.deepEqual(rows.slice(0,6), ['DJI Goggles 3','DJI Goggles N3','DJI Goggles 2',
    'DJI Goggles Integra','DJI FPV Goggles V2','DJI FPV Goggles V1']);
  const stock = ['O4 Air Unit Pro','O4 Air Unit','O3 Air Unit','DJI FPV Air Unit（初代）','Avata 2','Neo'];
  assert.deepEqual(cols.slice(-stock.length), stock);
  const key = r => JSON.stringify([r.hardware,r.air]);
  const options = await page.locator('.cross button').evaluateAll(buttons => buttons.map(b =>
    [(b.dataset.ids || b.dataset.id).split(',').map(Number), b.closest('tr').sectionRowIndex,
     b.closest('td').cellIndex, b.innerText,b.dataset.status,b.childElementCount]));
  assert.equal(options.length, new Set(data.map(key)).size);
  for (const [records,row,col,text,status,children] of options) {
    const r = data[records[0]];
    assert.equal(children,2);
    assert.equal(text.split('\n').length,2);
    assert(records.every(i=>key(data[i])===key(r)));
    assert.deepEqual([rows[row],cols[col]],[r.hardware,r.air]);
    if(records.some(i=>data[i].feature!==r.feature))assert(text.includes(r.feature));
    const stages=['稳定可用','初步可用','实验阶段','地面验证','开发中','暂无进展'];
    const candidates=records.map(i=>data[i]).filter(v=>!v.fixSource||v.verification!=='地面测试'||
      !records.some(i=>data[i].source===v.fixSource&&data[i].maturity==='地面验证'&&data[i].stability!=='修复待复测'));
    const best=stages.find(grade=>candidates.some(v=>grade===(v.stableProof?'稳定可用':v.maturity)));
    assert.equal(status,best==='暂无进展'?'':best);
    assert.equal(best,r.stableProof?'稳定可用':r.maturity);
    assert(text.includes(r.software));
    if(r.mod)assert(text.includes(r.mod));
    if(r.status==='官方支持'&&r.verification==='理论支持')assert(text.includes('官方支持 · 未收录实测'));
    if(r.received==='仅下行')assert(text.includes('无视频'));
  }
  for (const card of await page.locator('.cross button[data-ids]').all()) {
    const members = (await card.getAttribute('data-ids')).split(',').map(Number);
    await card.click();
    const variants = page.locator('#record .variant');
    assert.equal(await variants.count(), members.length);
    for(const id of members) {
      const r = data[id];
      const detail = page.locator('[data-version="'+id+'"]');
      const text = await detail.textContent();
      for (const value of [r.software,r.mod,r.feature,r.reception,r.note,r.status,r.issue?.text,r.verification,r.versionType,r.build,r.softwareVersion,r.latency?.result,r.latency?.test]) {
        if (value) assert(text.includes(value),value);
      }
      for(const f of r.flights||[]) {
        const flight=detail.locator('.flight').filter({hasText:f.scope});
        assert((await flight.textContent()).includes(f.detail));
        assert.equal(await flight.locator('a').getAttribute('href'), f.source);
      }
      const urls = await detail.locator('a').evaluateAll(links => links.map(a => a.getAttribute('href')));
      for(const url of [r.source,r.fixSource,...(r.reports||[]).map(x=>x.source)].filter(Boolean)) assert(urls.includes(url));
    }
    await page.keyboard.press('Escape');
  }
  await checkImage(page);
  await page.click('[data-view="list"]');
  assert(await page.locator('#copy-matrix').isHidden());
  assert.equal(new URL(page.url()).searchParams.get('view'), 'list');
  await page.reload();
  await page.waitForSelector('.list');
  const listed = await page.locator('.list [data-id]').evaluateAll(trs => trs.map(tr => +tr.dataset.id));
  const isStock = i => stock.includes(data[i].air);
  assert.deepEqual(listed, [...listed].sort((a,b) => isStock(a)-isStock(b) ||
    rows.indexOf(data[a].hardware)-rows.indexOf(data[b].hardware) ||
    cols.indexOf(data[a].air)-cols.indexOf(data[b].air) ||
    (data[a].feature==='遥控')-(data[b].feature==='遥控')));
  const matching = test => data.flatMap((r,i) => test(r) ? [i] : []);
  const oldKinds = {
    '图传': r => r.feature==='图传' && r.reception!=='网卡接收',
    '网卡': r => r.reception==='网卡接收',
    '遥控': r => r.feature==='遥控'
  };
  for(const [kind, test] of Object.entries(oldKinds)) {
    await page.goto(base+'matrix/?kind='+kind);
    await page.waitForSelector('.cross');
    assert.deepEqual(await ids(),matching(test));
    assert(!new URL(page.url()).searchParams.has('kind'));
  }
  await page.click('[data-feature="图传"]');
  assert.deepEqual(await ids(),matching(r=>r.feature==='图传'));
  assert(!(await page.locator('.cross').innerText()).includes('图传与遥控分看'));
  await page.click('[data-field="reception"] summary');
  for(const method of ['独立接收器','网卡接收'])await page.check('input[value="'+method+'"]');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.waitForSelector('.cross');
  assert.deepEqual(await ids(),matching(r=>['独立接收器','网卡接收'].includes(r.reception)));
  await page.click('[data-feature="遥控"]');
  assert.deepEqual(await ids(),matching(oldKinds['遥控']));
  assert(!new URL(page.url()).searchParams.has('reception'));
  assert.equal(await page.locator('[data-field="reception"] summary span').innerText(), '不适用');
  await page.click('[data-field="reception"] summary');
  await page.check('input[value="网卡接收"]');
  await page.keyboard.press('Escape');
  assert.deepEqual(await ids(),matching(oldKinds['网卡']));
  await page.click('[data-view="list"]');
  assert((await page.locator('.list tbody tr').first().innerText()).includes('图传 · 网卡接收'));
  await page.goto(base + 'matrix/?software=Visor&view=grid');
  await page.waitForSelector('.cross');
  const visor = data.findIndex(r => r.software === 'Visor' && r.softwareVersion && r.build);
  const release = data.findIndex(r => r.software === 'Visor' && r.highlight === '插件稳定版');
  assert(visor >= 0 && release >= 0);
  const cell = page.locator('.cross button[data-ids]').first();
  await cell.click();
  const stockText=await page.locator('[data-version="'+release+'"]').textContent();
  assert(stockText.includes('DJI 固件 ' + data[release].firmware));
  assert(!stockText.includes('Visor Core ' + data[release].firmware));
  const compared = page.locator('[data-version="'+visor+'"]');
  if(!await compared.evaluate(el=>el.open))await compared.locator('summary').click();
  const record = await compared.innerText();
  assert(record.includes('Visor Core ' + data[visor].softwareVersion));
  assert(record.includes('Analog VRX · ' + data[visor].build));
  await page.keyboard.press('Escape');
  await page.fill('input[name="q"]', data[visor].softwareVersion);
  assert((await ids()).includes(visor));
  assert.equal(await page.locator('.cross button[data-ids]').count(), 0);
  await page.goto(base + 'matrix/?hardware=DJI+Goggles+3&software=TinkerGlass&mod=Analog+FPV');
  await page.waitForSelector('.cross');
  assert.equal(await page.locator('.cross button').count(), 1);
  assert.equal(await cell.innerText(),'TinkerGlass · Analog FPV 1600\n稳定可用');
  await cell.click();
  const latest=data.find(r=>r.hardware==='DJI Goggles 3'&&r.mod==='Analog FPV'&&r.highlight==='最新发布');
  assert((await page.locator('.variant[open] summary').innerText()).includes('最新发布 '+latest.build));
  assert((await page.locator('dialog').textContent()).includes('多方实飞'));
  assert((await page.locator('.peak').first().innerText()).includes('不能证明 0.11.0 下载包已实飞'));
  assert((await page.locator('.peak a').first().getAttribute('href')).endsWith('v0.11.0/README.md'));
  await page.keyboard.press('Escape');
  await page.click('[data-field="status"] summary');
  await page.check('input[value="实机验证"]');
  await page.keyboard.press('Escape');
  assert.deepEqual(await ids(),matching(r=>r.hardware==='DJI Goggles 3'&&r.software==='TinkerGlass'&&r.mod==='Analog FPV'&&r.status==='实机验证'));
  assert(!(await page.locator('.cross').innerText()).includes('多方实飞'));
  await page.click('[data-field="status"] summary');
  await page.click('[data-field="status"] button');
  await page.click('[data-field="timing"] summary');
  await page.check('input[value="端到端"]');
  await page.keyboard.press('Escape');
  const matched = await ids();
  assert(matched.length && matched.every(i => data[i].latency?.type==='端到端'));
  assert(!(await page.locator('.cross').innerText()).includes('首像素'));
  const times = ['端到端','机内计时'];
  await page.goto(base + 'matrix/?view=list&timing=端到端&timing=机内计时');
  await page.waitForSelector('.list');
  assert.deepEqual(await ids(), data.flatMap((r,i) => times.includes(r.latency?.type) ? [i] : []));
  await page.click('[data-field="stability"] summary');
  await page.check('input[value="连续运行"]');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.waitForSelector('.list');
  const runs = data.flatMap((r,i) => r.stability === '连续运行' && times.includes(r.latency?.type) ? [i] : []);
  assert(runs.length);
  assert.deepEqual(await ids(), runs);
  await page.locator('.detail').first().click();
  const sample = data[+(await page.locator('.list [data-id]').first().getAttribute('data-id'))];
  assert((await page.locator('#record').textContent()).includes(sample.latency.test));
  await page.keyboard.press('Escape');
  await page.goto(base + 'matrix/?status=台架出图&stability=仅台架&stability=连续台架');
  await page.waitForSelector('.cross');
  const legacy = new URL(page.url()).searchParams;
  assert.equal(legacy.get('status'), '实机验证');
  assert.deepEqual(legacy.getAll('stability').sort(), ['暂无实飞','连续运行'].sort());
  assert.deepEqual(await ids(), data.flatMap((r,i) =>
    r.status === '实机验证' && (!r.stability || r.stability === '连续运行') ? [i] : []));
  assert(!(await page.locator('#matrix').innerText()).includes('仅台架'));
  await page.goto(base + 'matrix/?stability=实飞稳定');
  await page.waitForSelector('#clear, .cross');
  assert.deepEqual(await ids(), data.flatMap((r,i) => r.stability === '实飞稳定' ? [i] : []));
  await page.goto(base);
  await page.waitForSelector('#stats:not(:empty)');
  const quick = name => page.locator('#quick select[name="'+name+'"] option').allTextContents();
  assert.deepEqual((await quick('hardware')).slice(1), rows);
  assert.deepEqual((await quick('air')).slice(1), cols.slice(1));

  // Separating functions and reception methods must survive version grouping.
  const video = {...latest, stableProof:undefined, status:'实机验证', maturity:'实验阶段', verification:'地面测试', stability:undefined};
  await page.route('**/compatibility.json', route => route.fulfill({json: [
    {...video, feature:'遥控', reception:null, status:'待验证',maturity:'开发中'},
    video, {...video, build:'older', highlight:undefined},
    {...video, reception:'独立接收器', status:'项目支持',maturity:'开发中'}
  ]}));
  await page.goto(base+'matrix/');
  await page.waitForSelector('.cross');
  assert((await cell.innerText()).includes('图传 · 实验阶段'));
  await cell.click();
  assert.equal(await page.locator('.variant').count(),4);
  assert.equal(await page.locator('.variant[open]').count(),1);
  await page.keyboard.press('Escape');
  await page.unroute('**/compatibility.json');

  // A historical flight, failed package and repair all retain their own verdicts.
  const repair = {...video, build:'patch', highlight:'修复版',stability:'修复待复测'};
  const incident = {...video,versionType:'测试版',build:'broken', maturity:'实验阶段', status:'实测异常',
    issue:{impact:'阻断使用',text:'断图'},source:'https://example.org/issue', fixSource:repair.source};
  await page.route('**/compatibility.json',route=>route.fulfill({json:[
    {...latest,build:'older',highlight:undefined,status:'实飞记录',verification:'长期实飞',maturity:'初步可用',stableProof:undefined,config:'历史实飞'},
    incident, repair, {...latest,build:'fresh',stableProof:undefined}
  ]}));
  await page.goto(base+'matrix/');
  assert((await cell.innerText()).includes('历史实飞\n初步可用'));
  await cell.click();
  assert((await page.locator('.variant[open] summary').innerText()).includes('older'));
  assert.equal(await page.locator('.variant').count(),4);
  await page.keyboard.press('Escape');
  // Compare the actual PNG text colors to the page, without writing to the system clipboard.
  await page.evaluate(()=>{
    const draw=CanvasRenderingContext2D.prototype.fillText;
    window.ink={};
    CanvasRenderingContext2D.prototype.fillText=function(text,...args) {
      window.ink[text]=this.fillStyle;
      draw.call(this,text,...args);
    };
    Object.defineProperty(navigator,'clipboard',{value:{async write([item]) {
      window.exported=(await item.getType('image/png')).size;
    }}});
  });
  await page.click('#copy-matrix');
  await page.waitForFunction(()=>window.exported);
  assert(await page.locator('.cross button').evaluateAll(labels=>{
    const ctx=document.createElement('canvas').getContext('2d');
    return labels.every(el=>{
      ctx.fillStyle=getComputedStyle(el).color;
      return Array.from(el.children).every(line=>window.ink[line.textContent]===ctx.fillStyle);
    });
  }));
  assert(!(await page.evaluate(()=>Object.keys(window.ink))).some(s=>s.includes('older')||s.includes('broken')));
  await page.fill('input[name="q"]','broken');
  assert.equal(await page.locator('.cross button').getAttribute('data-status'),'实验阶段');
  await page.unroute('**/compatibility.json');

  await page.setViewportSize({width:375,height:812});
  await page.goto(base+'matrix/?hardware=DJI+Goggles+N3&air=P1+AIO');
  await page.waitForSelector('.cross');
  const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
  assert(await fits());
  assert.equal(await cell.innerText(),'TinkerGlass · fpvOS 0900·本地版\n实验阶段');
  await cell.click();
  assert.equal(await page.locator('.variant').count(),4);
  assert.equal(await page.locator('.variant summary [data-status="实验阶段"]').count(),2);
  assert((await page.locator('.variant[open] summary').innerText()).includes('c382a9a9'));
  assert((await page.locator('.variant[open]').innerText()).includes('936.6 ms'));
  assert((await page.locator('dialog').textContent()).includes('0.2.0-beta.1'));
  assert(await page.locator('dialog').evaluate(el=>el.scrollWidth<=el.clientWidth));
  await page.keyboard.press('Escape');
  assert(!(await page.locator('#criteria').evaluate(el=>el.open)));
  await page.click('#criteria > summary');
  for(const [field,value] of [['maturity','实验阶段'],['verification','个人实飞'],['versionType','自编译版'],['build','c382a9a9（本地构建）']]) {
    await page.click('[data-field="'+field+'"] summary');
    await page.check('input[name="'+field+'"][value="'+value+'"]');
    await page.keyboard.press('Escape');
  }
  await page.reload();
  await page.waitForSelector('.cross');
  assert.deepEqual(await ids(),matching(r=>r.hardware===hardware[0]&&r.air==='P1 AIO'&&r.build?.startsWith('c382a9a9')));
  await page.click('[data-view="list"]');
  assert(await fits());
  assert((await page.locator('.list tbody').innerText()).includes('936.6 ms'));
  await page.goto(base+'matrix/?hardware=DJI+Goggles+N3&air=P1+AIO&build=0.2.0-beta.1');
  assert((await page.locator('.cross button').innerText()).endsWith('Beta1\n—'));
  await page.click('[type="reset"]');
  await page.waitForFunction(()=>!location.search);
  assert.deepEqual(await ids(),data.map((_,i)=>i));
  await page.goto(base+'matrix/?performance=表现未说明&performance=有明显问题');
  await page.waitForSelector('.cross');
  assert.deepEqual(await ids(),matching(r=>r.flights?.some(f=>['表现未说明','有明显问题'].includes(f.performance))));
  await page.goto(base+'matrix/?performance=暂无实飞');
  await page.waitForSelector('.cross');
  assert.deepEqual(await ids(),matching(r=>!r.flights?.length));
  await page.goto(base+'matrix/?maturity=稳定可用');
  await page.waitForSelector('#clear, .cross');
  assert.deepEqual(await ids(),matching(r=>r.hardware==='DJI Goggles 3'&&r.software==='TinkerGlass'&&r.mod==='Analog FPV'));
  await page.goto(base+'matrix/?build=0.11.0&hardware=DJI+Goggles+3');
  assert((await page.locator('.cross button').innerText()).endsWith('开发中'));
  await page.goto(base+'matrix/?status=已移除');
  assert((await page.locator('.cross').innerText()).includes('已移除'));
  await page.goto(base+'matrix/?q=无对应包');
  assert((await page.locator('.cross').innerText()).includes('无对应包'));
}
chromium.launch({ channel: 'chrome' }).then(browser => check(browser).finally(() => browser.close()));
