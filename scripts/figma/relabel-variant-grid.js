// Buttons-style labelled variant grid inside the Buttons-page dashed component frame (Wright kit, v2, 28 Nov).
// Paste into a use_figma call after setting the page. relabel(setId, colProp, rowProps[], groupProp|null) for sets;
// frameSingle(componentId) for a standalone component in its own '<Name> · grid' frame.
const TS={}; for(const s of await figma.getLocalTextStylesAsync()) TS[s.name.replace(/ \(.*$/,'')]=s;
await figma.loadFontAsync(TS['3. Label/Medium'].fontName); await figma.loadFontAsync(TS['7. Mono Label/X Small'].fontName);
const VV={}; const gv=async id=>(VV[id]||(VV[id]=await figma.variables.getVariableByIdAsync('VariableID:'+id)));
const solid=async cid=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',await gv(cid));
// Buttons-page container: background-primary, 1px dashed Figma component purple #9747FF (10/5) inside, a raw value on purpose, radius-xl
async function dashed(n){n.fills=[await solid('33:2')]; n.strokes=[{type:'SOLID',color:{r:151/255,g:71/255,b:1}}]; n.strokeWeight=1; n.strokeAlign='INSIDE'; n.dashPattern=[10,5]; for(const k of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) n.setBoundVariable(k,await gv('33:93'));}
async function lbl(grid,t,st,c,x,y,w){const n=figma.createText(); await n.setTextStyleIdAsync(TS[st].id); n.characters=t; n.fills=[await solid(c)]; n.name='Label · '+t; grid.appendChild(n); if(w){n.textAutoResize='HEIGHT'; n.resize(w,n.height); n.textAlignHorizontal='RIGHT';} n.x=x; n.y=y; return n;}
// relabel v2: Buttons-style labelled grid inside a dashed component-set frame
async function relabel(setId,colProp,rowProps,groupProp,maxW=1440){
 const set=await figma.getNodeByIdAsync(setId); const grid=set.parent;
 const vs=set.children.map(v=>({v,p:v.variantProperties}));
 const uniq=a=>[...new Set(a)];
 const cols=uniq(vs.map(x=>x.p[colProp]));
 const groups=groupProp?uniq(vs.map(x=>x.p[groupProp])):[null];
 const rowKey=x=>rowProps.map(r=>x.p[r]).join(' · ');
 const PAD=32, LW=136, LX=rowProps.length?LW+24:0, ROWGAP=40;
 const vw=Math.max(...vs.map(x=>x.v.width));
 let gap=[64,48,40,32,24].find(g=>LX+PAD*2+cols.length*vw+(cols.length-1)*g<=maxW); const overflow=gap===undefined; if(overflow) gap=24;
 const colW=vw+gap;
 for(const c of [...grid.children]) if(c.type==='TEXT'&&c.name.startsWith('Label · ')) c.remove();
 if(grid.layoutMode!=='NONE') grid.layoutMode='NONE';
 set.layoutMode='NONE'; set.x=LX; set.y=0;
 let y=PAD; const L=[];
 for(const g of groups){
  L.push([g?`${groupProp}: ${g}`:colProp,'3. Label/Medium','33:12',LX+PAD,y]); y+=36;
  cols.forEach((c,i)=>L.push([c,'7. Mono Label/X Small','33:13',LX+PAD+i*colW,y]));
  if(rowProps.length) L.push([rowProps.join(' · '),'7. Mono Label/X Small','33:12',0,y,LW]);
  y+=32;
  const inG=vs.filter(x=>!groupProp||x.p[groupProp]===g);
  for(const r of uniq(inG.map(rowKey))){const inRow=inG.filter(x=>rowKey(x)===r); const h=Math.max(...inRow.map(x=>x.v.height));
   for(const x of inRow){x.v.x=PAD+cols.indexOf(x.p[colProp])*colW; x.v.y=y;}
   if(rowProps.length) L.push([r,'7. Mono Label/X Small','33:13',0,y+Math.max(0,Math.min(Math.round(h/2)-8,8)),LW]);
   y+=h+ROWGAP;}
  y+=24;
 }
 y=y-ROWGAP-24+PAD;
 set.resize(PAD*2+cols.length*colW-gap, y);
 await dashed(set);
 grid.fills=[]; grid.strokes=[]; grid.resize(LX+set.width, set.height);
 for(const l of L) await lbl(grid,...l);
 return {set:setId,size:[Math.round(set.width),Math.round(set.height)],grid:Math.round(grid.width),gap,overflow};
}
// standalone component: dashed border on its grid frame instead (a stroke on the component would ship in every instance)
async function frameSingle(compId){const c=await figma.getNodeByIdAsync(compId); const g=c.parent; if(g.children.length!==1||!g.name.endsWith(" · grid")) return {comp:compId,skipped:g.name+":"+g.children.length}; if(g.layoutMode==='NONE'){g.layoutMode='HORIZONTAL';} g.primaryAxisSizingMode='AUTO'; g.counterAxisSizingMode='AUTO'; for(const k of ['paddingLeft','paddingRight','paddingTop','paddingBottom']) g.setBoundVariable(k,await gv('33:81')); await dashed(g); return {comp:compId,grid:g.id,size:[Math.round(g.width),Math.round(g.height)]};}
