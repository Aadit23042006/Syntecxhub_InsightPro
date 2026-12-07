// InsightPro — Syntecxhub Project 1: Dashboard UI
// Generates exactly three primary responsive dashboards (desktop, tablet, mobile).
// Dynamic sample-data views are integrated into these three primary dashboard frames.
// Supporting prototype states are separate interaction states, not additional dashboards.

const C = {
  ink: {r:0.10,g:0.14,b:0.22}, muted:{r:0.43,g:0.48,b:0.56},
  faint:{r:0.91,g:0.93,b:0.95}, bg:{r:0.96,g:0.97,b:0.98},
  white:{r:1,g:1,b:1}, blue:{r:0.20,g:0.39,b:0.91},
  blueSoft:{r:0.91,g:0.94,b:1}, green:{r:0.10,g:0.62,b:0.42},
  greenSoft:{r:0.89,g:0.97,b:0.93}, orange:{r:0.95,g:0.56,b:0.24},
  purple:{r:0.52,g:0.37,b:0.86}, red:{r:0.86,g:0.28,b:0.31}
};
const DATA_MODEL = Object.freeze({
  period: "Last 30 days",
  region: "North America",
  country: "United States",
  channel: "All channels",
  status: "Completed + Pending",
  segment: "All customers",
  kpis: [
    {label:"Net revenue", short:"$52.8k", value:"$52,840", prev:"$45,395", delta:"↑ 16.4%"},
    {label:"Orders", short:"3,102", value:"3,102", prev:"2,815", delta:"↑ 10.2%"},
    {label:"New customers", short:"1,386", value:"1,386", prev:"1,174", delta:"↑ 18.1%"},
    {label:"Conversion", short:"5.14%", value:"5.14%", prev:"5.00%", delta:"↑ 2.8%"}
  ],
  channels: [{name:"Direct", pct:48}, {name:"Social", pct:32}, {name:"Referral", pct:20}],
  transactions: [
    {customer:"Olivia Rhye", date:"Today, 10:42 AM", amount:"$240.00", status:"Completed"},
    {customer:"Phoenix Baker", date:"Today, 09:18 AM", amount:"$125.50", status:"Pending"},
    {customer:"Lana Steiner", date:"Yesterday", amount:"$389.00", status:"Completed"},
    {customer:"Demi Wilkinson", date:"Yesterday", amount:"$84.00", status:"Refunded"}
  ],
  daily: [.38,.48,.44,.61,.55,.68,.63,.79,.72,.88,.80,.96],
  weekly: [.44,.52,.49,.61,.58,.72,.69,.84,.79,.91,.87,.98]
});
const KP = DATA_MODEL.kpis;
const NAV = ['Overview','Analytics','Customers','Products','Transactions','Reports','Settings'];
const NAV_ICON = ['⌂','▦','◉','◇','⇄','▤','⚙'];
function kpiShort(){ return KP.map((k,i)=>[['Revenue','Orders','Customers','Conversion'][i], i===0?k.short:k.value, k.delta, [C.blue,C.green,C.purple,C.orange][i]]); }
const FONT = {family:"Inter", style:"Regular"};
const BOLD = {family:"Inter", style:"Semi Bold"};
const MED = {family:"Inter", style:"Medium"};

