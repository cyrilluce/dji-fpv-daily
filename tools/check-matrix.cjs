const assert = require('node:assert/strict');
const { chromium } = require('playwright');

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
  const ids = () => page.locator('[data-id]').evaluateAll(nodes => nodes.map(n => +n.dataset.id).sort((a,b) => a-b));
  assert.deepEqual(await ids(), expected);
  assert.equal(new URL(page.url()).searchParams.has('view'), false);
  await page.reload();
  await page.waitForSelector('.cross');
  assert.deepEqual(await ids(), expected);
  const colors = () => page.locator('.cross [data-status]').evaluateAll(cells => cells.map(c => getComputedStyle(c).backgroundColor));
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
  const options = await page.locator('.cross button').evaluateAll(buttons => buttons.map(b =>
    [+b.dataset.id, b.closest('tr').sectionRowIndex, b.closest('td').cellIndex, b.innerText]));
  for (const [id, row, col, text] of options) {
    const r = data[id];
    assert.deepEqual([rows[row], cols[col]], [r.hardware, r.air]);
    for (const value of [r.kind, r.status, r.software, r.softwareVersion, r.firmware, r.mod, r.build, r.airFirmware,
                         r.stability, r.latency?.type, r.latency?.result]) {
      if (value && value !== '未注明') assert(text.includes(value), value + ' missing in ' + text);
    }
  }
  await page.click('[data-view="list"]');
  assert.equal(new URL(page.url()).searchParams.get('view'), 'list');
  await page.reload();
  await page.waitForSelector('.list');
  const listed = await page.locator('.list [data-id]').evaluateAll(trs => trs.map(tr => +tr.dataset.id));
  const isStock = i => stock.includes(data[i].air);
  assert.deepEqual(listed, [...listed].sort((a,b) => isStock(a)-isStock(b) ||
    rows.indexOf(data[a].hardware)-rows.indexOf(data[b].hardware) ||
    cols.indexOf(data[a].air)-cols.indexOf(data[b].air)));
  await page.goto(base + 'matrix/?software=Visor&view=grid');
  await page.waitForSelector('.cross');
  const visor = data.findIndex(r => r.software === 'Visor' && r.softwareVersion && r.build);
  const release = data.findIndex(r => r.software === 'Visor' && r.versionSource);
  assert(visor >= 0 && release >= 0);
  const cell = i => page.locator('.cross button[data-id="'+i+'"]');
  const stockText = await cell(release).innerText();
  assert(stockText.includes('DJI 固件 ' + data[release].firmware));
  assert(!stockText.includes('Visor Core ' + data[release].firmware));
  await cell(visor).click();
  const record = await page.locator('#record').innerText();
  assert(record.includes('Visor Core ' + data[visor].softwareVersion));
  assert(record.includes('Analog VRX · ' + data[visor].build));
  await page.keyboard.press('Escape');
  await page.fill('input[name="q"]', data[visor].softwareVersion);
  assert((await ids()).includes(visor));
  const times = ['端到端','机内计时'];
  await page.goto(base + 'matrix/?view=list&timing=端到端&timing=机内计时');
  await page.waitForSelector('.list');
  assert.deepEqual(await ids(), data.flatMap((r,i) => times.includes(r.latency?.type) ? [i] : []));
  await page.click('[data-field="stability"] summary');
  await page.check('input[value="连续台架"]');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.waitForSelector('.list');
  const runs = data.flatMap((r,i) => r.stability === '连续台架' && times.includes(r.latency?.type) ? [i] : []);
  assert(runs.length);
  assert.deepEqual(await ids(), runs);
  await page.locator('.detail').first().click();
  const sample = data[+(await page.locator('.list [data-id]').first().getAttribute('data-id'))];
  assert((await page.locator('#record').textContent()).includes(sample.latency.test));
  await page.keyboard.press('Escape');
  await page.goto(base + 'matrix/?stability=实飞稳定');
  await page.waitForSelector('#clear, .cross');
  assert.deepEqual(await ids(), data.flatMap((r,i) => r.stability === '实飞稳定' ? [i] : []));
  await page.goto(base);
  await page.waitForSelector('#stats:not(:empty)');
  const quick = name => page.locator('#quick select[name="'+name+'"] option').allTextContents();
  assert.deepEqual((await quick('hardware')).slice(1), rows);
  assert.deepEqual((await quick('air')).slice(1), cols.slice(1));
}
chromium.launch({ channel: 'chrome' }).then(browser => check(browser).finally(() => browser.close()));
