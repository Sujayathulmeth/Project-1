const KEY="velora_warm_demo_cart";
const money=n=>"LKR "+Number(n).toLocaleString("en-LK");
const readCart=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}};
const saveCart=c=>{localStorage.setItem(KEY,JSON.stringify(c));updateCount();renderCart()};
function updateCount(){const n=readCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll("[data-count]").forEach(el=>el.textContent=n)}
function toast(message){const el=document.querySelector(".toast");if(!el)return;el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1900)}
function openCart(){document.querySelector(".cart-overlay")?.classList.add("open");document.body.style.overflow="hidden";renderCart()}
function closeCart(){document.querySelector(".cart-overlay")?.classList.remove("open");document.body.style.overflow=""}
function renderCart(){const root=document.querySelector("[data-cart-items]");if(!root)return;const cart=readCart();root.innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><img src="${x.image}" alt=""><div><strong>${x.name}</strong><small>${x.variant} · QTY ${x.qty}</small><br><button data-remove="${x.id}|${x.variant}">REMOVE</button></div><strong>${money(x.price*x.qty)}</strong></div>`).join(""):'<div class="empty">YOUR BAG IS EMPTY<br><br><a class="btn" href="shop.html">EXPLORE THE COLLECTION</a></div>';const sub=document.querySelector("[data-subtotal]");if(sub)sub.textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0))}
function addProduct(item){const c=readCart();const old=c.find(x=>x.id===item.id&&x.variant===item.variant);if(old)old.qty+=item.qty;else c.push(item);saveCart(c);openCart();toast("ADDED TO YOUR BAG")}
document.addEventListener("click",e=>{
 if(e.target.closest("[data-open-cart]")){openCart();return}
 if(e.target.closest("[data-close-cart]")){closeCart();return}
 if(e.target.closest("[data-menu]")){document.querySelector(".mobile")?.classList.toggle("open");return}
 const add=e.target.closest("[data-add]");if(add){addProduct(JSON.parse(add.dataset.add));return}
 const rem=e.target.closest("[data-remove]");if(rem){const [id,v]=rem.dataset.remove.split("|");saveCart(readCart().filter(x=>!(x.id===id&&x.variant===v)));return}
 const acc=e.target.closest("[data-acc]");if(acc){acc.parentElement.classList.toggle("open");return}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
document.addEventListener("DOMContentLoaded",()=>{
 updateCount();renderCart();
 document.querySelector(".cart-overlay")?.addEventListener("click",e=>{if(e.target.classList.contains("cart-overlay"))closeCart()});
 document.querySelectorAll("[data-variant]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-variant]").forEach(x=>x.classList.remove("active"));b.classList.add("active");const t=document.querySelector("[data-selected]");if(t)t.textContent=b.dataset.variant;const m=document.querySelector("[data-main-image]");if(m&&b.dataset.image)m.src=b.dataset.image}));
 document.querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>{const m=document.querySelector("[data-main-image]");if(m)m.src=b.dataset.gallery}));
 const qty=document.querySelector("[data-qty]");document.querySelectorAll("[data-step]").forEach(b=>b.addEventListener("click",()=>{if(qty)qty.textContent=Math.max(1,Math.min(10,Number(qty.textContent)+Number(b.dataset.step)))}));
 document.querySelector("[data-detail-add]")?.addEventListener("click",()=>{const v=document.querySelector("[data-variant].active")?.dataset.variant||"CHALK";const q=Number(qty?.textContent||1);const img=v==="GRAPHITE"?"https://www.beeco.com.au/cdn/shop/products/BeysisWaterBottleonPlinth-Terracotta.jpg?v=1715907365&width=663":v==="STONE"?"https://beigemumcollective.com/cdn/shop/files/BF9F7C21-CEA8-4535-B401-45F2C3BE8C9A.jpg?v=1740984680&width=1946":"https://getmontigo.com/cdn/shop/files/MT_Stone_-_Sand_Stone.png?v=1716380337&width=1200";addProduct({id:"form-01",name:"FORM 01 / INSULATED BOTTLE",variant:v,qty:q,price:8900,image:img})});
 document.querySelectorAll("[data-news]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const input=f.querySelector("input");const msg=f.querySelector(".msg");if(input.checkValidity()){msg.textContent="THANK YOU — THIS DEMO SIGN-UP IS WORKING.";input.value=""}else input.reportValidity()}));
});
// Persistent VELORA light/dark mode.
(function(){
 const key="velora_theme";
 function apply(theme){
  document.documentElement.dataset.theme=theme;
  document.querySelectorAll("[data-theme-toggle]").forEach(b=>{
   b.setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode");
   b.setAttribute("title",theme==="dark"?"Switch to light mode":"Switch to dark mode");
  });
 }
 apply(localStorage.getItem(key)==="dark"?"dark":"light");
 document.addEventListener("click",e=>{
  if(!e.target.closest("[data-theme-toggle]"))return;
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  apply(next);localStorage.setItem(key,next);
 });
})();