function rgb(c){ return {r:c.r,g:c.g,b:c.b}; }
function rect(parent,x,y,w,h,fill,radius=10,stroke=null){
  const n=figma.createRectangle(); n.x=x;n.y=y;n.resize(w,h);
  n.fills=[{type:"SOLID",color:rgb(fill)}]; n.cornerRadius=radius;
  if(stroke){n.strokes=[{type:"SOLID",color:rgb(stroke)}];n.strokeWeight=1;}
  parent.appendChild(n); return n;
}
function txt(parent,str,x,y,size=12,color=C.ink,font=FONT,w=500,h=24){
  const n=figma.createText(); n.fontName=font;n.characters=str;n.fontSize=size;
  n.fills=[{type:"SOLID",color:rgb(color)}];n.x=x;n.y=y;n.resize(w,h);
  n.textAutoResize="HEIGHT";parent.appendChild(n);return n;
}
function line(parent,x1,y1,x2,y2,color=C.faint,weight=1){
  const n=figma.createLine();n.x=x1;n.y=y1;n.resize(x2-x1,y2-y1);
  n.strokes=[{type:"SOLID",color:rgb(color)}];n.strokeWeight=weight;parent.appendChild(n);return n;
}
function circle(parent,x,y,d,fill){
  const n=figma.createEllipse();n.x=x;n.y=y;n.resize(d,d);
  n.fills=[{type:"SOLID",color:rgb(fill)}];parent.appendChild(n);return n;
}
function card(parent,x,y,w,h){
  const n=rect(parent,x,y,w,h,C.white,14,C.faint);
  n.effects=[{type:"DROP_SHADOW",color:{r:0,g:0,b:0,a:0.04},offset:{x:0,y:3},radius:12,spread:0,visible:true,blendMode:"NORMAL"}];
  return n;
}
function label(parent,s,x,y){txt(parent,s.toUpperCase(),x,y,9,C.muted,MED,180,15);}
function button(parent,s,x,y,w,active=false){
  rect(parent,x,y,w,32,active?C.blueSoft:C.white,8,active?C.blue:null);
  txt(parent,s,x+10,y+9,10,active?C.blue:C.muted,MED,w-18,18);
}
function sidebar(parent,x,y,w,h,compact=false,active=0){
  rect(parent,x,y,w,h,C.white,0);
  txt(parent,"insightpro",x+22,y+24,18,C.ink,BOLD,w-40,28);
  NAV.forEach((s,i)=>{
    const yy=y+84+i*44;
    if(i===active) rect(parent,x+12,yy,w-24,38,C.blueSoft,8);
    txt(parent,NAV_ICON[i],x+24,yy+9,13,i===active?C.blue:C.muted,MED,20,20);
    if(!compact) txt(parent,s,x+48,yy+11,11,i===active?C.blue:C.muted,i===active?BOLD:FONT,w-60,20);
  });
  line(parent,x+18,y+h-70,x+w-18,y+h-70);
  circle(parent,x+22,y+h-48,28,C.blueSoft);
  txt(parent,"AD",x+28,y+h-40,9,C.blue,BOLD,20,16);
  if(!compact){txt(parent,"Aadit",x+60,y+h-48,10,C.ink,MED,w-70,16);txt(parent,"Admin",x+60,y+h-31,9,C.muted,FONT,w-70,14);}
}
function chart(parent,x,y,w,h,title,subtitle){
  card(parent,x,y,w,h);txt(parent,title,x+18,y+16,13,C.ink,BOLD,w-36,20);
  txt(parent,subtitle,x+18,y+38,9,C.muted,FONT,w-36,16);
  const gx=x+22, gy=y+72, gw=w-44, gh=h-105;
  for(let i=0;i<4;i++) line(parent,gx,gy+i*gh/3,gx+gw,gy+i*gh/3,C.faint,1);
  const vals=[.38,.52,.45,.68,.57,.74,.63,.88,.77,.94,.81,.98];
  const bw=Math.max(8,gw/20), gap=(gw-bw*vals.length)/(vals.length-1);
  vals.forEach((v,i)=>rect(parent,gx+i*(bw+gap),gy+gh*(1-v),bw,gh*v,i===9?C.blue:C.blueSoft,4));
  ["Jan","Feb","Mar","Apr","May","Jun"].forEach((m,i)=>txt(parent,m,gx+i*gw/5-8,gy+gh+8,8,C.muted,FONT,32,14));
}
function donut(parent,x,y){
  // Editable segmented-style ring made from colored circular strokes.
  const d=100, ring=figma.createEllipse();ring.x=x;ring.y=y;ring.resize(d,d);
  ring.fills=[];ring.strokes=[{type:"SOLID",color:C.blue}];ring.strokeWeight=13;parent.appendChild(ring);
  const inner=figma.createEllipse();inner.x=x+17;inner.y=y+17;inner.resize(66,66);
  inner.fills=[{type:"SOLID",color:C.white}];parent.appendChild(inner);
  txt(parent,"100%",x+25,y+38,16,C.ink,BOLD,56,22);
}
function kpi(parent,x,y,w,title,value,change,accent){
  card(parent,x,y,w,108);label(parent,title,x+16,y+15);
  txt(parent,value,x+16,y+38,22,C.ink,BOLD,w-32,30);
  rect(parent,x+16,y+78,48,18,C.greenSoft,6);
  txt(parent,change,x+22,y+81,8,C.green,BOLD,40,13);
  circle(parent,x+w-38,y+18,22,accent);
}
function buildDesktop(){
  const f=figma.createFrame();f.name="01 • Desktop Dashboard (1440)";f.resize(1440,1000);
  f.fills=[{type:"SOLID",color:C.bg}];figma.currentPage.appendChild(f);
  sidebar(f,0,0,220,1000);
  const x=250, contentW=1160;
  txt(f,"Good morning, Aadit 👋",x,34,23,C.ink,BOLD,600,32);
  txt(f,"Here's what's happening with your business today.",x,68,11,C.muted,FONT,600,20);
  button(f,"Last 30 days  ▾",x+820,34,125);
  button(f,"Export report",x+955,34,120,true);
  txt(f,"OVERVIEW",x,118,9,C.muted,BOLD,100,16);
  const gap=16, kw=(contentW-3*gap)/4;
  [["Total revenue","$48,294","+12.8%",C.blue],["Total orders","2,846","+8.2%",C.green],["New customers","1,249","+14.4%",C.purple],["Conversion rate","4.82%","+2.1%",C.orange]]
    .forEach((a,i)=>kpi(f,x+i*(kw+gap),142,kw,...a));
  chart(f,x,270,735,330,"Revenue overview","Revenue performance · Jan – Jun 2026");
  card(f,x+751,270,409,330);txt(f,"Sales by channel",x+771,286,13,C.ink,BOLD,250,20);
  txt(f,"Share of total revenue",x+771,308,9,C.muted,FONT,250,16);
  donut(f,x+790,360);
  [["Online store","52%",C.blue],["Marketplace","28%",C.purple],["In-store","20%",C.orange]].forEach((a,i)=>{
    circle(f,x+930,365+i*42,9,a[2]);txt(f,a[0],x+948,362+i*42,10,C.muted,FONT,120,18);
    txt(f,a[1],x+1080,362+i*42,10,C.ink,BOLD,45,18);
  });
  card(f,x,618,735,330);txt(f,"Recent transactions",x+18,634,13,C.ink,BOLD,250,20);
  txt(f,"View all →",x+650,636,10,C.blue,MED,70,18);
  const headers=["CUSTOMER","DATE","AMOUNT","STATUS"];
  const cols=[x+18,x+260,x+410,x+540];
  headers.forEach((s,i)=>label(f,s,cols[i],674));
  const rows=[["Olivia Rhye","Today, 10:42 AM","$240.00","Completed"],["Phoenix Baker","Today, 09:18 AM","$125.50","Pending"],["Lana Steiner","Yesterday","$389.00","Completed"],["Demi Wilkinson","Yesterday","$84.00","Refunded"]];
  rows.forEach((r,i)=>{
    const yy=706+i*51;line(f,x+18,yy-8,x+715,yy-8);
    txt(f,r[0],cols[0],yy,10,C.ink,MED,180,18);txt(f,r[1],cols[1],yy,9,C.muted,FONT,130,18);
    txt(f,r[2],cols[2],yy,10,C.ink,BOLD,90,18);
    rect(f,cols[3],yy-2,78,22,r[3]==="Completed"?C.greenSoft:r[3]==="Pending"?{r:1,g:.95,b:.87}:{r:1,g:.91,b:.91},7);
    txt(f,r[3],cols[3]+8,yy+3,8,r[3]==="Completed"?C.green:r[3]==="Pending"?C.orange:C.red,MED,65,14);
  });
  card(f,x+751,618,409,330);txt(f,"Top products",x+771,634,13,C.ink,BOLD,220,20);
  [["Wireless headphones","1,284 sold","$38,520"],["Smart watch series 5","946 sold","$28,380"],["Everyday backpack","728 sold","$18,200"],["Ceramic travel mug","612 sold","$9,180"]].forEach((r,i)=>{
    const yy=680+i*58;circle(f,x+772,yy,32,[C.blueSoft,C.greenSoft,{r:.95,g:.92,b:1},{r:1,g:.94,b:.88}][i]);
    txt(f,String(i+1).padStart(2,"0"),x+780,yy+10,9,C.blue,BOLD,20,15);
    txt(f,r[0],x+816,yy+1,10,C.ink,MED,160,16);txt(f,r[1],x+816,yy+20,8,C.muted,FONT,130,14);
    txt(f,r[2],x+1060,yy+8,10,C.ink,BOLD,80,16);
  });
  txt(f,"INSIGHTPRO  •  BUSINESS ANALYTICS",x,970,8,C.muted,MED,400,16);
  return f;
}
function tabletRail(parent,h=1024){
  rect(parent,0,0,72,h,C.white,0);
  circle(parent,22,22,28,C.blueSoft);txt(parent,"i",31,27,15,C.blue,BOLD,12,18);
  NAV_ICON.forEach((icon,i)=>{
    const yy=88+i*58;
    if(i===0) rect(parent,10,yy-8,52,44,C.blueSoft,9);
    txt(parent,icon,27,yy+4,16,i===0?C.blue:C.muted,MED,24,22);
  });
  line(parent,14,h-94,58,h-94);
  circle(parent,22,h-74,28,C.blueSoft);txt(parent,"AD",27,h-66,8,C.blue,BOLD,20,14);
}
function buildCompact(width,name){
  const mobile=width<500, tablet=!mobile;
  const f=figma.createFrame();f.name=name;f.resize(width,mobile?844:1024);
  f.fills=[{type:'SOLID',color:C.bg}];
  f.clipsContent=true;
  if(mobile) f.overflowDirection='VERTICAL';
  figma.currentPage.appendChild(f);

  if(mobile){
    const pad=18, w=width-pad*2;
    rect(f,0,0,width,64,C.white,0);
    txt(f,'insightpro',pad,20,18,C.ink,BOLD,180,26);
    txt(f,'☰',width-44,22,18,C.ink,MED,24,24);
    const top=88;
    txt(f,'Business overview',pad,top,20,C.ink,BOLD,300,28);
    txt(f,'Your performance at a glance',pad,top+30,10,C.muted,FONT,300,18);
    button(f,'Last 30 days  ▾',pad,top+58,118);
    const cards=kpiShort();
    const start=top+108;
    cards.forEach((a,i)=>kpi(f,pad,start+i*120,w,...a));
    const chartY=start+4*120+12;
    chart(f,pad,chartY,w,270,'Revenue overview','Jan – Jun 2026');
    const listY=chartY+286;
    card(f,pad,listY,w,210);txt(f,'Recent transactions',pad+16,listY+16,13,C.ink,BOLD,w-32,20);
    DATA_MODEL.transactions.slice(0,3).map(t=>[t.customer,t.amount]).forEach((r,i)=>{
      const yy=listY+58+i*48;line(f,pad+16,yy-8,pad+w-16,yy-8);
      txt(f,r[0],pad+16,yy,10,C.ink,MED,w*.55,16);txt(f,r[1],pad+w-92,yy,10,C.ink,BOLD,76,16);
    });
    return f;
  }

  // Tablet: icon-only rail + 8-column content. Keep KPI rows and chart in
  // separate vertical bands so the chart cannot overlap the second KPI row.
  const pad=96, w=width-pad-24, top=64;
  tabletRail(f,1024);
  txt(f,'Business overview',pad,top,20,C.ink,BOLD,w,28);
  txt(f,'Your performance at a glance',pad,top+28,10,C.muted,FONT,w,18);
  button(f,'Last 30 days  ▾',pad,top+56,118);
  const cards=kpiShort();
  const gap=14, cardW=(w-gap)/2, start=top+104, rowGap=118;
  cards.forEach((a,i)=>{
    const cx=pad+(i%2)*(cardW+gap), cy=start+Math.floor(i/2)*rowGap;
    kpi(f,cx,cy,cardW,...a);
  });
  const chartY=start+2*rowGap+4;
  chart(f,pad,chartY,w,258,'Revenue overview','Jan – Jun 2026');
  const listY=chartY+274;
  card(f,pad,listY,w,190);txt(f,'Recent transactions',pad+16,listY+16,13,C.ink,BOLD,w-32,20);
  DATA_MODEL.transactions.slice(0,3).map(t=>[t.customer,t.amount]).forEach((r,i)=>{
    const yy=listY+56+i*42;line(f,pad+16,yy-8,pad+w-16,yy-8);
    txt(f,r[0],pad+16,yy,10,C.ink,MED,w*.55,16);txt(f,r[1],pad+w-92,yy,10,C.ink,BOLD,76,16);
  });
  return f;
}

