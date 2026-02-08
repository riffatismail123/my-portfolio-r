"use client";


import { useEffect, useRef } from "react";


interface SilkProps {
speed?: number;
scale?: number;
noiseIntensity?: number;
color?: string;
rotation?: number;
}


export default function Silk({
speed = 4,
scale = 1,
noiseIntensity = 1,
color = "#00ffff",
rotation = 0,
}: SilkProps) {
const canvasRef = useRef<HTMLCanvasElement>(null);


useEffect(() => {
const canvas = canvasRef.current!;
const ctx = canvas.getContext("2d")!;


let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);
let t = 0;


const resize = () => {
width = canvas.width = window.innerWidth;
height = canvas.height = window.innerHeight;
};


window.addEventListener("resize", resize);


const draw = () => {
t += 0.005 * speed;
ctx.clearRect(0, 0, width, height);


for (let i = 0; i < 80 * scale; i++) {
const x = width * Math.sin(t + i) * noiseIntensity;
const y = height * Math.cos(t * 0.9 + i) * noiseIntensity;
ctx.beginPath();
ctx.arc(width / 2 + x, height / 2 + y, 2.5, 0, Math.PI * 2);
ctx.fillStyle = color;
ctx.fill();
}


requestAnimationFrame(draw);
};


draw();
return () => window.removeEventListener("resize", resize);
}, [speed, scale, noiseIntensity, color, rotation]);


return <canvas ref={canvasRef} className="absolute inset-0" />;
}