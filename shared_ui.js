const H_P = String.fromCharCode(104,116,116,112,115,58,47,47);
let curLang = localStorage.getItem('ldp_lang') || 'ru';
let curIdx = 0;

const PH_RU = '<a class="ph-pill" href="tel:+74952970987">+7 495 297-09-87</a><a class="ph-pill" href="' + H_P + 'wa.me/79990592544" target="_blank">WhatsApp: +7 999 059-25-44</a><a class="ph-pill" href="' + H_P + 'wa.me/971553733867" target="_blank">Дубай: +971 55 373 38 67</a>';
const PH_EN = '<a class="ph-pill" href="tel:+971553733867">+971 55 373 38 67</a><a class="ph-pill" href="' + H_P + 'wa.me/971553733867" target="_blank">WhatsApp UAE: +971 55 373 38 67</a><a class="ph-pill" href="' + H_P + 'wa.me/79990592544" target="_blank">Russia: +7 999 059-25-44</a>';

function getCart(){ try{ return JSON.parse(localStorage.getItem('ldp_cart')||'[]'); }catch(e){ return []; } }
function saveCart(c){ localStorage.setItem('ldp_cart', JSON.stringify(c)); const n = c.reduce((s,i)=>s+(i.qty||1),0); document.querySelectorAll('#floatCartCnt,#cartCnt,#topCartCnt,.cart-cnt').forEach(el=>el.textContent=n); }
function openCart(){ openCartModal(); }
function closeCartModal(){ const m=document.getElementById('cartModal'); if(m) m.style.display='none'; }
function delCart(i){ const c=getCart(); c.splice(i,1); saveCart(c); openCartModal(); }

function openCartModal(){
  const ru = curLang==='ru', c = getCart(), box = document.getElementById('cartItemsBox'), tot = document.getElementById('cartTotalBox');
  if(!box) return;
  if(!c.length){ box.innerHTML='<p>'+(ru?'Корзина пока пуста.':'Your cart is empty.')+'</p>'; tot.textContent=''; document.getElementById('cartModal').style.display='flex'; return; }
  let sr=0, su=0, ls=[];
  box.innerHTML = c.map((it,i)=>{ const q=it.qty||1; sr+=(it.rub||0)*q; su+=(it.usd||0)*q; const nm=ru?it.t_ru:(it.t_en||it.t_ru); ls.push((i+1)+'. '+nm+' x'+q); return '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #e6f0f3;"><span>'+nm+' ×'+q+'</span><b>'+(ru?(it.rub*q).toLocaleString()+' ₽':'$'+(it.usd*q).toLocaleString())+' <button type="button" onclick="delCart('+i+')">✕</button></b></div>'; }).join('');
  tot.textContent = ru ? ('Итого: '+sr.toLocaleString()+' ₽ (~$'+su.toLocaleString()+')') : ('Total: $'+su.toLocaleString()+' (~'+sr.toLocaleString()+' RUB)');
  const m = (ru?'Заказ luxdubaiparts.com:\n':'Order luxdubaiparts.com:\n')+ls.join('\n')+'\n'+tot.textContent;
  document.getElementById('cartWaLink').href = H_P+'wa.me/'+(ru?'79990592544':'971553733867')+'?text='+encodeURIComponent(m);
  document.getElementById('cartTgLink').href = H_P+'t.me/share/url?url='+encodeURIComponent(H_P+'luxdubaiparts.com')+'&text='+encodeURIComponent(m);
  document.getElementById('cartModal').style.display='flex';
}

function addPartToCart(id,tr,te,rub,usd,img){
  const c=getCart(), f=c.find(x=>String(x.id)===String(id));
  if(f) f.qty=(f.qty||1)+1; else c.push({id:id,t_ru:tr,t_en:te,rub:rub,usd:usd,img:img,qty:1});
  saveCart(c);
  const b=document.getElementById('addCartBtn');
  if(b){ b.style.background='#17803d'; b.textContent=(curLang==='ru'?'✓ В корзине (':'✓ In Cart (')+c.reduce((s,i)=>s+(i.qty||1),0)+')'; }
}

function setSlide(i){ if(typeof PART_IMGS==='undefined'||!PART_IMGS.length)return; curIdx=(i+PART_IMGS.length)%PART_IMGS.length; document.getElementById('mainPartImg').src=PART_IMGS[curIdx]; const lb=document.getElementById('ldpLbImg'); if(lb)lb.src=PART_IMGS[curIdx]; const c=document.getElementById('galCnt'); if(c)c.textContent=(curIdx+1)+' / '+PART_IMGS.length; document.querySelectorAll('.gal-th').forEach((e,k)=>e.classList.toggle('active',k===curIdx)); }
function stepSlide(d){ setSlide(curIdx+d); }
function openLb(){ if(typeof PART_IMGS==='undefined'||!PART_IMGS.length)return; document.getElementById('ldpLbImg').src=PART_IMGS[curIdx]; document.getElementById('ldpLb').style.display='flex'; }
function closeLb(){ const lb=document.getElementById('ldpLb'); if(lb)lb.style.display='none'; }
document.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft')stepSlide(-1); if(e.key==='ArrowRight')stepSlide(1); if(e.key==='Escape'){closeLb();closeCartModal();} });

