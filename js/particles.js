// Floating dots behind the page
(function(){

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

const container = document.getElementById("particles-bg")

const canvas = document.createElement("canvas")
const ctx = canvas.getContext("2d")

container.appendChild(canvas)

let particles=[]
const particleCount=70

function resize(){
canvas.width=window.innerWidth
canvas.height=window.innerHeight
}

window.addEventListener("resize",resize)
resize()

function createParticles(){

particles=[]

for(let i=0;i<particleCount;i++){

particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
vx:(Math.random()-0.5)*0.6,
vy:(Math.random()-0.5)*0.6,
size:Math.random()*2+1
})

}

}

createParticles()

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

p.x+=p.vx
p.y+=p.vy

if(p.x<0||p.x>canvas.width)p.vx*=-1
if(p.y<0||p.y>canvas.height)p.vy*=-1

ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)
ctx.fillStyle="rgba(120,180,255,0.7)"
ctx.fill()

})

requestAnimationFrame(draw)

}

draw()

})()