function pill(parent,s,x,y,w,active=false){
  rect(parent,x,y,w,28,active?C.blueSoft:C.bg,14,active?C.blue:null);
  txt(parent,s,x+10,y+7,9,active?C.blue:C.muted,MED,w-18,16);
}
function miniLineChart(parent,x,y,w,h,color=C.blue){
  // Use visible bars as the primary data encoding, plus a clear trend line.
  // This avoids Figma line-node resize issues and keeps the chart legible at prototype scale.
  const vals=[.42,.51,.47,.62,.56,.70,.64,.82,.73,.91,.79,.96];
  for(let i=0;i<4;i++) line(parent,x,y+i*h/3,x+w,y+i*h/3,C.faint,1);
  const gap=8, bw=(w-gap*(vals.length-1))/vals.length;
  const points=[];
  vals.forEach((v,i)=>{
    const bx=x+i*(bw+gap), bh=v*(h-18), by=y+h-bh;
    rect(parent,bx,by,bw,bh,i===9?color:C.blueSoft,4);
    points.push({x:bx+bw/2,y:by});
  });
  // Overlay a contrasting trend path with round markers.
  for(let i=0;i<points.length-1;i++){
    const a=points[i],b=points[i+1],dx=b.x-a.x,dy=b.y-a.y;
    const len=Math.sqrt(dx*dx+dy*dy);
    const seg=rect(parent,(a.x+b.x)/2-len/2,(a.y+b.y)/2-2,len,4,color,2);
    seg.rotation=Math.atan2(dy,dx)*180/Math.PI;
  }
  points.forEach((p,i)=>circle(parent,p.x-3.5,p.y-3.5,7,i===9?C.orange:color));
}

function buildDynamicDashboard(){
  const f=figma.createFrame();f.name='01 • DESKTOP DASHBOARD — DYNAMIC (1440)';f.resize(1440,1000);f.fills=[{type:'SOLID',color:C.bg}];f.clipsContent=true;f.overflowDirection='VERTICAL';figma.currentPage.appendChild(f);
  sidebar(f,0,0,220,1000);const x=250,w=1160;
  txt(f,'Good morning, Aadit 👋',x,30,23,C.ink,BOLD,600,32);
  txt(f,'Your business, in focus. Updated just now.',x,65,10,C.muted,FONT,500,18);
  pill(f,'Last 7 days',x+650,32,96);pill(f,'Last 30 days',x+753,32,105,true);pill(f,'Custom range',x+866,32,110);
  button(f,'Filters  •  2 active',x+1030,30,130,true);
  rect(f,x,104,w,46,C.white,10,C.faint);circle(f,x+16,120,12,C.greenSoft);txt(f,'●',x+18,120,8,C.green,BOLD,12,12);
  txt(f,'Showing '+KP[2].value+' customers · '+DATA_MODEL.country+' · '+DATA_MODEL.channel,x+38,119,10,C.ink,MED,560,18);
  txt(f,'Edit filters',x+1070,119,10,C.blue,BOLD,80,18);
  const kw=(w-48)/4;KP.map((a,i)=>[a.label,a.value,a.delta,[C.blue,C.green,C.purple,C.orange][i]]).forEach((a,i)=>kpi(f,x+i*(kw+16),170,kw,...a));
  chart(f,x,298,768,330,'Revenue performance','Daily revenue · compared with previous period');
  card(f,x+784,298,376,330);txt(f,'Channel mix',x+804,316,13,C.ink,BOLD,240,20);txt(f,'Revenue contribution',x+804,339,9,C.muted,FONT,220,16);donut(f,x+820,390);
  DATA_MODEL.channels.forEach((c,i)=>{circle(f,x+940,397+i*42,9,[C.blue,C.purple,C.orange][i]);txt(f,c.name,x+958,394+i*42,10,C.muted,FONT,90,18);txt(f,c.pct+'%',x+1090,394+i*42,10,C.ink,BOLD,45,18)});
  card(f,x,646,768,290);txt(f,'Revenue trend',x+18,664,13,C.ink,BOLD,200,20);pill(f,'Daily',x+643,658,52,true);pill(f,'Weekly',x+701,658,58);
  for(let gi=0;gi<4;gi++) line(f,x+28,724+gi*46,x+738,724+gi*46,C.faint,1);
  const trend=DATA_MODEL.daily, tw=683, tg=8, tb=(tw-tg*(trend.length-1))/trend.length;
  trend.forEach((v,i)=>{const bh=v*132;rect(f,x+30+i*(tb+tg),858-bh,tb,bh,i===9?C.blue:C.blueSoft,4)});
  // Quick Insights restored (original section) ...
  card(f,x+784,646,376,290);txt(f,'Quick insights',x+804,664,13,C.ink,BOLD,220,20);
  [['↑','Revenue is up 16.4%','Compared with previous period',C.green],['◎','Direct drives 48% of revenue','Largest sales channel',C.blue],['!','Returns need attention','Refunds rose by 3.2%',C.orange]].forEach((a,i)=>{const yy=710+i*68;circle(f,x+804,yy,30,a[3]===C.green?C.greenSoft:a[3]===C.blue?C.blueSoft:{r:1,g:.95,b:.87});txt(f,a[0],x+813,yy+7,12,a[3],BOLD,18,18);txt(f,a[1],x+846,yy+1,10,C.ink,BOLD,280,16);txt(f,a[2],x+846,yy+21,8,C.muted,FONT,280,14)});
  // ... and Recent transactions kept as its own full-width section below (frame scrolls vertically).
  card(f,x,952,w,290);txt(f,'Recent transactions',x+18,970,13,C.ink,BOLD,200,20);txt(f,'View all →',x+1070,972,70,C.blue,MED,70,18);
  [['CUSTOMER',x+18],['DATE',x+360],['AMOUNT',x+700],['STATUS',x+900]].forEach(a=>label(f,a[0],a[1],1004));
  DATA_MODEL.transactions.forEach((t,i)=>{const yy=1034+i*48;line(f,x+18,yy-8,x+w-18,yy-8);txt(f,t.customer,x+18,yy,10,C.ink,MED,300,16);txt(f,t.date,x+360,yy,9,C.muted,FONT,300,16);txt(f,t.amount,x+700,yy,10,C.ink,BOLD,150,16);txt(f,t.status,x+900,yy,9,C.muted,FONT,150,16)});
  return f;
}
function buildFilterPanel(){
 const f=figma.createFrame();f.name='STATE • Filters Open';f.resize(1440,1000);f.fills=[{type:'SOLID',color:C.bg}];figma.currentPage.appendChild(f);buildDashboardGhost(f);
 const x=930;rect(f,x,0,510,1000,C.white,0,C.faint);txt(f,'Filters',x+28,32,20,C.ink,BOLD,300,28);txt(f,'Refine the data shown on your dashboard',x+28,65,10,C.muted,FONT,400,18);line(f,x+24,100,1416,100);
 label(f,'Date range',x+28,126);button(f,'Last 30 days  ▾',x+28,150,450,true);
 label(f,'Region',x+28,210);button(f,'North America  ▾',x+28,234,450);
 label(f,'Country',x+28,286);button(f,'United States  ▾',x+28,310,450);
 label(f,'Sales channel',x+28,362);[['All channels',true],...DATA_MODEL.channels.map(c=>[c.name,false])].forEach((a,i)=>{const yy=410+i*30;circle(f,x+34,yy,13,a[1]?C.blue:C.faint);if(a[1])circle(f,x+38,yy+4,5,C.white);txt(f,a[0],x+60,yy,9,C.ink,MED,220,16)});
 label(f,'Order status',x+28,542);[['Completed',true],['Pending',true],['Refunded',false]].forEach((a,i)=>{const yy=566+i*30;rect(f,x+30,yy,14,14,a[1]?C.blue:C.white,4,a[1]?C.blue:C.faint);if(a[1])txt(f,'✓',x+33,yy,8,C.white,BOLD,12,12);txt(f,a[0],x+56,yy,9,C.ink,MED,180,16)});
 label(f,'Customer segment',x+28,672);button(f,'All customers  ▾',x+28,696,450);
 line(f,x+24,900,1416,900);button(f,'Reset',x+28,924,110);button(f,'Apply filters',x+330,924,148,true);return f;
}
function buildDashboardGhost(f){
 sidebar(f,0,0,220,1000);const x=250;txt(f,'Good morning, Aadit 👋',x,34,23,C.ink,BOLD,600,32);txt(f,'Here’s what’s happening with your business today.',x,68,11,C.muted,FONT,600,20);
 const kw=276;DATA_MODEL.kpis.map(k=>[k.label,k.value]).forEach((a,i)=>{card(f,x+i*292,142,kw,108);label(f,a[0],x+i*292+16,157);txt(f,a[1],x+i*292+16,180,22,C.ink,BOLD,200,30)});
 chart(f,x,270,768,330,'Revenue overview','Revenue performance · Jan – Jun 2026');card(f,x+784,270,376,330);txt(f,'Sales by channel',x+804,286,13,C.ink,BOLD,250,20);donut(f,x+820,360);
}
function buildDetail(name,metric,k){
 const f=figma.createFrame();f.name=name;f.resize(1440,1000);f.fills=[{type:'SOLID',color:C.bg}];figma.currentPage.appendChild(f);sidebar(f,0,0,220,1000);const x=250,w=1160;
 txt(f,'←  Back to overview',x,28,10,C.blue,BOLD,200,18);txt(f,metric+' details',x,72,25,C.ink,BOLD,500,34);txt(f,'Explore trends, segments and performance drivers · illustrative sample data',x,110,10,C.muted,FONT,600,18);button(f,'Last 30 days  ▾',x+900,72,125);button(f,'Export',x+1035,72,100,true);
 card(f,x,160,350,138);label(f,'Current period',x+20,182);txt(f,k.value,x+20,210,27,C.ink,BOLD,250,36);txt(f,k.delta+' vs previous period',x+20,254,10,C.green,MED,250,18);
 card(f,x+370,160,350,138);label(f,'Previous period',x+390,182);txt(f,k.prev,x+390,210,27,C.ink,BOLD,250,36);txt(f,'Reference benchmark',x+390,254,10,C.muted,FONT,250,18);
 card(f,x+740,160,420,138);label(f,'Performance summary',x+760,182);txt(f,'Strong upward momentum',x+760,210,16,C.ink,BOLD,330,24);txt(f,'Growth is led by '+DATA_MODEL.channels[0].name.toLowerCase()+' traffic.',x+760,244,9,C.muted,FONT,350,16);
 card(f,x,320,735,360);txt(f,metric+' over time',x+20,342,14,C.ink,BOLD,300,22);miniLineChart(f,x+32,400,670,220,C.blue);
 card(f,x+751,320,409,360);txt(f,'Breakdown',x+771,342,14,C.ink,BOLD,220,22);DATA_MODEL.channels.forEach((c,i)=>{const yy=402+i*70;txt(f,c.name,x+774,yy,10,C.ink,MED,150,18);txt(f,c.pct+'%',x+1090,yy,10,C.ink,BOLD,50,18);rect(f,x+774,yy+27,340,8,C.faint,4);rect(f,x+774,yy+27,340*c.pct/100,8,C.blue,4)});
 card(f,x,702,w,230);txt(f,'What changed?',x+20,724,14,C.ink,BOLD,220,22);txt(f,'Compare performance by channel, region and customer segment. Illustrative sample data only.',x+20,758,10,C.muted,FONT,1000,38);return f;
}
function pageFrame(name,active,title,sub){
 const f=figma.createFrame();f.name=name;f.resize(1440,1000);f.fills=[{type:'SOLID',color:C.bg}];figma.currentPage.appendChild(f);sidebar(f,0,0,220,1000,false,active);
 txt(f,'←  Back to overview',250,28,10,C.blue,BOLD,200,18);txt(f,title,250,62,25,C.ink,BOLD,700,34);txt(f,sub,250,100,10,C.muted,FONT,800,18);return f;
}
function listCard(f,y,h,heading,rows){
 card(f,250,y,1160,h);txt(f,heading,270,y+18,14,C.ink,BOLD,400,22);
 rows.forEach((r,i)=>{const yy=y+60+i*50;line(f,270,yy-10,1390,yy-10);txt(f,r[0],270,yy,10,C.ink,MED,420,18);txt(f,r[1],700,yy,10,C.muted,FONT,300,18);if(r[2])txt(f,r[2],1150,yy,10,C.ink,BOLD,220,18);});
}
function buildSection(idx){
 const key=NAV[idx], f=pageFrame('STATE • Section — '+key,idx,key,{Analytics:'Traffic, channel and revenue trends',Customers:'Customer base and segments',Products:'Top-selling products',Transactions:'All transactions · '+DATA_MODEL.period,Reports:'Saved and scheduled reports',Settings:'Workspace preferences'}[key]);
 if(key==='Analytics'){chart(f,250,140,1160,420,'Revenue performance','Daily revenue · '+DATA_MODEL.period);listCard(f,580,330,'Channel mix',DATA_MODEL.channels.map(c=>[c.name,'Share of revenue',c.pct+'%']));}
 if(key==='Customers')listCard(f,140,420,'Customer summary',[['New customers',DATA_MODEL.period,KP[2].value],['Region',DATA_MODEL.region,''],['Country',DATA_MODEL.country,''],['Segment',DATA_MODEL.segment,'']]);
 if(key==='Products')listCard(f,140,420,'Top products',[['Wireless headphones','1,284 sold','$38,520'],['Smart watch series 5','946 sold','$28,380'],['Everyday backpack','728 sold','$18,200'],['Ceramic travel mug','612 sold','$9,180']]);
 if(key==='Transactions')listCard(f,140,420,'Transactions',DATA_MODEL.transactions.map(t=>[t.customer,t.date+' · '+t.status,t.amount]));
 if(key==='Reports'){listCard(f,140,300,'Reports',[['Monthly revenue report','Updated today',''],['Customer acquisition','Updated yesterday',''],['Channel performance','Updated this week','']]);button(f,'Export report',1290,100,120,true);}
 if(key==='Settings')listCard(f,140,300,'Workspace',[['Default date range',DATA_MODEL.period,''],['Currency','USD',''],['Notifications','Email · weekly digest','']]);
 return f;
}
function buildTransactionDetail(){
 const t=DATA_MODEL.transactions[0], f=pageFrame('STATE • Transaction Detail',4,'Transaction detail','Illustrative sample record · all rows open this view');
 listCard(f,140,300,t.customer,[['Amount','Order total',t.amount],['Date',t.date,''],['Status',t.status,''],['Region',DATA_MODEL.region,'']]);return f;
}
function buildExportState(){
 const f=pageFrame('STATE • Export Confirmation',0,'Export ready','Prototype representation only · no real file is generated');
 card(f,250,150,600,160);txt(f,'Report exported (illustrative)',280,180,16,C.ink,BOLD,500,24);txt(f,'insightpro-report.csv · '+DATA_MODEL.period,280,214,10,C.muted,FONT,500,18);button(f,'Back to overview',280,256,150,true);return f;
}
const WIRE_FAILS=[];
async function wire(from,to,labelText){
  const base={type:'NODE',destinationId:to.id,navigation:'NAVIGATE',preserveScrollPosition:false};
  // Figma requires easing as an object ({type:...}); retry without a transition if it is still rejected.
  const attempts=[{...base,transition:{type:'DISSOLVE',easing:{type:'EASE_OUT'},duration:0.2}},{...base,transition:null}];
  let last='setReactionsAsync is not available';
  if(typeof from.setReactionsAsync==='function'){
    for(const act of attempts){
      try{ await from.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[act]}]); return true; }
      catch(e){ last=(e&&e.message)?e.message:String(e); }
    }
  }
  WIRE_FAILS.push(labelText+' → '+last); return false;
}


