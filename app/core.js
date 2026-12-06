/* ===== icons ===== */
const ICONS={
vid:'<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9.500v5l4.500-2.500z" fill="currentColor"/>',
mcq:'<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.700 2.200c-.8.500-1.200 1-1.200 1.800M12 16.500v.01"/>',
home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
test:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="m9 12 2 2 4-4"/>',
chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-5.5 8-5.5s6.500 1.500 8 5.500"/>',
play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
pause:'<path d="M8 5v14M16 5v14"/>',
cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
live:'<circle cx="12" cy="12" r="3"/><path d="M6.5 6.5a8 8 0 0 0 0 11M17.5 6.5a8 8 0 0 1 0 11"/>',
bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
note:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
fire:'<path d="M12 3c1 4 5 5.500 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.500 1 2 2 2 0-3-1-5 1-8z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 2h-15z"/><path d="M10 21h4"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
check:'<path d="m5 12.500 4.500 4.500L19 7"/>',
close:'<path d="M6 6l12 12M18 6 6 18"/>',
star:'<path d="m12 3 2.800 5.700 6.200.9-4.500 4.400 1.100 6.200L12 17.200 6.400 20.200l1.100-6.200L3 9.600l6.200-.9z"/>',
trophy:'<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 14v4M8 21h8"/>',
download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
bookmark:'<path d="M6 3h12v18l-6-4.500L6 21z"/>',
pay:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 11h18"/>',
wifi:'<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r=".8"/>',
ask:'<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8.500v3M12 13.500v.01"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
send:'<path d="M4 12 20 4l-5 16-3-7z"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2s0-2 1.500-2h2a3 3 0 0 0 3-3c0-5-4-11-8-11z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.500" r="1"/><circle cx="16" cy="10" r="1"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 1-1 1.700M12 17v.01"/>',
doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>',
logout:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
crop:'<path d="M6 2v16h16M2 6h16v16"/>',
list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
msg:'<path d="M4 5h16v11H9l-5 4z"/>',
shield:'<path d="M12 3 5 6v6c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6z"/>',
phone:'<rect x="7" y="2.500" width="10" height="19" rx="3"/><path d="M11 18.500h2"/>',
retry:'<path d="M4 12a8 8 0 1 0 3-6.200M4 4v5h5"/>',
cloud:'<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.500 3.500 0 0 1-.5 7z"/><path d="m4 4 16 16"/>',
box:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 12h18M9 7V4h6v3"/>',
sparkle:'<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
medal:'<circle cx="12" cy="9" r="5"/><path d="M8.500 13 7 21l5-3 5 3-1.500-8"/>',
users:'<circle cx="9" cy="8" r="3.500"/><path d="M2 20c1-3.500 3.500-5 7-5s6 1.500 7 5M16 5a3 3 0 0 1 0 6M18 15c2 .5 3.500 2 4 5"/>',
};
const I=(n)=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const SPRITE=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</svg>`;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

/* ===== building blocks ===== */
const sb=()=>`<div class="st"><span>${bn('9:41')}</span><span>${bn(87)}%</span></div>`;
const NAVS=['home','vid','mcq','chart','user'];
const navbar=on=>on==null?'':`<nav class="nav">${NAVS.map((n,i)=>`<a class="${i===on?'on':''}">${I(n)}</a>`).join('')}</nav>`;
/* phone: nav = tab index or null */
const PH=(body,nav=null,extra='')=>`<div class="phone" data-pal="lite">${sb()}<div class="scr ${nav==null?'':'nv'}">${body}</div>${extra}${navbar(nav)}</div>`;
const TB=(t,{back=true,r=''}={})=>`<div class="tb">${back?`<span class="ib">${I('back')}</span>`:''}<div class="t">${t}</div>${r}</div>`;
const IB=(n,dot)=>`<span class="ib">${I(n)}${dot?'<i class="dot"></i>':''}</span>`;
const BTN=(t,i='',cls='')=>`<div class="btn ${cls}">${t}${i?I(i):''}</div>`;
const CHIP=(t,on)=>`<span class="chip ${on?'on':''}">${t}</span>`;
const BAR=p=>`<div class="bar"><i style="width:${p}%"></i></div>`;
const RING=(size,w,p,inner)=>{const r=(size-w)/2,L=2*Math.PI*r;return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--track)" stroke-width="${w}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--ring)" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-p)}"/></svg><div class="c">${inner}</div></div>`};
const TH=(s=52,i='play')=>`<div class="thumb" style="width:${s}px;height:${s}px">${I(i)}</div>`;
const ICO=(n,c='')=>`<span class="ico ${c}">${I(n)}</span>`;
/* list row: icon, title, sub, right */
const ROW=(i,t,s='',r='',c='')=>`<div class="row">${ICO(i,c)}<div class="sp"><div class="bd s15">${t}</div>${s?`<div class="mu s13">${s}</div>`:''}</div>${r}</div>`;
const FIELD=(i,t,f)=>`<div class="field ${f?'f':''}">${i?`<span class="bl">${I(i)}</span>`:''}<span class="sp">${t}</span></div>`;
const OPT=(t,s='',on=false,lead='')=>`<div class="opt ${on?'on':''}">${lead}<div class="sp"><div class="n bd s17">${t}</div>${s?`<div class="mu s13">${s}</div>`:''}</div><span class="radio"></span></div>`;
const KEYS=()=>`<div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<b>${bn(n)}</b>`).join('')}<b></b><b>০</b><b>${I('back')}</b></div>`;
const SHEET=h=>`<div class="sheet">${h}</div>`;
const SCRIM=`<div style="position:absolute;inset:0;background:rgba(5,10,30,.5);z-index:3"></div>`;
const STATE=(ic,cls,t,s,btn)=>`<div class="col" style="height:100%;justify-content:center;gap:14px;padding:0 10px"><div class="big ${cls}">${I(ic)}</div><div class="tc s20 bd">${t}</div><div class="tc mu s15">${s}</div>${btn?`<div class="mt8">${btn}</div>`:''}</div>`;

/* ===== registry ===== */
const MODS=[];
const mod=(id,title,ic,list)=>MODS.push({id,title,ic,list});

/* ===== v2 helpers: YouTube-style video thumbs, landscape phone ===== */
const GR=['linear-gradient(135deg,#013289,#4D7CFF)','linear-gradient(135deg,#7A1A0F,#D23A26)','linear-gradient(135deg,#0B2A6B,#1B8A8F)','linear-gradient(135deg,#3A2A8F,#6E97FF)','linear-gradient(135deg,#8A5A00,#FFC933)','linear-gradient(135deg,#0C1330,#2F5BFF)'];
/* thumbnail: label big, small dur chip, optional progress, optional playing mark */
const VT=(label,k,dur,w,h,prog=0,badge='')=>`<div style="position:relative;width:${w};height:${h};border-radius:12px;overflow:hidden;background:${GR[k%GR.length]};flex:none;color:#fff"><div style="position:absolute;left:8px;top:6px;font-weight:700;font-size:${typeof w==='string'&&w.includes('%')?22:16}px;line-height:1.1;text-shadow:0 2px 6px rgba(0,0,0,.35);max-width:78%">${label}</div><div style="position:absolute;right:8px;bottom:12px;opacity:.9;font-size:20px">${I('play')}</div>${dur?`<span style="position:absolute;right:5px;bottom:5px;background:rgba(0,0,0,.72);border-radius:5px;padding:0 5px;font-size:11.5px;font-weight:700">${bn(dur)}</span>`:''}${badge}${prog?`<i style="position:absolute;left:0;bottom:0;height:3.5px;width:${prog}%;background:#FF4B3A"></i>`:''}</div>`;
const PHL=(body)=>`<div class="phone ls" data-pal="lite">${body}</div>`;
const chap=[
 ['১','তথ্য ও যোগাযোগ প্রযুক্তি: বাংলাদেশ প্রেক্ষিত',19,100,'ICT'],
 ['২','ডেটা কমিউনিকেশন ও নেটওয়ার্কিং',12,100,'নেটওয়ার্ক'],
 ['৩','সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস',17,100,'বাইনারি'],
 ['৪','ওয়েব ডিজাইন পরিচিতি ও HTML',13,62,'HTML'],
 ['৫','প্রোগ্রামিং ভাষা',5,0,'কোড'],
 ['৬','ডেটাবেজ ম্যানেজমেন্ট সিস্টেম',13,0,'ডেটাবেজ']];
const vids=[['HTML কী ও কেন?','৭:৪০',100],['ট্যাগ ও অ্যাট্রিবিউট','১২:১০',100],['হেডিং ও প্যারাগ্রাফ','৯:৩০',100],['লিস্ট তৈরি','১০:০৫',100],['টেবিল তৈরি','১৪:২০',62],['ইমেজ ও লিংক','১১:৪৫',0],['ফর্ম তৈরি','১৩:১০',0],['অধ্যায় রিভিশন','১৮:০০',0]];
const days=[['শ',40],['র',70],['সো',55],['ম',90],['বু',60],['বৃ',69],['শু',0]];
