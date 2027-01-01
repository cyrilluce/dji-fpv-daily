// Layout is image-specific. Labels, status, ordering and maturity come from matrix.js.
export function matrixPng(grid,{color,palette,fontFamily},source) {
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  const font=(size,weight=400)=>weight+' '+size+'px '+fontFamily;
  const heading=font(14,600), normal=font(13);
  const measure=(s,f=normal)=>{ctx.font=f;return Math.ceil(ctx.measureText(s).width)};
  const widths=grid.columns.map(()=>120);
  const pad=22, top=105, footer=54, rowHeight=59;
  const header={ink:color('sub'),bg:color('muted')};
  const empty={name:'—',ink:color('faint'),bg:color('surface')};

  const rows=[grid.columns.map(name=>({name,...header})),
    ...grid.rows.map(({hardware,cells})=>[{name:hardware,...header},...cells])];
  for(const row of rows)row.forEach((cell,col)=>{
    if(cell)widths[col]=Math.max(widths[col],measure(cell.name,heading)+22,measure(cell.label||"",heading)+22);
  });
  const legend=grid.legend.map(({name,status})=>({name,ink:color('sub'),bg:'transparent',...palette[status]}));
  const total=(grid.filtered?'已筛选 · ':'')+grid.total;
  const note='筛选范围内的历史最高阶段，具体版本请查实测记录。';
  const legendWidth=legend.reduce((sum,el)=>sum+measure(el.name)+26,0);
  const minWidth=Math.max(measure(note)+measure(source)+48,legendWidth+measure(total)+28);
  const contentWidth=widths.reduce((a,b)=>a+b);
  const width=Math.max(contentWidth,minWidth);
  widths[widths.length-1]+=width-contentWidth;
  const height=rows.length*rowHeight;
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
  text('兼容矩阵 · 历史最高阶段',pad+16,34,color('ink'),font(23,700));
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
    row.forEach((cell,col)=>{
      const width=widths[col];
      const {name,label,ink,bg}=cell?.status?{...cell,...palette[cell.status]}:cell||empty;
      rect(x,y,width-1,rowHeight-1,bg||color('muted'));
      const center=x+width/2, mid=y+rowHeight/2;
      if(label)text(name,center,mid-10,ink||color('sub'),normal,'center');
      text(label||name,center,mid+(label?10:0),ink||color('sub'),heading,'center');
      x+=width;
    });
    y+=rowHeight;
  }
  text(note,pad,y+footer/2,color('sub'));
  text(source,w-pad,y+footer/2,color('accent'),normal,'right');
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    canvas.width=0;
    if(blob)resolve(blob);
    else reject(Error('PNG'));
  },'image/png'));
}