function hotspot(parent,x,y,w,h,name){
  const n=figma.createRectangle();n.name='CLICK • '+name;n.x=x;n.y=y;n.resize(w,h);
  n.fills=[{type:'SOLID',color:{r:1,g:1,b:1},opacity:0.001}];n.strokes=[];parent.appendChild(n);return n;
}
function stateFrame(name,title,subtitle){
  const f=figma.createFrame();f.name=name;f.resize(1440,1000);f.fills=[{type:'SOLID',color:C.bg}];figma.currentPage.appendChild(f);
  sidebar(f,0,0,220,1000);txt(f,title,250,38,24,C.ink,BOLD,850,34);txt(f,subtitle,250,78,11,C.muted,FONT,900,20);return f;
}
function buildDateRangeState(){
  const f=buildDashboardGhostFrame('STATE • Date Range Menu');
  const x=1040,y=70;card(f,x,y,330,300);txt(f,'Select date range',x+18,y+18,13,C.ink,BOLD,250,20);
  [['Today','Today'],['Yesterday','Yesterday'],['Last 7 days','7 days'],['Last 30 days','30 days'],['Last 90 days','90 days'],['This month','This month'],['Previous month','Previous month'],['Custom date range','Custom']].forEach((a,i)=>{const yy=y+48+i*30;if(i===3)rect(f,x+12,yy-5,306,27,C.blueSoft,7);txt(f,a[0],x+24,yy+2,9,i===3?C.blue:C.ink,i===3?BOLD:FONT,180,16);if(i===3)txt(f,'✓',x+285,yy+2,9,C.blue,BOLD,18,16)});
  return f;
}
function buildDashboardGhostFrame(name){
  const f=figma.createFrame();f.name=name;f.resize(1440,1000);f.fills=[{type:'SOLID',color:C.bg}];figma.currentPage.appendChild(f);
  sidebar(f,0,0,220,1000);const x=250;txt(f,'Good morning, Aadit 👋',x,34,23,C.ink,BOLD,600,32);txt(f,'Here’s what’s happening with your business today.',x,68,11,C.muted,FONT,600,20);
  button(f,'Last 30 days  ▾',x+820,34,125,true);button(f,'Filters',x+955,34,100);
  const kw=276;DATA_MODEL.kpis.map(k=>[k.label,k.value]).forEach((a,i)=>{card(f,x+i*292,142,kw,108);label(f,a[0],x+i*292+16,157);txt(f,a[1],x+i*292+16,180,22,C.ink,BOLD,200,30)});
  chart(f,x,270,768,330,'Revenue overview','Revenue performance · Jan – Jun 2026');card(f,x+784,270,376,330);txt(f,'Sales by channel',x+804,286,13,C.ink,BOLD,250,20);donut(f,x+820,360);
  card(f,x,618,1160,300);txt(f,'Recent transactions',x+18,638,13,C.ink,BOLD,250,20);return f;
}
function buildChartToggleState(){
  const f=buildDashboardGhostFrame('STATE • Weekly Chart Selected');
  card(f,250,270,768,330);txt(f,'Revenue overview',268,286,13,C.ink,BOLD,300,20);txt(f,'Weekly performance · previous period comparison',268,308,9,C.muted,FONT,500,16);
  pill(f,'Daily',870,284,55,false);pill(f,'Weekly',930,284,70,true);miniLineChart(f,280,365,700,175,C.purple);
  return f;
}
function buildFilteredResultsState(){
  const f=buildDashboardGhostFrame('STATE • Filtered Results');
  const x=250;
  rect(f,x,104,1160,42,C.white,10,C.faint);
  txt(f,'Filters applied: North America · United States · All channels · Completed + Pending · All customers',x+16,117,9,C.ink,MED,1030,18);
  const kw=276;
  DATA_MODEL.kpis.forEach((a,i)=>kpi(f,x+i*292,170,kw,a.label,a.value,a.delta,[C.blue,C.green,C.purple,C.orange][i]));
  card(f,x,298,768,330);txt(f,'Filtered revenue performance',x+18,316,13,C.ink,BOLD,420,20);
  txt(f,'Illustrative sample result · Last 30 days',x+18,339,9,C.muted,FONT,420,16);
  miniLineChart(f,x+28,370,708,220,C.blue);
  card(f,x+784,298,376,330);txt(f,'Filtered channel mix',x+804,316,13,C.ink,BOLD,280,20);donut(f,x+820,380);
  card(f,x,646,1160,286);txt(f,'Filtered transactions',x+18,664,13,C.ink,BOLD,300,20);
  DATA_MODEL.transactions.forEach((r,i)=>{const yy=706+i*48;line(f,x+18,yy-8,x+1138,yy-8);txt(f,r.customer,x+20,yy,9,C.ink,MED,230,16);txt(f,r.date,x+330,yy,9,C.muted,FONT,200,16);txt(f,r.amount,x+690,yy,9,C.ink,BOLD,100,16);txt(f,r.status,x+850,yy,9,C.blue,MED,140,16)});
  return f;
}

