(()=>{
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
let ask=null;
const box=document.createElement('div'),btn=document.createElement('button'),x=document.createElement('button'),note=document.createElement('p');
box.style.cssText='position:fixed;left:12px;right:12px;bottom:80px;z-index:6;max-width:596px;margin:auto;padding:10px;background:var(--card);border:1px solid var(--line);border-radius:14px;display:flex;flex-wrap:wrap;gap:8px';
btn.className='main';btn.style.cssText='flex:1;width:auto;margin:0';x.style.cssText='width:auto;margin:0';x.textContent='✕';note.style.cssText='width:100%;margin:0;font-size:14px';note.hidden=true;
const lang=()=>['uz','ru','en'].indexOf(document.documentElement.lang);
const text=()=>{btn.textContent=['Ilovani o‘rnatish','Установить приложение','Install app'][Math.max(0,lang())]};
btn.onclick=async()=>{
if(ask){ask.prompt();await ask.userChoice;ask=null;return}
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),i=Math.max(0,lang());
note.textContent=ios?['Safari’da: Ulashish → “Bosh ekranga”.','В Safari: «Поделиться» → «На экран Домой».','In Safari: Share → Add to Home Screen.'][i]:['Chrome’da: ⋮ menyu → “Ilovani o‘rnatish” yoki “Bosh ekranga qo‘shish”.','В Chrome: меню ⋮ → «Установить приложение» или «Добавить на главный экран».','In Chrome: ⋮ menu → Install app or Add to Home screen.'][i];
note.hidden=false};
x.onclick=()=>box.remove();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
addEventListener('appinstalled',()=>box.remove());
new MutationObserver(text).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
text();box.append(btn,x,note);document.body.append(box);
})();
