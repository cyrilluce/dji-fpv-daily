// Layout is image-specific. Labels, status, ordering and warnings come from matrix.js.
export function matrixPng(grid,{color,palette,fontFamily},source) {
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  const font=(size,weight=400)=>weight+' '+size+'px '+fontFamily;
  const heading=font(14,600), normal=font(13);
  const measure=(s,f=normal)=>{ctx.font=f;return Math.ceil(ctx.measureText(s).width)};
  const widths=grid.columns.map(()=>120);
  const pad=22, top=105, footer=54, step=20;
  const header={ink:color('sub'),bg:color('muted')};
  const empty={name:'—',ink:color('faint'),bg:color('surface'),center:true};

  function block({name,tag,lines=[],status,ink,bg,center},col) {
    const width=Math.max(measure(name,heading)+(tag?measure(tag)+18:0),...lines.map(line=>measure(line.text)));
    widths[col]=Math.max(widths[col],width+26);
    return {name,tag,lines,center,ink,bg,...palette[status],height:18+step*(1+lines.length)};
  }
  function layout(cells) {
    const measured=cells.map((cards,col)=>{
      const parts=(cards.length?cards:[empty]).map(card=>block(card,col));
      return {parts,height:parts.reduce((sum,b)=>sum+b.height,0)};
    });
    return {cells:measured,height:Math.max(...measured.map(c=>c.height))};
  }
  const rows=[layout(grid.columns.map(name=>[{name,...header,center:true}]))];
  for(const {hardware,cells} of grid.rows)rows.push(layout([[{name:hardware,...header}],...cells]));
  const legend=grid.legend.map(({name,status})=>({name,ink:color('sub'),bg:'transparent',...palette[status]}));
  const total=(grid.filtered?'已筛选 · ':'')+grid.total;
  const note='底色取当前范围内的最佳验证结果，可能来自旧版。';
  const legendWidth=legend.reduce((sum,el)=>sum+measure(el.name)+26,0);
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
  text(grid.checkedText,w-pad,34,color('sub'),heading,'right');
  text(total,w-pad,76,color('sub'),normal,'right');
  let x=pad, y=top;
  for(const entry of legend) {
    const width=measure(entry.name)+19;
    rect(x,62,width,28,entry.bg);
    text(entry.name,x+width/2,76,entry.ink,normal,'center');
    x+=width+7;
  }
  rect(pad-1,top-1,width+1,height+1,color('line'));
  for(const row of rows) {
    x=pad;
    row.cells.forEach(({parts,height},col)=>{
      let start=y;
      const width=widths[col];
      for(const {name,tag,lines,center,ink,bg,height:content} of parts) {
        const size=content+(row.height-height)/parts.length;
        rect(x,start,width-1,size-1,bg);
        let baseline=start+(size-lines.length*step)/2;
        text(name,x+(center?width/2:13),baseline,ink,heading,center?'center':'left');
        if(tag)text(tag,x+width-13,baseline,ink,normal,'right');
        for(const line of lines) {
          baseline+=step;
          const warning=palette[line.warning];
          if(warning)rect(x+7,baseline-step/2,width-15,step,warning.bg);
          text(line.text,x+13,baseline,warning?.ink||ink);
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
