import { getName, setName } from './storage.js';

// Регистрация service worker (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
  });
}

const greet = document.getElementById('greet');
const green = document.getElementById('btn-green');
const yellow = document.getElementById('btn-yellow');
const red = document.getElementById('btn-red');

let name = getName();
if(!name){
  name = prompt('Как тебя зовут?');
  if(name && name.trim()) setName(name.trim());
}
if(name) greet.textContent = `Привет, ${name}!`;

if(green) green.addEventListener('click', ()=> location.href = 'green.html');
if(yellow) yellow.addEventListener('click', ()=> location.href = 'yellow.html');
if(red) red.addEventListener('click', ()=> location.href = 'red.html');
