/* ===== v9: easy quiz — pick topics, choose a kind, start ===== */
const renM=(mod,old,nw,fn)=>{const l=MODS.find(m=>m.id===mod).list;const i=l.findIndex(x=>x[0]===old);l[i]=[nw,fn]};
const CB=(s)=>`<span class="cb ${s||''}">${s==='on'?I('check'):s==='part'?'<i></i>':''}</span>`;
const SEL=(t,on)=>`<div class="tabs"><b class="${on===0?'on':''}">${t[0]}</b><b class="${on===1?'on':''}">${t[1]}</b>${t[2]?`<b class="${on===2?'on':''}">${t[2]}</b>`:''}</div>`;
const T4=[['HTML কী ও কেন?',24,'on'],['ট্যাগ ও অ্যাট্রিবিউট',32,'on'],['হেডিং ও প্যারাগ্রাফ',28,'on'],['লিংক ও ছবি',30,''],['লিস্ট ও টেবিল',26,'']];
const BAR_B=(l,btn)=>`<div class="card fx g12" style="position:absolute;left:14px;right:14px;bottom:20px;padding:10px 12px 10px 16px"><div class="sp">${l}</div>${btn}</div>`;

/* 1. home: four kinds, nothing else to learn */
renM('mcq','MCQ হোম','MCQ হোম',()=>PH(`${TB('MCQ',{back:false,r:IB('search')})}
<div class="card fx g12" style="padding:12px 14px">${RING(84,9,.68,`<b class="s20">${bn(68)}</b>`)}<div class="sp"><b class="s17">প্রস্তুতি ${bn(68)}%</b><div class="mu s13">${bn(640)}টি সমাধান · সঠিক ${bn(82)}%</div></div><span class="ib">${I('chart')}</span></div>
<div class="bd s17 mt16" style="margin-bottom:8px">কুইজ দাও</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${[['sparkle','ঝটপট','১০টি, যেকোনো টপিক',''],['list','টপিক ধরে','নিজে বাছো','y'],['retry','ভুল থেকে',bn(24)+'টি বাকি','r'],['clock','পরীক্ষার মতো','সময় ধরে','g']].map(x=>`<div class="card" style="padding:14px 12px">${ICO(x[0],x[3])}<b class="s17" style="display:block;margin-top:8px">${x[1]}</b><div class="mu s13">${x[2]}</div></div>`).join('')}</div>
<div class="fx g8 mt16">${[['clock','ইতিহাস'],['flag','দুর্বল টপিক'],['close','ভুল ও বাদ']].map(x=>`<div class="sp card tc" style="padding:10px 4px"><span class="bl" style="display:block;margin-bottom:2px">${I(x[0])}</span><b class="s13">${x[1]}</b></div>`).join('')}</div>`,2));

/* 2. choose topics: tick a chapter or open it and tick topics */
renM('mcq','টপিক গুরু','টপিক বাছো',()=>PH(`${TB('টপিক বাছো')}
<div class="mu s13" style="margin:-4px 0 8px">অধ্যায়ে টিক দিলে সব টপিক, খুলে দিলে নিজে বাছাই</div>
${chap.map((c,k)=>k===3?`<div class="card mt8" style="padding:6px 12px 4px"><div class="fx g12" style="padding:6px 0">${CB('part')}<div class="sp"><b class="s15" style="line-height:1.2;display:block">অধ্যায় ${c[0]} · ${c[1].slice(0,20)}</b><div class="mu s12">${bn(3)}/${bn(5)} টপিক</div></div><span class="mu">${I('arrow')}</span></div>${T4.map(t=>`<div class="fx g12" style="padding:8px 0 8px 4px;border-top:1px solid var(--bd)">${CB(t[2])}<div class="sp s15">${t[0]}</div><span class="mu s12">${bn(t[1])}টি</span></div>`).join('')}</div>`:`<div class="card fx g12 mt8" style="padding:9px 12px">${CB(k<2?'on':'')}<div class="sp"><b class="s15" style="line-height:1.2;display:block">অধ্যায় ${c[0]} · ${c[1].slice(0,20)}</b><div class="mu s12">${bn(c[2])}টি টপিক</div></div><span class="mu">${I('arrow')}</span></div>`).join('')}
${BAR_B(`<b class="s15">${bn(5)} টপিক</b><div class="mu s12">${bn(2)} অধ্যায় + ${bn(3)} টপিক · ${bn(420)}টি প্রশ্ন</div>`,BTN('পরের','arrow','sm'))}`));