function buildChartTooltipState(){
  const f=buildDashboardGhostFrame('STATE • Chart Tooltip');
  card(f,650,340,260,112);txt(f,'Revenue · Jun 18',670,358,11,C.ink,BOLD,210,18);
  txt(f,'$8,420',670,384,20,C.blue,BOLD,210,26);
  txt(f,'↑ 12.6% vs previous day',670,416,9,C.green,MED,220,16);
  txt(f,'Click the chart area to inspect a sample data point.',250,620,9,C.muted,FONT,500,16);
  return f;
}

function buildEmptyState(){
  const f=buildDashboardGhostFrame('STATE • No Results');
  rect(f,250,630,735,250,C.white,14,C.faint);circle(f,570,680,56,C.blueSoft);txt(f,'⌕',588,690,25,C.blue,BOLD,30,34);txt(f,'No results match these filters',420,752,16,C.ink,BOLD,400,24);txt(f,'Try changing the date range or clearing one of your filters.',410,785,10,C.muted,FONT,430,18);button(f,'Clear all filters',550,825,150,true);return f;
}
function buildMobileMenuState(){
  const f=figma.createFrame();f.name='STATE • Mobile Navigation Open';f.resize(390,844);f.fills=[{type:'SOLID',color:C.bg}];figma.currentPage.appendChild(f);
  rect(f,0,0,390,64,C.white,0);txt(f,'insightpro',18,20,18,C.ink,BOLD,180,26);txt(f,'×',348,20,20,C.ink,BOLD,24,24);
  rect(f,0,64,390,780,C.white,0);txt(f,'WORKSPACE',24,94,9,C.muted,BOLD,160,16);
  ['Overview','Analytics','Customers','Products','Transactions','Reports','Settings'].forEach((v,i)=>{const yy=136+i*64;if(i===0)rect(f,16,yy-8,358,48,C.blueSoft,10);circle(f,30,yy+5,18,i===0?C.blue:C.faint);txt(f,['▦','◉','◎','◇','⇄','▤','⚙'][i],35,yy+8,10,i===0?C.white:C.muted,BOLD,16,16);txt(f,v,62,yy+8,12,i===0?C.blue:C.ink,i===0?BOLD:MED,220,20)});
  line(f,24,590,366,590);circle(f,24,622,34,C.blueSoft);txt(f,'AD',33,632,10,C.blue,BOLD,20,16);txt(f,'Aadit',70,624,11,C.ink,BOLD,180,18);txt(f,'Admin account',70,644,9,C.muted,FONT,180,16);return f;
}



function buildDynamicMobileDashboard(){
  // Stable mobile generator using primitives already used by the standard mobile dashboard.
  const width=390, height=844, f=figma.createFrame();
  f.name='03 • MOBILE DASHBOARD — DYNAMIC (390)';
  f.resize(width,height);
  f.fills=[{type:'SOLID',color:C.bg}];
  f.clipsContent=true;
  f.overflowDirection='VERTICAL';
  figma.currentPage.appendChild(f);

  const pad=18, w=width-36;
  rect(f,0,0,width,64,C.white,0);
  txt(f,'insightpro',pad,20,18,C.ink,BOLD,180,26);
  txt(f,'☰',width-44,22,18,C.ink,MED,24,24);
  txt(f,'Dynamic overview',pad,84,20,C.ink,BOLD,300,28);
  txt(f,'Good morning, Aadit 👋',pad,113,10,C.muted,FONT,300,18);
  pill(f,'Last 30 days',pad,143,105,true);
  pill(f,'2 filters active',pad+112,143,116,false);
  rect(f,pad,184,w,42,C.white,9,C.faint);
  circle(f,pad+12,198,12,C.greenSoft);
  txt(f,'Showing '+KP[2].value+' customers · US',pad+32,197,9,C.ink,MED,w-48,18);

  const cards=[
    ['Net revenue','$52.8k',DATA_MODEL.kpis[0].delta,C.blue],
    ['Orders',DATA_MODEL.kpis[1].value,DATA_MODEL.kpis[1].delta,C.green],
    ['Customers',DATA_MODEL.kpis[2].value,DATA_MODEL.kpis[2].delta,C.purple],
    ['Conversion',DATA_MODEL.kpis[3].value,DATA_MODEL.kpis[3].delta,C.orange]
  ];
  cards.forEach((a,i)=>kpi(f,pad,244+i*116,w,...a));

  const chartY=244+4*116+10;
  chart(f,pad,chartY,w,270,'Revenue performance','Daily revenue · filtered results');
  const insightsY=chartY+286;
  card(f,pad,insightsY,w,190);
  txt(f,'Quick insights',pad+16,insightsY+16,13,C.ink,BOLD,w-32,20);
  [
    ['Revenue is up 16.4%','Compared with previous period',C.green],
    ['Mobile orders are 42%','Share of total orders',C.blue],
    ['Returns need attention','Refunds rose by 3.2%',C.orange]
  ].forEach((a,i)=>{
    const yy=insightsY+52+i*42;
    circle(f,pad+16,yy,22,a[2]===C.green?C.greenSoft:a[2]===C.blue?C.blueSoft:{r:1,g:.95,b:.87});
    txt(f,'•',pad+23,yy+4,12,a[2],BOLD,12,16);
    txt(f,a[0],pad+48,yy,9,C.ink,BOLD,w-70,14);
    txt(f,a[1],pad+48,yy+15,8,C.muted,FONT,w-70,12);
  });
  const transactionsY=insightsY+206;
  card(f,pad,transactionsY,w,190);
  txt(f,'Recent transactions',pad+16,transactionsY+16,13,C.ink,BOLD,w-32,20);
  DATA_MODEL.transactions.slice(0,3).map(t=>[t.customer,t.amount]).forEach((r,i)=>{
    const yy=transactionsY+54+i*42;
    line(f,pad+16,yy-7,pad+w-16,yy-7);
    txt(f,r[0],pad+16,yy,9,C.ink,MED,w*.55,16);
    txt(f,r[1],pad+w-92,yy,9,C.ink,BOLD,76,16);
  });
  txt(f,'Aadit · Admin',pad,transactionsY+204,9,C.muted,FONT,180,16);
  return f;
}

