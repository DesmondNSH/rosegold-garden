(()=>{
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
// Animate both panels from their current height, including interrupted clicks.
const running=new WeakMap()
function expand(d,open){
 const p=d.querySelector('p'),h=d.getBoundingClientRect().height,alpha=getComputedStyle(p).opacity,was=d.open
 running.get(d)?.forEach(a=>a.cancel())
 d.open=true;d.classList.toggle('closing',!open)
 const target=d.offsetHeight-(open?0:p.offsetHeight)
 const finish=()=>{d.open=open;d.classList.remove('closing');d.style.overflow='';running.delete(d)}
 if(reduced.matches)return finish()
 d.style.overflow='hidden'
 const timing={duration:400,easing:'cubic-bezier(.25,.7,.25,1)'}
 const slide=d.animate([{height:h+'px'},{height:target+'px'}],timing)
 const fade=p.animate([{opacity:was?alpha:0,transform:was?'none':'translateY(-7px)'},{opacity:open?1:0,transform:open?'none':'translateY(-7px)'}],timing)
 running.set(d,[slide,fade]);slide.onfinish=()=>{if(running.get(d)?.[0]===slide)finish()}
}
all('details').forEach(d=>d.querySelector('summary').onclick=e=>{
 e.preventDefault()
 const open=!d.open||d.classList.contains('closing')
 for(const other of d.parentNode.querySelectorAll('details[open]:not(.closing)'))if(other!==d)expand(other,false)
 expand(d,open)
})
const story=$('#story'),slot=$('#plant'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
svg.id='sprig';svg.setAttribute('viewBox','0 0 360 560');svg.setAttribute('aria-hidden','true')
document.body.append(svg)
svg.innerHTML=`<defs>
<radialGradient id="silk" cx=".44" cy=".95" r="1"><stop stop-color="#9a3742"/><stop offset=".5" stop-color="#e68279"/><stop offset=".86" stop-color="#f6b29b"/><stop offset="1" stop-color="#ffebd7"/></radialGradient>
<linearGradient id="green" x2="1" y2="1"><stop stop-color="#d9ce80"/><stop offset=".5" stop-color="#82975c"/><stop offset="1" stop-color="#315741"/></linearGradient>
<filter id="wash" color-interpolation-filters="sRGB"><feTurbulence baseFrequency=".14" numOctaves="3" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
<g id="blade"><path d="M0 0Q-5 -21 14 -36L12 -39L28 -46L26 -49L42 -52L41 -55Q58 -55 78 -62Q71 -53 68 -35L65 -37L61 -23L59 -26L51 -13L50 -16Q35 4 0 0Z" fill="url(#green)" stroke="#6b693c"/>
<path d="M0 0Q33 -22 78 -62M12 -8Q14 -26 26 -40M26 -19L41 -46M42 -32L54 -49M13 -9L39 -10M27 -20L51 -23M42 -32L61 -36" fill="none" stroke="#ece1ab" stroke-width="1.2"/></g>
</defs>
<g id="stalk" stroke-linecap="round" fill="none">
<path pathLength="1" stroke="#b79359" stroke-width="5" d="M165 556 C78 413 251 350 192 206"/>
<path pathLength="1" stroke="#657143" stroke-width="2.5" d="M164 556 C77 413 250 350 191 206"/>
<path pathLength="1" stroke="#97944c" stroke-width="3" d="M140 475 Q120 437 89 437 M162 394 Q228 350 266 356 M201 298 Q160 254 116 270"/>
</g><g id="leaves"></g>
<g id="flower"><path d="M193 222 Q159 192 143 203 L185 214L220 169L204 212L246 198Z" fill="#697c49"/>
<g id="petals" stroke="#a85348" stroke-width=".85"></g></g>
<g id="visitor" opacity="0"><g transform="rotate(24)"><g id="wings"></g><path d="M0 5V-16M0 -15Q-1 -24 -7 -26M0 -15Q1 -24 7 -26" stroke="#432716" stroke-width="2" fill="none"/></g></g>`
const leaves=[[140,475,-1,32,.94,.19],[89,437,-1,-28,.73,.23],[89,437,-1,41,.83,.29],[162,394,1,51,1.2,.38],[266,356,1,35,1,.43],[266,356,1,-27,.91,.47],[201,298,-1,24,.93,.54],[116,270,-1,-33,.8,.57],[116,270,-1,36,1.04,.61],[201,240,1,20,.94,.65]]
$('#leaves').innerHTML=leaves.map(([x,y,s,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><g class="leaf" style="animation-delay:-${i*.7}s"><use href="#blade"/></g></g>`).join('')
const petals=[]
for(let k=0;k<5;k++)for(let j=0;j<7-k;j++){
 const a=j*360/(7-k)+k*49
 petals.push({k,a,size:(1.14-k*.213)*(1+.055*Math.sin(a)),lean:Math.sin(a*Math.PI/180)})
}
$('#petals').innerHTML=petals.map(({k},i)=>`<g><path fill="url(#silk)" d="M0 4 C-29 -5 -74 -49 -62 -83 Q-59 -101 -34 -99 C-11 -102 -15 -119 15 -110 Q32 -99 49 -97 C83 -90 63 -31 0 4Z"/><path fill="#fff0d9" opacity=".61" d="M-60 -77 Q-47 -104 -15 -98 Q20 -117 48 -94 Q28 -101 3 -91 Q-42 -91 -60 -77"/><path d="M-43 -78 Q-48 -53 -6 -14M36 -80 Q48 -62 14 -22M-24 -85 Q-30 -60 -13 -38" stroke="#fff4d5" opacity=".48" fill="none"/></g>`).join('')
$('#wings').innerHTML=[-1,1].map(s=>`<g transform="scale(${s} 1)"><g class="wing"><path stroke="#452e24" stroke-width="3" fill="#f0a641" d="M0 -8C12 -50 53 -51 32 -19Q30 -14 22 -11C45 8 12 24 0 -8Z"/><path d="M0 -8L30 -35M0 -8L33 -21M0 -8L22 -11M0 -8L25 6" stroke="#603826"/><circle cx="31" cy="-31" r="3" fill="ivory"/></g></g>`).join('')
const read=k=>{try{return Number(sessionStorage.getItem(k))||0}catch{return 0}}
const save=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}}
const key='rg-growth-1'
let progress=clamp(read(key)),flown=read('rg-visit'),prev=-1
const stalk=all('#stalk path'),blades=all('#leaves use'),layers=all('#petals>g')
function draw(g){
 if(prev===g)return
 prev=g
 stalk.forEach((el,i)=>{el.style.strokeDasharray=1;el.style.strokeDashoffset=1-ease((g-(i===2?.2:0))/(i===2?.46:.71))})
 leaves.forEach(([x,y,s,a,size,start],i)=>{
 const t=ease((g-start)/.15),b=blades[i]
 b.setAttribute('transform','scale('+s*size*t+' '+size*t+')')
 b.style.fillOpacity=ease((t-.35)/.65)
 })
 const bud=ease((g-.65)/.13),open=ease((g-.78)/.22)
 $('#flower').setAttribute('transform','translate(193 212) scale('+bud+') translate(-193 -212)')
 story.style.setProperty('--pink',open*100+'%')
 petals.forEach(({k,a,size,lean},i)=>{
 const t=ease((open-k*.065)/.74),w=size*(.32+.68*t),h=size*(.59+.41*t)
 layers[i].setAttribute('transform','translate('+(193-9*open)+' '+(212-89*open)+') rotate('+(lean*12*(1-t)+(a>180?a-360:a)*t)+') scale('+w+' '+h+')')
 layers[i].style.fillOpacity=.28+.72*ease((g-.69)/.13)
 })
}
function butterfly(){
 flown=1;save('rg-visit',1)
 const b=$('#visitor')
 b.animate([[345,10,-22,0],[315,85,16,1],[245,42,-15,1],[219,85,0,1],[219,85,0,1],[137,41,-17,1],[75,95,20,1],[-35,-22,-15,0]].map(([x,y,r,opacity],i)=>({transform:'translate('+x+'px,'+y+'px) rotate('+r+'deg)',opacity,offset:[0,.13,.24,.34,.65,.76,.87,1][i],easing:'ease-in-out'})),{duration:5800})
}
function position(){
 const box=slot.getBoundingClientRect(),top=story.getBoundingClientRect().top,head=$('header').offsetHeight,v=innerHeight,w=document.documentElement.clientWidth
 // Open during the approach. The short sticky interval is for viewing the finished flower.
 const start=v*.24,finish=head+24,approach=Math.min(v*.31,300)
 const dist=scrollY+top-finish-approach-start
 const peak=.78*clamp((scrollY-start)/Math.max(1,dist))+.22*clamp((finish+approach-top)/approach)
 if(peak>progress){progress=peak;save(key,progress)}
 const roomBox=$("#rooms").getBoundingClientRect();svg.style.opacity=w<=950&&roomBox.top<v&&roomBox.bottom>v*.4?".12":"1"
 const rooted=progress>=.9999||reduced.matches
 draw(rooted?1:progress)
 const scale=Math.min(box.width/360,box.height/560)
 if(rooted){
 if(svg.parentNode!==slot)slot.append(svg)
 svg.style.transform='translate('+(box.width-360*scale)/2+'px,'+(box.height-560*scale)/2+'px) scale('+scale+')'
 if(!flown&&!reduced.matches&&box.top+box.height*.23>head&&box.top+box.height*.23<v)butterfly()
 return
 }
 if(svg.parentNode!==document.body)document.body.append(svg)
 const mobile=w<=950,f=ease(1-(top-finish)/(v*.62)),edge=Math.min(v*.68/560,w*(mobile?.19:.126)/360),s=edge+(scale-edge)*f
 const x=(w-edge*360*(mobile?.67:.93))*(1-f)+(box.left+(box.width-360*scale)/2)*f
 const y=(v-550*edge)*(1-f)+(box.top+(box.height-560*scale)/2)*f
 svg.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'
}
let queued=false
function update(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;position()})}}
for(const event of ['scroll','resize','pageshow'])addEventListener(event,update,{passive:true})
new ResizeObserver(update).observe(document.body)
reduced.addEventListener('change',update)
position()
})()
