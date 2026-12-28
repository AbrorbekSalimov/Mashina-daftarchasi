(()=>{
const css=document.createElement('style');
css.textContent=`
:root{--shadow:0 1px 2px #0001,0 10px 28px -14px #0004}
main{padding-bottom:170px}
h1{font-size:28px;font-weight:800}
.card{border-radius:20px;box-shadow:var(--shadow);padding:6px 18px}
.total{background:linear-gradient(135deg,#0b6e5a,#10343a);color:#fff;border:0;padding:24px}
.total span{color:#cfe9e2}.total b{font-size:40px;letter-spacing:-.03em}
#status .row{align-items:center}
#status .row b::after{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--acc);margin-left:10px}
#status .row b.bad::after{background:var(--bad)}
#status .row b.none{color:var(--mute);font-weight:500}#status .row b.none::after{background:var(--line)}
#trial,#trial2{display:inline-block;padding:6px 12px;border:1px solid var(--line);border-radius:99px;font-size:13px;color:var(--mute)}
input,select,button{border-radius:14px;min-height:48px;transition:transform .15s,border-color .15s,box-shadow .15s,background-color .15s}
input:focus,select:focus,button:focus-visible{outline:0;border-color:var(--acc);box-shadow:0 0 0 4px color-mix(in srgb,var(--acc) 25%,transparent)}
button:active{transform:scale(.97)}
.del{min-height:30px}nav button{border-radius:14px}
nav button[aria-current=page]{background:color-mix(in srgb,var(--acc) 14%,transparent)}
.chips{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px 0 4px}
.chips button{margin:0;font-size:13px;padding:8px 4px}
.chips button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--on)}
.big{font-size:17px;min-height:56px;margin:0 0 14px}
@media(hover:hover){
 .card{transition:transform .2s,box-shadow .2s,border-color .2s}
 #status.card:hover,.total:hover,#rows.card:hover{transform:translateY(-2px);box-shadow:0 18px 36px -18px #0007;border-color:var(--acc)}
 button:hover{border-color:var(--acc);transform:translateY(-1px)}
 .main:hover{box-shadow:0 10px 22px -10px var(--acc)}
}
section:not([hidden]){animation:in .25s ease}
@keyframes in{from{opacity:0;transform:translateY(8px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
document.head.append(css);
const words={add:['Xarajat yozish','Записать расход','Record expense'],type:['Nimaga sarfladingiz?','На что потратили?','What did you pay for?'],date:['Qachon?','Когда?','When?'],
at:['Spidometrda necha km?','Сколько км на спидометре?','Odometer reading, km'],cost:['Qancha to‘ladingiz? (so‘m)','Сколько заплатили? (сум)','How much? (UZS)'],
log:['Xarajatlarim','Мои расходы','My expenses'],every:['Moyni necha km da almashtirasiz?','Через сколько км меняете масло?','Change oil every (km)'],
empty:['Hali yozuv yo‘q. “Xarajat yozish”ni bosing.','Пока пусто. Нажмите «Записать расход».','Nothing yet. Tap “Record expense”.']};
for(const k in words)T[k]=words[k];
const go=name=>document.querySelector('[data-go='+name+']').click();
const make=(cls,fn)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.onclick=fn;return b};
const quick=make('main big',()=>go('add')),setup=make('big',()=>go('car'));
$('status').before(quick,setup);
const sel=$('type'),chips=document.createElement('div');chips.className='chips';
sel.parentElement.after(chips);
const label=sel.parentElement;label.style.paddingBottom='0';sel.hidden=true;
const base=render;
render=function(){
 base();
 document.querySelectorAll('#status b').forEach(b=>b.classList.toggle('none',b.textContent===t('none')));
 quick.textContent='+ '+t('add');
 setup.textContent=['Avval mashinangizni kiriting →','Сначала добавьте авто →','Set up your car first →'][d.lang];
 setup.hidden=!!d.km;
 chips.replaceChildren(...TYPES.map((x,n)=>{const b=make('',()=>{sel.selectedIndex=n;render()});b.textContent=x[d.lang];b.setAttribute('aria-pressed',sel.selectedIndex===n);return b}));
};
render();
})();
