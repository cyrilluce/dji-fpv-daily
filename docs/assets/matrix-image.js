// Use the filtered table's text and colors, including cells outside the scroll area.
function matrixPng() {
  const table=$('.cross');
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  const style=getComputedStyle(table);
  const color=name=>style.getPropertyValue('--'+name);
  const font=(size,weight=400)=>weight+' '+size+'px '+style.fontFamily;
  const heading=font(14,600), normal=font(13);
  const measure=(s,f=normal)=>{ctx.font=f;return Math.ceil(ctx.measureText(s).width)};
  const widths=Array(table.rows[0].cells.length).fill(120);
  const pad=22, top=105, footer=54, step=20;
  function block(el,col) {
    const title=$('strong',el);
    const name=title?title.firstChild.textContent:el.textContent;
    const tag=title?$('span',title).textContent.replace(' ›',''):'';
    const lines=all(':scope > span',el);
    const width=Math.max(measure(name,heading)+(tag?measure(tag)+18:0),...lines.map(line=>measure(line.textContent)));
    widths[col]=Math.max(widths[col],width+26);
    return {el,name,tag,lines,height:18+step*(1+lines.length)};
  }
  const rows=Array.from(table.rows,row=>{
    const cells=Array.from(row.cells,(cell,col)=>{
      const cards=all('button',cell);
      const parts=(cards.length?cards:[cell]).map(el=>block(el,col));
      return {parts,height:parts.reduce((sum,b)=>sum+b.height,0)};
    });
    return {cells,height:Math.max(...cells.map(c=>c.height))};
  });
  const legend=all('.legend span').filter(el=>el.dataset.status
    ? $('[data-status="'+el.dataset.status+'"]',table) : all('td',table).some(td=>!td.childElementCount));
  const total=(location.search?'已筛选 · ':'')+$('#total').textContent;
  const note='底色取当前范围内的最佳验证结果，可能来自旧版。';
  const url=new URL($('link[rel=canonical]').href);
  const source=url.host+url.pathname;
  const legendWidth=legend.reduce((sum,el)=>sum+measure(el.textContent)+26,0);
  const minWidth=Math.max(measure(note)+measure(source)+48,legendWidth+measure(total)+28);
  const contentWidth=widths.reduce((a,b)=>a+b);
  const width=Math.max(contentWidth,minWidth);
  widths[widths.length-1]+=width-contentWidth;
  const height=rows.reduce((sum,r)=>sum+r.height,0);
  const w=width+2*pad, h=top+height+footer;
  // Leave room for full-size matrices on devices with a limited canvas budget.
  const scale=Math.min(2,4096/Math.max(w,h),Math.sqrt(14000000/(w*h)));
  canvas.width=Math.ceil(w*scale);
  canvas.height=Math.ceil(h*scale);
  ctx.scale(scale,scale);
  ctx.textBaseline='middle';
  function rect(x,y,width,height,bg) {
    ctx.fillStyle=bg;
    ctx.fillRect(x,y,width,height);
  }
  function text(s,x,y,fill,f=normal,align='left') {
    ctx.font=f;
    ctx.fillStyle=fill;
    ctx.textAlign=align;
    ctx.fillText(s,x,y);
  }
  rect(0,0,w+1,h+1,color('surface'));
  rect(pad,21,5,24,color('accent'));
  text('FPV 日报 · 兼容矩阵',pad+16,34,color('ink'),font(23,700));
  text($('#checked').textContent,w-pad,34,color('sub'),heading,'right');
  text(total,w-pad,76,color('sub'),normal,'right');
  let x=pad, y=top;
  for(const entry of legend) {
    const css=getComputedStyle(entry), width=measure(entry.textContent)+19;
    rect(x,62,width,28,css.backgroundColor);
    text(entry.textContent,x+width/2,76,css.color,normal,'center');
    x+=width+7;
  }
  rect(pad-1,top-1,width+1,height+1,color('line'));
  for(const row of rows) {
    x=pad;
    row.cells.forEach(({parts,height},col)=>{
      let start=y;
      const width=widths[col];
      for(const {el,name,tag,lines,height:content} of parts) {
        const css=getComputedStyle(el), size=content+(row.height-height)/parts.length;
        const center=el.tagName==='TD'||el.scope==='col';
        rect(x,start,width-1,size-1,el.tagName==='TD'?color('surface'):css.backgroundColor);
        let baseline=start+(size-lines.length*step)/2;
        text(name,x+(center?width/2:13),baseline,css.color,heading,center?'center':'left');
        if(tag)text(tag,x+width-13,baseline,css.color,normal,'right');
        for(const line of lines) {
          baseline+=step;
          const detail=getComputedStyle(line);
          if(line.dataset.status)rect(x+7,baseline-step/2,width-15,step,detail.backgroundColor);
          text(line.textContent,x+13,baseline,detail.color);
        }
        start+=size;
      }
      x+=width;
    });
    y+=row.height;
  }
  text(note,pad,y+footer/2,color('sub'));
  text(source,w-pad,y+footer/2,color('accent'),normal,'right');
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    canvas.width=0;
    if(blob)resolve(blob);
    else reject(Error('PNG'));
  },'image/png'));
}

const button=$('#copy-matrix');
button.onclick=async()=>{
  button.disabled=true;
  const png=Promise.resolve().then(matrixPng);
  try {
    // Start the write in the click event, even while the PNG is encoding.
    await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);
    notice('矩阵图已复制，可直接粘贴');
  } catch {
    try {
      const link=document.createElement('a');
      link.href=URL.createObjectURL(await png);
      link.download='FPV-兼容矩阵-'+$('#checked').textContent.slice(-10)+'.png';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      notice('无法写入剪贴板，已改为下载 PNG');
    } catch {
      notice('图片生成失败，请缩小筛选范围后重试');
    }
  } finally {
    button.disabled=false;
  }
};