function buildGridGuide(){
 const f=figma.createFrame();f.name='GUIDE • 12-Column Grid & Design System';f.resize(1440,900);f.fills=[{type:'SOLID',color:C.white}];figma.currentPage.appendChild(f);
 txt(f,'LAYOUT SYSTEM',48,38,10,C.blue,BOLD,220,16);txt(f,'12-column responsive grid',48,68,27,C.ink,BOLD,700,38);txt(f,'Desktop reference · 1200 px content area · 24 px gutters · 12 equal columns',48,112,11,C.muted,FONT,1000,18);
 const gx=120,gy=190,gw=1200,gap=24,cw=(gw-gap*11)/12;
 for(let i=0;i<12;i++){rect(f,gx+i*(cw+gap),gy,cw,430,C.blueSoft,6);txt(f,String(i+1).padStart(2,'0'),gx+i*(cw+gap)+8,gy+14,9,C.blue,BOLD,24,14)}
 const rules=[['Desktop','12 columns','Sidebar + 12-column content canvas'],['Tablet','8 columns','Collapse sidebar to icon rail; use 2-column KPI cards'],['Mobile','4 columns','Drawer navigation; stack KPI and chart cards']];
 rules.forEach((a,i)=>{const x=120+i*410;card(f,x,660,380,150);txt(f,a[0],x+18,680,13,C.ink,BOLD,300,20);txt(f,a[1],x+18,710,11,C.blue,BOLD,300,18);txt(f,a[2],x+18,742,9,C.muted,FONT,330,34)});
 return f;
}


function buildDynamicTabletDashboard(){
  const width=768, height=1240, f=figma.createFrame();
  f.name='02 • TABLET DASHBOARD — DYNAMIC (768)';
  f.resize(width,height); f.fills=[{type:'SOLID',color:C.bg}]; f.clipsContent=true;
  figma.currentPage.appendChild(f); tabletRail(f,height);
  const x=96, w=648;
  txt(f,'Dynamic business overview',x,38,21,C.ink,BOLD,w,28);
  txt(f,'Filtered performance · Updated just now',x,68,10,C.muted,FONT,w,18);
  pill(f,'Last 7 days',x,100,94); pill(f,'Last 30 days',x+102,100,105,true); pill(f,'Filters · 2 active',x+216,100,126,true);
  rect(f,x,144,w,42,C.white,9,C.faint);
  txt(f,'Active: '+DATA_MODEL.country+' · '+DATA_MODEL.channel+' · Completed',x+14,157,9,C.ink,MED,w-28,16);
  const gap=12, cw=(w-gap)/2;
  DATA_MODEL.kpis.map((a,i)=>[a.label,a.value,a.delta,[C.blue,C.green,C.purple,C.orange][i]]).forEach((a,i)=>{
    const xx=x+(i%2)*(cw+gap), yy=204+Math.floor(i/2)*120; kpi(f,xx,yy,cw,...a);
  });
  chart(f,x,456,w,270,'Revenue performance','Daily revenue · filtered results');
  card(f,x,742,w,220); txt(f,'Quick insights',x+16,760,13,C.ink,BOLD,w-32,20);
  [['Revenue is up 16.4%','Compared with previous period',C.green],['Mobile orders are 42%','Share of total orders',C.blue],['Returns need attention','Refunds rose by 3.2%',C.orange]].forEach((a,i)=>{
    const yy=798+i*48; circle(f,x+16,yy,22,a[2]===C.green?C.greenSoft:a[2]===C.blue?C.blueSoft:{r:1,g:.95,b:.87});
    txt(f,a[0],x+48,yy,9,C.ink,BOLD,w-72,14); txt(f,a[1],x+48,yy+16,8,C.muted,FONT,w-72,12);
  });
  card(f,x,978,w,236); txt(f,'Recent transactions',x+16,996,13,C.ink,BOLD,w-32,20);
  DATA_MODEL.transactions.slice(0,4).forEach((r,i)=>{
    const yy=1034+i*42; line(f,x+16,yy-7,x+w-16,yy-7,C.faint,1);
    txt(f,r.customer,x+16,yy,9,C.ink,MED,w*.52,16);
    txt(f,r.amount,x+w-112,yy,9,C.ink,BOLD,88,16);
    txt(f,r.status,x+w-112,yy+15,7,C.muted,FONT,88,12);
  });
  return f;
}

function buildDynamicDashboardFallback(){
  const f=figma.createFrame(); f.name='01 • DESKTOP DASHBOARD — DYNAMIC (1440)'; f.resize(1440,1000); f.fills=[{type:'SOLID',color:C.bg}]; figma.currentPage.appendChild(f);
  sidebar(f,0,0,220,1000); const x=250;
  txt(f,'Dynamic business overview',x,30,24,C.ink,BOLD,700,34);
  txt(f,'Filtered results · Updated just now · Aadit',x,68,11,C.muted,FONT,700,18);
  pill(f,'Last 30 days',x+760,34,112,true); button(f,'Filters · 2 active',x+890,32,160,true);
  rect(f,x,112,1160,42,C.white,10,C.faint); txt(f,'Active filters: United States · All channels · Completed orders',x+18,125,10,C.ink,MED,800,18);
  const kw=276; [['Net revenue','$52,840','↑ 16.4%',C.blue],['Orders','3,102','↑ 10.2%',C.green],['Customers','1,386','↑ 18.1%',C.purple],['Conversion','5.14%','↑ 2.8%',C.orange]].forEach((a,i)=>kpi(f,x+i*292,176,kw,...a));
  card(f,x,316,735,330); txt(f,'Revenue performance',x+18,334,14,C.ink,BOLD,400,22);
  for(let i=0;i<12;i++){const h=55+(i*37%175);rect(f,x+24+i*56,610-h,36,h,i===9?C.blue:C.blueSoft,4)}
  card(f,x+751,316,409,330); txt(f,'Channel mix',x+771,334,14,C.ink,BOLD,250,22); donut(f,x+790,390);
  card(f,x,666,735,250); txt(f,'Revenue trend',x+18,684,14,C.ink,BOLD,300,22);
  for(let i=0;i<12;i++){const h=35+(i*29%110);rect(f,x+24+i*56,880-h,36,h,i===9?C.purple:C.blueSoft,4)}
  card(f,x+751,666,409,250);txt(f,'Dynamic insights',x+771,684,14,C.ink,BOLD,250,22);txt(f,'Revenue is up 16.4%',x+771,730,11,C.green,BOLD,260,18);txt(f,'Filters applied to this dashboard',x+771,758,10,C.muted,FONT,300,18);
  return f;
}
function buildDynamicMobileFallback(){
  const f=figma.createFrame(); f.name='03 • MOBILE DASHBOARD — DYNAMIC (390)'; f.resize(390,844); f.fills=[{type:'SOLID',color:C.bg}]; f.clipsContent=true; f.overflowDirection='VERTICAL'; figma.currentPage.appendChild(f);
  rect(f,0,0,390,64,C.white,0); txt(f,'insightpro',18,20,18,C.ink,BOLD,180,26); txt(f,'☰',344,20,18,C.ink,MED,24,24);
  txt(f,'Dynamic overview',18,86,20,C.ink,BOLD,300,28); txt(f,'Good morning, Aadit 👋',18,116,10,C.muted,FONT,300,18);
  pill(f,'Last 30 days',18,146,105,true); pill(f,'2 filters active',132,146,116,false);
  const a=[['Revenue','$52.8k',C.blue],['Orders','3,102',C.green],['Customers','1,386',C.purple],['Conversion','5.14%',C.orange]];
  a.forEach((v,i)=>{const y=204+i*116;card(f,18,y,354,100);txt(f,v[0],34,y+16,10,C.muted,MED,220,16);txt(f,v[1],34,y+42,23,C.ink,BOLD,240,30);circle(f,336,y+22,24,v[2])});
  card(f,18,680,354,300);txt(f,'Revenue trend',34,698,14,C.ink,BOLD,280,20);for(let i=0;i<9;i++){const h=45+(i*31%150);rect(f,38+i*36,930-h,24,h,i===7?C.blue:C.blueSoft,4)}
  card(f,18,996,354,170);txt(f,'Quick insights',34,1014,13,C.ink,BOLD,280,20);
  txt(f,'Revenue is up 16.4% compared with the previous period.',34,1050,9,C.muted,FONT,300,30);
  card(f,18,1180,354,190);txt(f,'Recent transactions',34,1198,13,C.ink,BOLD,280,20);
  DATA_MODEL.transactions.slice(0,3).map(t=>[t.customer,t.amount]).forEach((r,i)=>{const yy=1238+i*40;txt(f,r[0],34,yy,9,C.ink,MED,180,16);txt(f,r[1],270,yy,9,C.ink,BOLD,75,16)});
  return f;
}