function syncLinks(){
  const wa=document.getElementById('directWaBtn'), tg=document.getElementById('directTgBtn');
  if(!wa || !tg) return;
  const ru=curLang==='ru', ph=ru?'79990592544':'971553733867';
  let t=ru?'Здравствуйте! Запрос с luxdubaiparts.com':'Hello! Inquiry from luxdubaiparts.com';
  const ct=document.getElementById('cType'), wn=document.getElementById('wName'), kn=document.getElementById('kName');
  if(ct){ t=(ru?'Расчёт доставки: ':'Shipping quote: ')+ct.options[ct.selectedIndex].text+', '+(document.getElementById('cCity')?.value||''); }
  else if(wn){ t='B2B: '+wn.value+' | '+(document.getElementById('wPhone')?.value||'')+' | '+(document.getElementById('wList')?.value||''); }
  else if(kn){ t='Вопрос от '+kn.value+': '+(document.getElementById('kMsg')?.value||''); }
  wa.href=H_P+'wa.me/'+ph+'?text='+encodeURIComponent(t);
  tg.href=H_P+'t.me/share/url?url='+encodeURIComponent(H_P+'luxdubaiparts.com')+'&text='+encodeURIComponent(t);
}

function calcShip(){ const s=document.getElementById('cType'), r=document.getElementById('cRes'); if(s&&r){ const u=Math.round(parseInt(s.value||'15',10)*14); r.textContent=(curLang==='ru'?'Ориентировочно: ~$':'Estimated: ~$')+u+(curLang==='ru'?' USD (5–8 дней)':' USD (5–8 days)'); } syncLinks(); }


function fixStaticBilingual(ru){
  document.querySelectorAll('a').forEach(a => {
    const t = a.textContent.trim();
    if(t === 'Доставка и оплата' || t === 'Delivery & Payment') a.textContent = ru ? 'Доставка и оплата' : 'Delivery & Payment';
    if(t === 'Опт и СТО' || t === 'Wholesale & B2B') a.textContent = ru ? 'Опт и СТО' : 'Wholesale & B2B';
    if(t === 'Контакты' || t === 'Contacts') a.textContent = ru ? 'Контакты' : 'Contacts';
  });
  document.querySelectorAll('footer *').forEach(el => {
    if(el.children.length === 0){
      const t = el.textContent.trim();
      if(t.startsWith('Каталог по маркам') || t === 'Catalog by Brand'){
        el.textContent = ru ? 'Каталог по маркам' : 'Catalog by Brand';
      }
    }
  });
  const fsub = document.querySelector('.f-sub, .footer-sub, .f-tag');
  const txtRu = 'Прямые поставки люксовых автозапчастей из ОАЭ по всему миру • Dubai, UAE';
  const txtEn = 'Direct supply of luxury auto parts from UAE worldwide • Dubai, UAE';
  if(fsub){ fsub.textContent = ru ? txtRu : txtEn; }
  else {
    const f = document.querySelector('footer');
    if(f && !document.getElementById('ldpFooterTag')){
      const d = document.createElement('div');
      d.id = 'ldpFooterTag';
      d.style.cssText = 'font-size:13px;font-weight:700;color:#2c3e44;margin-top:8px;';
      d.textContent = ru ? txtRu : txtEn;
      const logoBox = f.querySelector('a, .logo, .f-logo');
      if(logoBox && logoBox.parentElement) logoBox.parentElement.appendChild(d);
    } else if(document.getElementById('ldpFooterTag')){
      document.getElementById('ldpFooterTag').textContent = ru ? txtRu : txtEn;
    }
  }
}

function applyLang(){
  const ru = curLang==='ru';
  document.querySelectorAll('.ph-slot').forEach(el => el.innerHTML = ru ? PH_RU : PH_EN);
  document.querySelectorAll('[data-ru]').forEach(e=>{ const v=ru?e.getAttribute('data-ru'):e.getAttribute('data-en'); if(v!==null)e.innerHTML=v; });
  document.querySelectorAll('[data-ru-ph]').forEach(e=>{ e.placeholder=ru?e.getAttribute('data-ru-ph'):e.getAttribute('data-en-ph'); });
  document.querySelectorAll('.lang,.lang-btn,#langBtn').forEach(lb=>lb.textContent=ru?'EN / USD':'RU / RUB');
  fixStaticBilingual(ru); calcShip(); saveCart(getCart());
}
function toggleLang(){ curLang=curLang==='ru'?'en':'ru'; localStorage.setItem('ldp_lang',curLang); applyLang(); }
document.addEventListener('input',syncLinks); document.addEventListener('change',syncLinks);
document.addEventListener('DOMContentLoaded',applyLang); applyLang();
