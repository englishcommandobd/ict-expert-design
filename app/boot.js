document.body.insertAdjacentHTML('afterbegin',SPRITE);
let n=0;
document.getElementById('app').innerHTML=MODS.map(m=>{n+=m.list.length;return `<section class="mod" id="m-${m.id}"><h2>${m.title}<span>${bn(m.list.length)}টি</span></h2><div class="grid">${m.list.map(s=>`<div class="dev ${s[0].includes('আড়াআড়ি')?'ls':''}">${s[1]()}<p class="cap">${s[0]}</p></div>`).join('')}</div></section>`}).join('');
document.getElementById('jump').innerHTML=MODS.map(m=>`<a href="#m-${m.id}">${m.title}</a>`).join('')+`<a style="background:#FFC933">মোট ${bn(n)}</a>`;
document.getElementById('pal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('.phone').forEach(p=>p.dataset.pal=b.dataset.v);[...b.parentNode.children].forEach(x=>x.setAttribute('aria-pressed',x===b))});
window.TOTAL=n;
(()=>{const m=new URLSearchParams(location.search).get('m');if(m){document.querySelectorAll('.mod').forEach(x=>{if(x.id!=='m-'+m)x.style.display='none'})}})();
