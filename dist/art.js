/* Illustrations of data structures, drawn at the viewport's actual resolution. */
function drawAtlases() {
 document.querySelectorAll('canvas[data-art]').forEach(c=>{
  const {width:w,height:h}=c.getBoundingClientRect(); if(!w||!h)return;
  const d=Math.min(2,window.devicePixelRatio||1);c.width=w*d;c.height=h*d;
  const g=c.getContext('2d');if(!g)return;g.scale(d,d);
  const t=c.dataset.art;
  const line=(pts,color,width=1,close=false,fill='')=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath();if(fill){g.fillStyle=fill;g.fill()}g.lineWidth=width;g.strokeStyle=color;g.stroke()};
  const dot=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
  const palette=['#29695d','#6c5b94','#417799','#ae6a3e','#496a47'];
  if(t==='hero'){
   const z=(x,y)=>0.88*Math.exp(-((x-.12)**2/.13+(y+.08)**2/.29))+.55*Math.exp(-((x+.63)**2/.13+(y-.26)**2/.18))+.28*Math.exp(-((x-.70)**2/.08+(y-.38)**2/.13));
   const project=(x,y,v)=>[w*(.51+.324*x+.22*y),h*(.67+.13*x-.16*y-.59*v)];
   for(let j=32;j>=0;j--){const y=-1+2*j/32,pts=[],base=[];for(let i=0;i<=64;i++){const x=-1+i/32;pts.push(project(x,y,z(x,y)));base.push(project(x,y,0))}
    line([...pts,...base.reverse()],'transparent',0,true,'#193730');line(pts,'rgba(183,222,159,.72)',1.0)
   }
   for(let i=0;i<=46;i++){const x=-1+i/23;const pts=[];for(let j=0;j<=42;j++){const y=-1+j/21;pts.push(project(x,y,z(x,y)))}line(pts,'rgba(179,222,158,.30)',.8)}
   [[.12,-.08,'0.88'],[-.63,.26,'0.57']].forEach(([x,y,label])=>{const [a,b]=project(x,y,z(x,y));dot(a,b,3,'#d6f69d');line([[a,b],[a+8,b-13],[a+32,b-13]],'#afce9a',.75);g.font='10px monospace';g.fillStyle='#d5e9cd';g.fillText(label,a+36,b-10)});
   return
  }
  const i=Number(t)||0,k=palette[i%5],cx=w*.5,cy=h*.51,s=Math.min(w/250,h/110);
  g.save();g.translate(cx,cy);g.scale(s,s);
  if(i===0){for(let j=0;j<22;j++){const phase=(j-10)*.075;const p=[];for(let x=-109;x<=109;x+=2){p.push([x,18*Math.sin(x/33+phase)*Math.cos(x/117)+phase*32+7*Math.sin(x/17+phase)])}line(p,k,.9)}}
  if(i===1){const face=(x,y,sz)=>{const a=sz,b=sz*.5,H=sz*1.05;line([[x,y-H],[x+a,y+b-H],[x,y+2*b-H],[x-a,y+b-H]],k,1,true,'#e9def4');line([[x-a,y+b-H],[x,y+2*b-H],[x,y+2*b],[x-a,y+b]],k,1,true,'#d9c9e9');line([[x,y+2*b-H],[x+a,y+b-H],[x+a,y+b],[x,y+2*b]],k,1,true,'#bca9cf')};for(let row=0;row<3;row++)for(let col=0;col<4;col++)face((col-row)*16-10,(col+row)*8-7,16);for(let row=0;row<2;row++)for(let col=1;col<3;col++)face((col-row)*16-10,(col+row)*8-24,16);face(6,-34,16)}
  if(i===2){for(let j=0;j<7;j++){const y=(j-3)*7;g.beginPath();g.ellipse(0,y,59-j*.5,16,0,0,Math.PI*2);g.fillStyle='#d5e8ed';g.fill();g.strokeStyle=k;g.stroke()}for(let x=-40;x<=40;x+=10)dot(x,20+7*Math.cos(x/37),1.5,k)}
  if(i===3){for(let j=0;j<65;j++){const a=j*2.39996,R=3*Math.sqrt(j/3);const f=j%3;dot([-45,4,51][f]+R*Math.cos(a)*1.6,[-2,13,-12][f]+R*Math.sin(a),2.4,k)}}
  if(i===4){for(let j=0;j<3;j++){line([[0,-32],[(j-1)*63,0]],k,1.3);for(let l=0;l<2;l++){let x=(j-1)*63+(l-.5)*25;line([[(j-1)*63,0],[x,28]],k,1.2);dot(x,28,3,k)}dot((j-1)*63,0,4,k)}dot(0,-32,5,k)}
  g.restore()
 })
}
let atlasFrame;window.addEventListener('resize',()=>{cancelAnimationFrame(atlasFrame);atlasFrame=requestAnimationFrame(drawAtlases)});
