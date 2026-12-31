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
  const colors = () => page.locator('.cross button[data-status]').evaluateAll(cells => cells.map(c => getComputedStyle(c).backgroundColor));
  const light = await colors();
  assert.equal(light.length, expected.length);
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
  const key = r => JSON.stringify([r.hardware,r.software,r.mod,r.air,r.feature,r.reception]);
  const options = await page.locator('.cross button').evaluateAll(buttons => buttons.map(b =>
    [(b.dataset.ids || b.dataset.id).split(',').map(Number), b.closest('tr').sectionRowIndex,
     b.closest('td').cellIndex, b.innerText, b.dataset.status, b.querySelector('strong span')?.textContent || '']));
  assert.equal(options.length, new Set(data.map(key)).size);
  for (const [records, row, col, text, status, tag] of options) {
    const r = data[records[0]];
    const mixed = data.some(v => v.hardware===r.hardware && v.air===r.air && v.feature!==r.feature);
    assert.equal(tag.includes('图传'), mixed && r.feature==='图传');
    assert.equal(tag.includes('遥控'), r.feature==='遥控');
    const states = records.map(i => data[i].status);
    assert(states.includes(status));
    if (states.includes('实飞记录')) assert.equal(status, '实飞记录');
    else if (states.includes('实机验证') && !states.includes('官方支持')) assert.equal(status, '实机验证');
    assert(records.every(i => key(data[i]) === key(r)));
    assert.deepEqual([rows[row], cols[col]], [r.hardware, r.air]);
    const detail = r.stability === '多方试飞' ? '多方实飞' : r.stability;
    assert(text.includes(r.status) || (detail && text.includes(detail)));
    for (const value of [r.software,r.firmware,r.mod,r.build]) {
      if (value && value !== '未注明') assert(text.includes(value), value + ' missing in ' + text);
    }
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
      for (const value of [r.note,r.status,r.build,r.softwareVersion,r.latency?.result,r.latency?.test]) {
        if (value) assert(text.includes(value),value);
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
  assert.equal(await page.locator('.cross strong span').filter({hasText:'图传'}).count(),0);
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
  const stockText = await cell.innerText();
  assert.equal(await cell.getAttribute('data-status'), '实飞记录');
  assert(stockText.includes('DJI 固件 ' + data[release].firmware));
  assert(!stockText.includes('Visor Core ' + data[release].firmware));
  await cell.click();
  const compared = page.locator('[data-version="'+visor+'"]');
  await compared.locator('summary').click();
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
  assert.equal(await cell.getAttribute('data-status'), '实飞记录');
  assert((await cell.innerText()).includes('多方实飞'));
  const latest = data.find(r => r.hardware === 'DJI Goggles 3' && r.mod === 'Analog FPV' && r.highlight === '最新发布');
  assert((await cell.innerText()).includes('最新发布 ' + latest.build));
  await page.click('[data-field="status"] summary');
  await page.check('input[value="实机验证"]');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.cross button').first().getAttribute('data-status'), '实机验证');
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
  assert(!(await page.locator('#matrix').innerText()).includes('台架'));
  await page.goto(base + 'matrix/?stability=实飞稳定');
  await page.waitForSelector('#clear, .cross');
  assert.deepEqual(await ids(), data.flatMap((r,i) => r.stability === '实飞稳定' ? [i] : []));
  await page.goto(base);
  await page.waitForSelector('#stats:not(:empty)');
  const quick = name => page.locator('#quick select[name="'+name+'"] option').allTextContents();
  assert.deepEqual((await quick('hardware')).slice(1), rows);
  assert.deepEqual((await quick('air')).slice(1), cols.slice(1));

  // Separating functions and reception methods must survive version grouping.
  const video = {...latest, status:'实机验证', stability:undefined};
  await page.route('**/compatibility.json', route => route.fulfill({json: [
    {...video, feature:'遥控', reception:null, status:'待验证'},
    video, {...video, build:'older', highlight:undefined},
    {...video, reception:'独立接收器', status:'项目支持'}
  ]}));
  await page.goto(base+'matrix/');
  await page.waitForSelector('.cross');
  assert.deepEqual(await page.locator('.cross button').evaluateAll(cards=>cards.map(c=>c.dataset.status)),
    ['实机验证','项目支持','待验证']);
  assert.deepEqual(await page.locator('.cross strong span').allTextContents(),
    ['图传 · 眼镜直收 · 2 条 ›','图传 · 独立接收器','遥控']);
  await page.unroute('**/compatibility.json');

  // Only the matching fix retires an alert. Keep the old incident searchable.
  const repair = {...latest, build: '0.7.1', firmware: 'paired', highlight: '修复版', status: '实机验证', stability: '修复待复测'};
  const incident = {...repair, build: '0.7.0', highlight: undefined, status: '实测异常', stability: undefined,
    source: 'https://example.org/issue', fixSource: repair.source};
  const other = {...incident, build: '0.7.2', firmware: 'other', source: 'https://example.org/other', fixSource: undefined};
  await page.route('**/compatibility.json', route => route.fulfill({json: [incident,repair,other]}));
  await page.goto(base + 'matrix/');
  assert.equal(await cell.getAttribute('data-status'), '实机验证');
  assert.equal(await cell.locator('[data-status="实测异常"]').innerText(), '0.7.2 · 实测异常');
  await page.fill('input[name="q"]','0.7.0');
  assert.equal(await page.locator('.cross button').first().getAttribute('data-status'), '实测异常');
  await page.fill('input[name="q"]','paired');
  assert(!(await cell.innerText()).includes('实测异常'));
  assert((await cell.innerText()).includes('修复待复测'));
  assert.match(await cell.getAttribute('title'), /0\.7\.0.*实测异常/);
  await page.unroute('**/compatibility.json');

  // A new failure must remain visible even when an older build was stable.
  await page.route('**/compatibility.json', route => route.fulfill({json: [
    {...latest, build: 'older', highlight: undefined, status: '实飞记录', stability: '实飞稳定'},
    {...latest, build: 'newer-rc', highlight: undefined, status: '实机验证', stability: undefined},
    {...latest, build: 'newer', status: '实测异常', stability: undefined}
  ]}));
  await page.goto(base + 'matrix/');
  assert.equal(await cell.getAttribute('data-status'), '实飞记录');
  assert((await cell.innerText()).includes('实飞稳定 · older'));
  assert.equal(await cell.locator('[data-status="实测异常"]').innerText(), '最新发布 newer · 实测异常');
  await page.fill('input[name="q"]', 'newer');
  assert.equal(await cell.getAttribute('data-status'), '实机验证');
  assert(!(await cell.innerText()).includes('实飞稳定'));
}
chromium.launch({ channel: 'chrome' }).then(browser => check(browser).finally(() => browser.close()));
