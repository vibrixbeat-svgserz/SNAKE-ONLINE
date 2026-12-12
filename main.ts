import * as THREE from 'three';
import './style.css';
declare global { interface Window { Telegram?: any } }
const tg = window.Telegram?.WebApp; tg?.ready?.(); tg?.expand?.();
const canvas = document.querySelector<HTMLCanvasElement>('#game')!;
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true; renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene(); scene.fog=new THREE.FogExp2(0x090a18,.018);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,300);
camera.position.set(0,27,28); camera.lookAt(0,0,0);
scene.add(new THREE.HemisphereLight(0x9b8cff,0x171326,2));
const key=new THREE.PointLight(0x9a6cff,90,90);key.position.set(0,15,0);scene.add(key);
const gold=new THREE.PointLight(0xf2c879,30,70);gold.position.set(-15,8,8);scene.add(gold);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0x101126,metalness:.25,roughness:.72}));floor.rotation.x=-Math.PI/2;floor.position.y=-.45;scene.add(floor);
const grid=new THREE.GridHelper(100,50,0x6543aa,0x242044);grid.position.y=-.42;scene.add(grid);
for(let i=0;i<34;i++){const a=i/34*Math.PI*2;const p=new THREE.Mesh(new THREE.TorusGeometry(16+i*.48,.025,5,160),new THREE.MeshBasicMaterial({color:i%2?0x6544c7:0xcca0ff,transparent:true,opacity:.23}));p.rotation.x=Math.PI/2;p.position.y=-.25+i*.001;scene.add(p)}
const mat=new THREE.MeshStandardMaterial({color:0x9d6cff,emissive:0x5828cc,emissiveIntensity:1.7,metalness:.55,roughness:.25});
const headMat=new THREE.MeshStandardMaterial({color:0xe5ccff,emissive:0x8a52ff,emissiveIntensity:2,metalness:.3,roughness:.2});
let snake:THREE.Mesh[]=[];let points:THREE.Vector3[]=[];let target=new THREE.Vector3(0,0,0);let angle=0;let playing=false;let score=0;
function addSegment(pos:THREE.Vector3,head=false){const m=new THREE.Mesh(new THREE.SphereGeometry(head?.72:.55,18,14),head?headMat:mat);m.position.copy(pos);m.scale.z=1.12;scene.add(m);snake.push(m)}
for(let i=0;i<18;i++){const p=new THREE.Vector3(-i*.72,0,0);points.push(p);addSegment(p,i===0)}
const foodMat=new THREE.MeshStandardMaterial({color:0xf2c879,emissive:0xffa72c,emissiveIntensity:2.4});
const foods:THREE.Mesh[]=[];for(let i=0;i<22;i++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry(.32,1),foodMat);f.position.set((Math.random()-.5)*30,0,(Math.random()-.5)*30);scene.add(f);foods.push(f)}
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}addEventListener('resize',resize);
function steer(x:number,y:number){const rect=canvas.getBoundingClientRect();const dx=x-rect.width/2,dy=y-rect.height/2;angle=Math.atan2(dx,dy)}
canvas.addEventListener('pointermove',e=>{if(playing)steer(e.clientX,e.clientY)});
canvas.addEventListener('pointerdown',e=>{if(playing)steer(e.clientX,e.clientY)});
let last=0;function animate(t:number){requestAnimationFrame(animate);const dt=Math.min((t-last)/1000,.04);last=t;foods.forEach((f,i)=>{f.rotation.y+=dt;f.position.y=.18+Math.sin(t*.002+i)*.12});
if(playing){const h=points[0];angle+=(Math.atan2(Math.sin(angle-Math.atan2(h.x-target.x,h.z-target.z)),Math.cos(angle-Math.atan2(h.x-target.x,h.z-target.z))))*.0;const next=new THREE.Vector3(h.x+Math.sin(angle)*dt*8,0,h.z+Math.cos(angle)*dt*8);points.unshift(next);points.pop();snake.forEach((s,i)=>{s.position.lerp(points[Math.min(i*2,points.length-1)],.35);if(i===0)s.rotation.y=angle});camera.position.lerp(new THREE.Vector3(h.x,27,h.z+28),dt*1.4);camera.lookAt(h.x,0,h.z);foods.forEach(f=>{if(f.position.distanceTo(h)<1.05){f.position.set((Math.random()-.5)*34,0,(Math.random()-.5)*34);score+=10;document.querySelector('#score')!.textContent=String(score)}})}
renderer.render(scene,camera)}requestAnimationFrame(animate);
const overlay=document.querySelector('#overlay')!;document.querySelector('#play')!.addEventListener('click',()=>{const name=(document.querySelector<HTMLInputElement>('#nickname')!.value||'PLAYER').trim().slice(0,18);document.querySelector('#playerName')!.textContent=name.toUpperCase();overlay.classList.add('hidden');playing=true;tg?.HapticFeedback?.impactOccurred?.('medium');});
const panel=document.querySelector('#panel')!,content=document.querySelector('#panelContent')!;
document.querySelectorAll<HTMLButtonElement>('[data-panel]').forEach(b=>b.onclick=()=>{const p=b.dataset.panel;let html='';if(p==='shop')html='<h2>NEON VAULT</h2><p>Косметический магазин. Покупки за Stars будут доступны после настройки Telegram Bot Token.</p><ul><li>Violet Phantom — Epic</li><li>Solar Dragon — Legendary</li><li>Cosmic Emperor — Mythic</li></ul>';if(p==='rank')html='<h2>SEASON RANK</h2><p>Рейтинг сезона. Победители определяются сервером после завершения сезона.</p><ol><li>Champion — Legendary reward</li><li>Runner-up — Epic reward</li><li>Top 10 — Rare reward</li></ol>';if(p==='profile')html='<h2>PLAYER PROFILE</h2><p>Уровень 1 • Новичок арены</p><p>Счёт текущего матча: '+score+'</p>';content.innerHTML=html;panel.classList.remove('hidden')});
document.querySelector('#closePanel')!.addEventListener('click',()=>panel.classList.add('hidden'));
