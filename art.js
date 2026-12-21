const $=s=>document.querySelector(s),PI=Math.PI,T=2*PI,{sin,cos}=Math
function paint(){
 const c=$('#knot'),w=c.width=c.clientWidth*2,h=c.height=c.clientHeight*2,g=c.getContext('2d'),r=Math.min(w,h)/7.9
 g.translate(w/2,h/2);g.rotate(.37)
 const curve=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]
 let pts=[]
 for(let i=0;i<680;i++){
 let t=i*T/680,[x,y,z]=curve(t),[u,v,b]=curve(t+.001),a=Math.atan2(v-y,u-x),k=Math.atan2(b-z,Math.hypot(v-y,u-x))
 for(let j=0;j<104;j++){
 let q=j*T/104+.42*sin(t*6),f=.79+.14*sin(t*3+.6),X=x+f*(cos(q)*sin(a)-sin(q)*cos(a)*sin(k)),Y=y+f*(-cos(q)*cos(a)-sin(q)*sin(a)*sin(k)),Z=z+f*sin(q)*cos(k)
 pts.push([Z,X*r,(Y+.27)*r,cos(q*5+t*6),sin(q)])}}
 pts.sort((a,b)=>a[0]-b[0]);let light=document.documentElement.classList.contains('light')
 for(let [z,x,y,s,l] of pts){let f=(z+2)/4,d=(.006+.011*f+.004*s)*r
 g.fillStyle='hsla('+Math.round(177+25*x/r/3+12*l)+',83%,'+Math.round((light?18:29)+f*35+s*9)+'%,'+(.19+.63*f+.13*s)+')'
 g.beginPath();g.arc(x,y,d/1.5,0,T);g.fill()}
}
function repaint(){if(innerWidth>700)paint()}
requestAnimationFrame(()=>requestAnimationFrame(repaint));let timer;window.onresize=()=>{clearTimeout(timer);timer=setTimeout(repaint,180)}
function cardArt(c,j){
 c.width=900;c.height=425;let g=c.getContext('2d'),color=['77,245,203','165,137,255','100,183,255','253,175,118','84,218,240','236,146,216'][j],ink=a=>'rgba('+color+','+a+')'
 g.fillStyle='#0b111c';g.fillRect(0,0,900,425);g.translate(450,210)
 let b=g.createRadialGradient(0,0,12,0,0,470);b.addColorStop(0,ink(.21));b.addColorStop(1,ink(0));g.fillStyle=b;g.fillRect(-450,-210,900,425)
 for(let x=-440;x<450;x+=20)for(let y=-200;y<220;y+=20){g.fillStyle=ink(.27);g.fillRect(x,y,2,2)}
 g.lineWidth=2
 for(let i=0;i<65;i++){
 g.beginPath();g.strokeStyle=ink(.25+i/150)
 for(let n=0;n<=400;n++){
 let t=n/400,a=t*T,x,y
 if(j%3===0){let r=105+i*1.28+34*cos(6*a+i*.049);x=r*cos(a);y=r*sin(a)*.83}
 if(j%3===1){x=950*(t-.5);y=98*sin(t*10+i*.042)+1.95*i-66+22*cos(t*18)}
 if(j%3===2){x=180*cos(a)+1.8*(i-32);y=66*sin(a)+3.4*(i-32)+28*cos(3*a+i*.04)}
 g.lineTo(x,y)}g.stroke()}}