/* 3. set up: count, when to see answers, timer */
renM('mcq','কুইজ মাস্টার','কুইজ ঠিক করো',()=>PH(`${TB('কুইজ ঠিক করো')}
<div class="card" style="padding:12px 14px"><div class="fx"><b class="s15 sp">বাছা টপিক</b><span class="bl s13 bd">বদলাও</span></div><div class="fx g6 mt8" style="flex-wrap:wrap">${CHIP('অধ্যায় ১',1)}${CHIP('অধ্যায় ২',1)}${CHIP('HTML কী ও কেন?',1)}${CHIP('ট্যাগ ও অ্যাট্রিবিউট',1)}${CHIP('হেডিং ও প্যারাগ্রাফ',1)}</div></div>
<div class="bd s15 mt16" style="margin-bottom:8px">কয়টি প্রশ্ন</div><div class="fx g8">${[10,20,30,50].map((n,k)=>`<div class="sp tc card bd s17" style="padding:12px 2px;${k===1?'border-color:var(--b);color:var(--b)':''}">${bn(n)}</div>`).join('')}</div>
<div class="bd s15 mt16" style="margin-bottom:8px">উত্তর কখন দেখবে</div>${SEL(['সাথে সাথে','শেষে'],0)}
<div class="bd s15 mt16" style="margin-bottom:8px">সময়</div>${SEL(['ছাড়া','১০ মিনিট','২০ মিনিট'],2)}
<div style="position:absolute;left:16px;right:16px;bottom:22px">${BTN('কুইজ শুরু','arrow')}</div>`));

/* 4. question, answers shown at the end */
insertAfter('mcq','প্রশ্ন (সাথে সাথে উত্তর)','প্রশ্ন (শেষে উত্তর)',()=>PH(`${QH(7,20,35,'১৪:২০')}<div class="s20 bd mt8" style="line-height:1.35;margin-bottom:14px">HTML-এ বড় হেডিং কোন ট্যাগে হয়?</div>${OP('ক &lt;h6&gt;','')}${OP('খ &lt;p&gt;','')}${OP('গ &lt;h1&gt;','on')}${OP('ঘ &lt;b&gt;','')}<div style="position:absolute;left:16px;right:16px;bottom:22px" class="fx g8"><div style="width:62px">${BTN('','flag','gh')}</div>${BTN('পরের','arrow')}</div>`));

/* 5. submit sheet: show the quiz behind the dim layer, not a blank page */
renM('mcq','জমা নিশ্চিত','জমা নিশ্চিত',()=>PH(`${QH(18,20,90,'১:১০')}<div class="s20 bd mt8" style="line-height:1.35;margin-bottom:14px">HTML-এ বড় হেডিং কোন ট্যাগে হয়?</div>${OP('ক &lt;h6&gt;','')}${OP('খ &lt;p&gt;','')}${OP('গ &lt;h1&gt;','on')}${OP('ঘ &lt;b&gt;','')}${SCRIM}${SHEET(`<div class="big y" style="width:72px;height:72px;font-size:34px">${I('flag')}</div><div class="tc s20 bd mt12">জমা দেবে?</div><div class="tc mu s15 mt4">${bn(18)}টি উত্তর, ${bn(2)}টি বাকি</div><div class="fx g8 mt16">${BTN('ফিরে যাই','','gh')}${BTN('জমা দাও','check')}</div>`)}`));