async function main(){
  // Targeted cleanup: remove only exact names emitted by previous versions of this plugin.
  // Do not delete arbitrary user frames based on numeric prefixes.
  const legacyGeneratedNames = new Set([
    '01 • Desktop Dashboard (1440)',
    '02 • Tablet Dashboard (768)',
    '03 • Mobile Dashboard (390)',
    '04 • DYNAMIC DASHBOARD (INTERACTIVE FILTERED VIEW — DESKTOP 1440)',
    '05 • DYNAMIC DASHBOARD (INTERACTIVE FILTERED VIEW — MOBILE 390)',
    '06 • DYNAMIC DASHBOARD (INTERACTIVE FILTERED VIEW — TABLET 768)',
    '05 • Interaction State — Filters Open',
    '06 • Drill-in — Revenue',
    '07 • Drill-in — Orders',
    '08 • Drill-in — Customers',
    '10 • Dynamic State — Date Range Menu',
    '11 • Dynamic State — Weekly Chart Selected',
    '12 • Dynamic State — No Results',
    '13 • Dynamic State — Mobile Navigation Open',
    '14 • Dynamic Interaction & States Guide',
    '15 • 12-Column Grid & Design System'
  ]);
  const newGeneratedNames = new Set([
    '01 • DESKTOP DASHBOARD — DYNAMIC (1440)',
    '02 • TABLET DASHBOARD — DYNAMIC (768)',
    '03 • MOBILE DASHBOARD — DYNAMIC (390)',
    'STATE • Filters Open',
    'STATE • Drill-in — Revenue',
    'STATE • Drill-in — Orders',
    'STATE • Drill-in — Customers',
    'STATE • Drill-in — Conversion','STATE • Transaction Detail','STATE • Export Confirmation',
    ...NAV.slice(1).map(k=>'STATE • Section — '+k),
    'STATE • Date Range Menu',
    'STATE • Weekly Chart Selected',
    'STATE • Filtered Results',
    'STATE • Chart Tooltip',
    'STATE • No Results',
    'STATE • Mobile Navigation Open',
    'GUIDE • 12-Column Grid & Design System',
    'GUIDE • Dynamic Interaction & States'
  ]);
  [...figma.currentPage.children]
    .filter(n => n.type === 'FRAME' && (legacyGeneratedNames.has(n.name) || newGeneratedNames.has(n.name)))
    .forEach(n => n.remove());

  await figma.loadFontAsync(FONT);
  await figma.loadFontAsync(BOLD);
  await figma.loadFontAsync(MED);

  let desktop, tablet, mobile;
  // Each required primary dashboard has an independent fallback path.
  try { desktop = buildDynamicDashboard(); }
  catch(e) {
    figma.notify('Desktop dashboard builder recovered with fallback: ' + e.message);
    desktop = buildDynamicDashboardFallback();
  }
  try { tablet = buildDynamicTabletDashboard(); }
  catch(e) {
    figma.notify('Tablet dashboard builder recovered with fallback: ' + e.message);
    tablet = buildCompact(768, '02 • TABLET DASHBOARD — DYNAMIC (768)');
  }
  try { mobile = buildDynamicMobileDashboard(); }
  catch(e) {
    figma.notify('Mobile dashboard builder recovered with fallback: ' + e.message);
    mobile = buildDynamicMobileFallback();
  }

  // Supporting interaction states are intentionally not primary dashboards.
  const filterPanel = buildFilterPanel();
  const revenue = buildDetail('STATE • Drill-in — Revenue','Revenue',KP[0]);
  const orders = buildDetail('STATE • Drill-in — Orders','Orders',KP[1]);
  const customers = buildDetail('STATE • Drill-in — Customers','Customers',KP[2]);
  const conversion = buildDetail('STATE • Drill-in — Conversion','Conversion',KP[3]);
  const sections = NAV.map((k,i)=>i===0?desktop:buildSection(i));
  const txDetail = buildTransactionDetail();
  const exportState = buildExportState();
  const dateMenu = buildDateRangeState();
  const weekly = buildChartToggleState();
  const empty = buildEmptyState();
  const filtered = buildFilteredResultsState();
  const tooltip = buildChartTooltipState();
  const mobileMenu = buildMobileMenuState();
  const gridGuide = buildGridGuide();

  const guide = figma.createFrame();
  guide.name='GUIDE • Dynamic Interaction & States';
  guide.resize(1440,760);
  guide.fills=[{type:'SOLID',color:C.white}];
  figma.currentPage.appendChild(guide);
  txt(guide,'INTERACTIVE DASHBOARD SYSTEM',48,38,11,C.blue,BOLD,400,18);
  txt(guide,'Designed to respond, not just display',48,70,28,C.ink,BOLD,1000,38);
  txt(guide,'Prototype map · supporting states are not additional primary dashboards.',48,114,12,C.muted,FONT,1000,20);
  const specs=[
    ['01','Date range menu','Preset and custom date-range states; selected range updates chart context.'],
    ['02','Filter drawer','Date, region, country, channel, status and customer segment; Apply opens the illustrated filtered-results state and Reset returns to defaults.'],
    ['03','KPI drill-ins','Revenue, orders and customers open focused detail views.'],
    ['04','Chart toggle','Switch between the daily overview and weekly chart state; both are linked in the prototype.'],
    ['05','No-results feedback','Empty state explains the issue and offers a clear-filter recovery.'],
    ['06','Responsive navigation','Desktop sidebar, tablet rail and mobile navigation drawer.'],
    ['07','Micro-interactions','Hover, focus, selected, active and feedback states.'],
    ['08','12-column layout','Use the grid guide and responsive spacing rules for desktop handoff.']
  ];
  specs.forEach((a,i)=>{
    const xx=48+(i%2)*680, yy=164+Math.floor(i/2)*138;
    card(guide,xx,yy,640,116);
    txt(guide,a[0],xx+18,yy+18,11,C.blue,BOLD,36,18);
    txt(guide,a[1],xx+64,yy+16,13,C.ink,BOLD,480,20);
    txt(guide,a[2],xx+64,yy+45,9,C.muted,FONT,530,42);
  });

  // ---- Prototype wiring (single pass, no duplicate hotspots) ----
  const link = (frame,x,y,w,h,target,label) => wire(hotspot(frame,x,y,w,h,label),target,label);
  const navDesktop = async (frame) => { for (let i=0;i<7;i++) if (sections[i]!==frame) await link(frame,0,84+i*44,220,44,sections[i],'Sidebar navigation: '+NAV[i]); };

  // Desktop (primary)
  await navDesktop(desktop);
  await link(desktop,900,26,100,44,dateMenu,'Desktop date: last 7 days');
  await link(desktop,1003,26,110,44,dateMenu,'Desktop date: last 30 days');
  await link(desktop,1116,26,114,44,dateMenu,'Desktop date: custom range');
  await link(desktop,1280,24,130,48,filterPanel,'Desktop filters button');
  await link(desktop,1310,108,90,38,filterPanel,'Desktop edit filters');
  const dK=[revenue,orders,customers,conversion], dn=['Revenue','Orders','Customers','Conversion'];
  for (let i=0;i<4;i++) await link(desktop,250+i*294,170,278,108,dK[i],'Desktop KPI: '+dn[i]);
  await link(desktop,250,298,768,330,tooltip,'Desktop revenue chart');
  await link(desktop,1034,298,376,330,sections[1],'Desktop channel mix');
  await link(desktop,250,646,768,290,tooltip,'Desktop revenue trend card');
  await link(desktop,951,650,64,44,weekly,'Desktop weekly chart toggle');
  await link(desktop,1034,646,376,290,sections[1],'Desktop quick insights');
  await link(desktop,250,952,1160,290,sections[4],'Desktop transactions card');
  for (let i=0;i<4;i++) await link(desktop,258,1022+i*48,1144,44,txDetail,'Desktop transaction row '+(i+1));
  await link(desktop,1310,962,100,34,sections[4],'Desktop view all transactions');

  // Tablet (primary): rail, chips, KPIs, cards
  for (let i=0;i<7;i++) await link(tablet,0,80+i*58,72,50,sections[i],'Tablet navigation: '+NAV[i]);
  await link(tablet,96,96,100,40,dateMenu,'Tablet date: last 7 days');
  await link(tablet,198,96,110,40,dateMenu,'Tablet date: last 30 days');
  await link(tablet,312,96,130,40,filterPanel,'Tablet filters button');
  await link(tablet,96,144,648,42,filterPanel,'Tablet active filter summary');
  const tK=[[96,204,revenue],[426,204,orders],[96,324,customers],[426,324,conversion]];
  for (let i=0;i<4;i++) await link(tablet,tK[i][0],tK[i][1],318,108,tK[i][2],'Tablet KPI: '+dn[i]);
  await link(tablet,96,456,648,270,tooltip,'Tablet revenue chart');
  await link(tablet,96,742,648,220,sections[1],'Tablet quick insights');
  await link(tablet,96,978,648,236,sections[4],'Tablet recent transactions');

  // Mobile (primary): header menu, chips, KPIs, chart, insights, transactions
  await link(mobile,336,8,48,52,mobileMenu,'Mobile menu button');
  await link(mobile,18,139,106,38,dateMenu,'Mobile date range');
  await link(mobile,130,139,120,38,filterPanel,'Mobile active filters');
  for (let i=0;i<4;i++) await link(mobile,18,244+i*116,354,108,dK[i],'Mobile KPI: '+dn[i]);
  await link(mobile,18,714,354,270,tooltip,'Mobile revenue chart');
  await link(mobile,18,1000,354,190,sections[1],'Mobile quick insights');
  await link(mobile,18,1206,354,190,sections[4],'Mobile recent transactions');

  // Filter drawer
  await link(filterPanel,950,146,450,42,dateMenu,'Filter date range field');
  await link(filterPanel,950,230,450,42,filtered,'Filter region selector (illustrative)');
  await link(filterPanel,950,306,450,42,filtered,'Filter country selector (illustrative)');
  for (let i=0;i<4;i++) await link(filterPanel,958,398+i*30,420,28,filtered,'Filter sales channel option '+(i+1));
  for (let i=0;i<3;i++) await link(filterPanel,958,558+i*30,420,28,filtered,'Filter order status option '+(i+1));
  await link(filterPanel,950,692,450,42,filtered,'Filter customer segment selector (illustrative)');
  await link(filterPanel,1260,916,160,50,filtered,'Apply filters button');
  await link(filterPanel,950,916,130,50,desktop,'Reset filters button');
  await link(filterPanel,250,24,220,36,desktop,'Close filter drawer');

  // Date menu
  for (let i=0;i<8;i++) await link(dateMenu,1050,110+i*30,300,28,desktop,'Select date range option '+(i+1));
  await link(dateMenu,250,24,220,36,desktop,'Close date range menu');

  // Filtered results / empty / tooltip / weekly
  await link(filtered,250,24,220,36,desktop,'Filtered results back to overview');
  await link(filtered,250,298,768,330,tooltip,'Filtered revenue chart');
  await link(filtered,250,646,1160,286,sections[4],'Filtered transactions card');
  await link(empty,550,820,160,40,desktop,'Clear filters from no-results state');
  await link(empty,250,24,220,36,filterPanel,'Back from no-results state');
  await link(tooltip,250,24,220,36,desktop,'Close chart tooltip');
  await link(tooltip,650,340,260,112,desktop,'Dismiss chart tooltip');
  await link(weekly,870,276,60,44,desktop,'Switch to daily chart');
  await link(weekly,250,24,220,36,desktop,'Weekly chart back to overview');
  await link(weekly,250,330,768,270,tooltip,'Weekly chart data point');

  // Drill-ins
  for (const d of [revenue,orders,customers,conversion]) {
    await link(d,250,20,230,48,desktop,'Detail back to overview');
    await link(d,250,320,735,360,tooltip,'Detail trend chart');
    await link(d,1001,320,409,360,sections[1],'Detail breakdown card');
    await link(d,1150,68,125,40,dateMenu,'Detail date range selector');
    await link(d,1285,68,100,40,exportState,'Detail export report action');
    await navDesktop(d);
  }
  await navDesktop(weekly);
  // Section pages, transaction detail, export
  for (let i=1;i<7;i++) { await link(sections[i],250,20,230,48,desktop,'Section back to overview'); await navDesktop(sections[i]); }
  for (let i=0;i<4;i++) await link(sections[4],270,140+60+i*50-8,1120,44,txDetail,'Transaction row '+(i+1));
  await link(sections[5],1290,100,120,34,exportState,'Reports export button');
  await link(txDetail,250,20,230,48,sections[4],'Back to transactions'); await navDesktop(txDetail);
  await link(exportState,280,256,150,32,desktop,'Export: back to overview'); await link(exportState,250,20,230,48,desktop,'Export back'); await navDesktop(exportState);

  // Mobile drawer
  await link(mobileMenu,336,8,48,52,mobile,'Close mobile navigation');
  for (let i=0;i<7;i++) await link(mobileMenu,16,128+i*64,358,56,i===0?mobile:sections[i],'Mobile navigation item: '+NAV[i]);
  await link(gridGuide,48,60,700,80,desktop,'Grid guide return');
  await link(guide,48,60,1000,80,desktop,'Interaction guide return');

  // Z-order: bigger hotspots first, smaller controls on top, so nothing is blocked.
  [...figma.currentPage.children].filter(n=>n.type==='FRAME').forEach(fr=>{
    fr.children.filter(c=>c.name.startsWith('CLICK • ')).sort((a,b)=>b.width*b.height-a.width*a.height).forEach(c=>fr.appendChild(c));
  });

  // Lay frames out on the canvas (previously every frame sat at 0,0 and covered the others).
  const GAP=160, MAXW=7600, primaries=[desktop,tablet,mobile];
  const rest=[...figma.currentPage.children].filter(n=>n.type==='FRAME' && !primaries.includes(n));
  let cx=0, cy=0, rowH=0;
  primaries.forEach(fr=>{ fr.x=cx; fr.y=cy; cx+=fr.width+GAP; rowH=Math.max(rowH,fr.height); });
  cx=0; cy+=rowH+GAP; rowH=0;
  rest.forEach(fr=>{ if(cx>0 && cx+fr.width>MAXW){ cx=0; cy+=rowH+GAP; rowH=0; } fr.x=cx; fr.y=cy; cx+=fr.width+GAP; rowH=Math.max(rowH,fr.height); });
  // Prototype starting points so Present mode opens on the right dashboard.
  try{ figma.currentPage.flowStartingPoints=[{nodeId:desktop.id,name:'Desktop'},{nodeId:tablet.id,name:'Tablet'},{nodeId:mobile.id,name:'Mobile'}]; }
  catch(e){ figma.notify('Could not set flow starting points; select a frame and press Present manually.'); }
  if(WIRE_FAILS.length) figma.notify(WIRE_FAILS.length+' prototype links failed. First: '+WIRE_FAILS[0],{timeout:15000});

  // Structural validation before success notification.
  const primaryNames = [
    '01 • DESKTOP DASHBOARD — DYNAMIC (1440)',
    '02 • TABLET DASHBOARD — DYNAMIC (768)',
    '03 • MOBILE DASHBOARD — DYNAMIC (390)'
  ];
  const pageFrames = [...figma.currentPage.children].filter(n => n.type === 'FRAME');
  const found = primaryNames.map(name => pageFrames.find(n => n.name === name));
  if (found.some(n => !n)) throw new Error('One or more required primary dashboards were not generated.');
  const expectedSizes = [[1440,1000],[768,1240],[390,844]];
  found.forEach((node,i) => {
    const size = expectedSizes[i];
    if (Math.round(node.width)!==size[0] || Math.round(node.height)!==size[1])
      throw new Error('Unexpected dimensions for '+primaryNames[i]);
    if (!node.children || node.children.length < 10)
      throw new Error('Dashboard content validation failed for '+primaryNames[i]);
  });
  // Apply native Figma layout grids where the Plugin API supports them.
  const gridSpecs = [
    {count:12, gutterSize:16, offset:250, sectionSize:82},
    {count:8, gutterSize:16, offset:96, sectionSize:67},
    {count:4, gutterSize:12, offset:18, sectionSize:79.5}
  ];
  found.forEach((node,i) => {
    try {
      node.layoutGrids = [{
        pattern:'COLUMNS', sectionSize:gridSpecs[i].sectionSize, visible:true,
        color:{r:0.20,g:0.39,b:0.91,a:0.12},
        alignment:'MIN',
        gutterSize:gridSpecs[i].gutterSize,
        count:gridSpecs[i].count,
        offset:gridSpecs[i].offset
      }];
    } catch(gridError) {
      figma.notify('Native layout grid could not be applied to '+primaryNames[i]+': '+gridError.message);
    }
  });

  figma.viewport.scrollAndZoomIntoView(found);
  figma.notify('SUCCESS: exactly 3 primary dashboards generated — Desktop, Tablet and Mobile. Supporting prototype states are separate. Runtime prototype verification is still required.');
  figma.closePlugin();
}
main().catch(e=>{
  const generated = new Set([
    '01 • DESKTOP DASHBOARD — DYNAMIC (1440)',
    '02 • TABLET DASHBOARD — DYNAMIC (768)',
    '03 • MOBILE DASHBOARD — DYNAMIC (390)',
    'STATE • Filters Open','STATE • Drill-in — Revenue','STATE • Drill-in — Orders',
    'STATE • Drill-in — Customers','STATE • Drill-in — Conversion','STATE • Transaction Detail','STATE • Export Confirmation',
    ...NAV.slice(1).map(k=>'STATE • Section — '+k),
    'STATE • Filtered Results','STATE • Chart Tooltip','STATE • Date Range Menu',
    'STATE • Weekly Chart Selected','STATE • No Results',
    'STATE • Mobile Navigation Open',
    'GUIDE • 12-Column Grid & Design System','GUIDE • Dynamic Interaction & States'
  ]);
  [...figma.currentPage.children]
    .filter(n=>n.type==='FRAME' && generated.has(n.name))
    .forEach(n=>n.remove());
  figma.notify("Generation failed; partial generated frames were cleaned up. Error: "+e.message);
  figma.closePlugin();
});
