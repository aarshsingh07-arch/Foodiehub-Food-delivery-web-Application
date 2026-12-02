const R=[
{id:1,n:"Napoli Slice",cu:"Pizza, Italian",r:4.6,t:"25–30 min",fee:40,e:"🍕"},
{id:2,n:"Burger Barn",cu:"Burgers, Fries",r:4.4,t:"20–25 min",fee:30,e:"🍔"},
{id:3,n:"Masala Junction",cu:"North Indian",r:4.7,t:"30–40 min",fee:40,e:"🍛"},
{id:4,n:"Wok Express",cu:"Chinese",r:4.3,t:"25–35 min",fee:50,e:"🥡"},
{id:5,n:"Sweet Tooth",cu:"Desserts, Beverages",r:4.8,t:"15–25 min",fee:30,e:"🍰"}];
const F=[
[1,"Margherita","Tomato, mozzarella, basil","Pizza",249,4.5,"🍕"],[1,"Farmhouse","Capsicum, olives, onion","Pizza",329,4.4,"🍕"],[1,"Garlic bread","Toasted with herb butter","Pizza",129,4.2,"🥖"],[1,"Pasta alfredo","Creamy white sauce penne","Pizza",279,4.3,"🍝"],
[2,"Classic burger","Veg patty, lettuce, cheese","Burgers",149,4.3,"🍔"],[2,"Double cheese","Two patties, double cheese","Burgers",229,4.6,"🍔"],[2,"Peri fries","Crispy fries, peri seasoning","Burgers",99,4.1,"🍟"],[2,"Crispy wrap","Paneer tikka in a roll","Burgers",169,4.2,"🌯"],
[3,"Paneer butter masala","Rich tomato gravy","Indian",279,4.8,"🍛"],[3,"Dal makhani","Slow-cooked black lentils","Indian",229,4.7,"🥘"],[3,"Veg biryani","Fragrant basmati, raita","Indian",249,4.5,"🍚"],[3,"Butter naan","Soft tandoor bread","Indian",49,4.4,"🫓"],
[4,"Veg hakka noodles","Wok-tossed with greens","Chinese",189,4.3,"🍜"],[4,"Manchurian","Crisp veg balls, spicy gravy","Chinese",199,4.2,"🥡"],[4,"Fried rice","Garlic, spring onion","Chinese",179,4.1,"🍚"],[4,"Spring rolls","Six crunchy rolls","Chinese",139,4.0,"🥟"],
[5,"Chocolate brownie","Warm, with fudge","Desserts",119,4.8,"🍫"],[5,"Gulab jamun","Two pieces in syrup","Desserts",89,4.6,"🍡"],[5,"Ice cream sundae","Vanilla, nuts, sauce","Desserts",149,4.5,"🍨"],[5,"Mango lassi","Thick, chilled","Beverages",99,4.7,"🥭"],[5,"Cold coffee","Blended with ice cream","Beverages",129,4.4,"🥤"],[5,"Fresh lime soda","Sweet or salted","Beverages",69,4.2,"🍋"]
].map((a,i)=>({id:i+1,rid:a[0],n:a[1],d:a[2],c:a[3],p:a[4],r:a[5],e:a[6]}));
const CATS=["All","Pizza","Burgers","Indian","Chinese","Desserts","Beverages"];
const S={v:"home",rid:null,q:"",cat:"All",pr:"0",cart:{},order:null,err:{},f:{name:"",phone:"",addr:"",pay:"Cash on delivery"}};
try{const c=JSON.parse(localStorage.getItem("fh_cart")||"{}");if(c&&typeof c==="object")S.cart=c}catch(e){}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr=n=>"₹"+n;
function save(){try{localStorage.setItem("fh_cart",JSON.stringify(S.cart))}catch(e){}}
function go(v,rid){S.v=v;if(rid)S.rid=rid;if(v==="home"){S.q="";$("q").value="";S.cat="All";S.pr="0"}window.scrollTo(0,0);draw()}
function toast(m){const t=$("ts");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),1400)}
function add(id){S.cart[id]=(S.cart[id]||0)+1;save();toast("Added "+F[id-1].n);badge()}
function chg(id,d){S.cart[id]=(S.cart[id]||0)+d;if(S.cart[id]<1)S.cart[id]=1;save();draw()}
function del(id){delete S.cart[id];save();draw()}
function items(){return Object.keys(S.cart).map(k=>({...F[k-1],q:S.cart[k]})).filter(x=>x.id)}
function totals(){const it=items();const sub=it.reduce((s,x)=>s+x.p*x.q,0);const fee=it.length?Math.max(...[...new Set(it.map(x=>x.rid))].map(r=>R[r-1].fee)):0;return{sub,fee,tot:sub+fee,n:it.reduce((s,x)=>s+x.q,0)}}
function badge(){$("bd").textContent=totals().n}
function filt(list){const q=S.q.trim().toLowerCase();return list.filter(f=>(S.cat==="All"||f.c===S.cat)&&(!q||f.n.toLowerCase().includes(q))&&(S.pr==="0"||f.p<=+S.pr))}
function tools(){return`<div class="chips" role="group" aria-label="Category">${CATS.map(c=>`<button class="chip" aria-pressed="${S.cat===c}" onclick="S.cat='${c}';draw()">${c}</button>`).join("")}</div>
<div class="tools"><label for="pr" style="margin:0">Max price</label><select id="pr" onchange="S.pr=this.value;draw()">${[["0","Any"],["100","Up to ₹100"],["200","Up to ₹200"],["300","Up to ₹300"]].map(o=>`<option value="${o[0]}"${S.pr===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select>
<button class="btn g" onclick="S.cat='All';S.pr='0';S.q='';$('q').value='';draw()">Clear filters</button></div>`}
function foodCard(f){const r=R[f.rid-1];return`<article class="card"><div class="pic" aria-hidden="true">${f.e}</div><div class="cb"><h3>${f.n}</h3><div class="mut">${f.d}</div><div class="mut">${f.c} · ★ ${f.r} · ${r.n}</div><div class="row" style="margin-top:auto"><span class="price">${inr(f.p)}</span><button class="btn" onclick="add(${f.id})" aria-label="Add ${f.n} to cart">Add to cart</button></div></div></article>`}
function foodGrid(list){const l=filt(list);return l.length?`<div class="grid">${l.map(foodCard).join("")}</div>`:`<div class="empty">No dishes match your search. Try another word or clear the filters.</div>`}
function home(){return`<div class="hero"><div class="wrap"><div><h1>What are you craving tonight?</h1><p>Browse local kitchens, build your order and see the total before you commit.</p><button class="btn" onclick="document.getElementById('rest').scrollIntoView({behavior:'smooth'})">See restaurants</button></div><div class="plates" aria-hidden="true"><span>🍕</span><span>🍜</span><span>🍔</span><span>🍰</span></div></div></div>
<div class="wrap"><section id="rest"><h2>Restaurants near you</h2><div class="grid">${R.map(r=>`<article class="card"><div class="pic" aria-hidden="true">${r.e}</div><div class="cb"><h3>${r.n}</h3><div class="mut">${r.cu}</div><div class="mut">★ ${r.r} · ${r.t} · Delivery ${inr(r.fee)}</div><button class="btn p" style="margin-top:auto" onclick="go('menu',${r.id})">View menu</button></div></article>`).join("")}</div></section>
<section><h2>${S.q?"Search results":"Popular dishes"}</h2>${tools()}${foodGrid(S.q||S.cat!=="All"||S.pr!=="0"?F:[...F].sort((a,b)=>b.r-a.r).slice(0,8))}</section></div>`}
function menu(){const r=R[S.rid-1];return`<div class="wrap"><section><button class="back" onclick="go('home')">← All restaurants</button><h2>${r.n}</h2><p class="mut" style="margin-top:-8px">${r.cu} · ★ ${r.r} · ${r.t} · Delivery ${inr(r.fee)}</p>${tools()}${foodGrid(F.filter(f=>f.rid===r.id))}</section></div>`}
function cart(){const it=items(),t=totals();if(!it.length)return`<div class="wrap"><section><h2>Your cart</h2><div class="empty">Your cart is empty.<br><br><button class="btn" onclick="go('home')">Browse restaurants</button></div></section></div>`;
return`<div class="wrap"><section><button class="back" onclick="go('home')">← Keep browsing</button><h2>Your cart</h2><div class="two"><div class="panel">${it.map(x=>`<div class="line"><div class="e" aria-hidden="true">${x.e}</div><div><strong>${x.n}</strong><div class="mut">${inr(x.p)} each · ${R[x.rid-1].n}</div><button class="back" style="padding:2px 0;margin:0" onclick="del(${x.id})">Remove</button></div><div style="text-align:right"><div class="qty"><button onclick="chg(${x.id},-1)" aria-label="Decrease quantity">−</button><span aria-live="polite">${x.q}</span><button onclick="chg(${x.id},1)" aria-label="Increase quantity">+</button></div><div class="price" style="margin-top:6px">${inr(x.p*x.q)}</div></div></div>`).join("")}</div>${sum(t)}</div></section></div>`}
function sum(t,btn=1){return`<div class="panel"><h3 style="margin-bottom:8px">Order summary</h3><div class="t"><span>Subtotal</span><span>${inr(t.sub)}</span></div><div class="t"><span>Delivery</span><span>${inr(t.fee)}</span></div><div class="t b"><span>Total</span><span>${inr(t.tot)}</span></div>${btn?`<button class="btn" style="width:100%;margin-top:12px" onclick="go('checkout')">Go to checkout</button>`:""}</div>`}
function checkout(){const t=totals();if(!t.n){go('cart');return""}const f=S.f,e=S.err;
return`<div class="wrap"><section><button class="back" onclick="go('cart')">← Back to cart</button><h2>Checkout</h2><div class="two"><div class="panel"><h3>Delivery details</h3>
<label for="nm">Full name</label><input type="text" id="nm" value="${esc(f.name)}" autocomplete="name"><div class="er">${e.name||""}</div>
<label for="ph">Contact number</label><input type="tel" id="ph" value="${esc(f.phone)}" inputmode="numeric" autocomplete="tel" placeholder="10-digit mobile number"><div class="er">${e.phone||""}</div>
<label for="ad">Delivery address</label><textarea id="ad" rows="3" autocomplete="street-address">${esc(f.addr)}</textarea><div class="er">${e.addr||""}</div>
<label>Payment method (simulated)</label><div class="pay">${["Cash on delivery","UPI","Card"].map(p=>`<label><input type="radio" name="pay" value="${p}"${f.pay===p?" checked":""}> ${p}</label>`).join("")}</div>
<p class="mut">No real payment details are collected or stored.</p></div>
<div>${sum(t,0)}<button class="btn" style="width:100%" onclick="place()">Place order</button></div></div></section></div>`}
function place(){const f=S.f;f.name=$("nm").value.trim();f.phone=$("ph").value.replace(/[\s-]/g,"");f.addr=$("ad").value.trim();f.pay=(document.querySelector("input[name=pay]:checked")||{}).value||f.pay;
const e={};if(f.name.length<2)e.name="Enter your full name.";if(!/^[6-9]\d{9}$/.test(f.phone))e.phone="Enter a valid 10-digit mobile number.";if(f.addr.length<10)e.addr="Enter your full delivery address (at least 10 characters).";
S.err=e;if(Object.keys(e).length){draw();return}
const t=totals();S.order={id:"FH"+Date.now().toString().slice(-7),name:f.name,phone:f.phone,addr:f.addr,pay:f.pay,items:items(),t,status:"Confirmed"};
try{const o=JSON.parse(localStorage.getItem("fh_orders")||"[]");o.push(S.order);localStorage.setItem("fh_orders",JSON.stringify(o.slice(-10)))}catch(x){}
S.cart={};save();go("done")}
function done(){const o=S.order;if(!o){go('home');return""}
return`<div class="wrap"><section><div class="panel ok"><div class="big" aria-hidden="true">🎉</div><h2>Order confirmed</h2><p class="mut">Order ${o.id} · ${o.status} · This is a simulated order.</p></div>
<div class="two"><div class="panel"><h3>Items</h3>${o.items.map(x=>`<div class="t"><span>${x.q} × ${x.n}</span><span>${inr(x.p*x.q)}</span></div>`).join("")}<h3 style="margin-top:14px">Delivering to</h3><p style="margin:4px 0">${esc(o.name)} · ${esc(o.phone)}<br>${esc(o.addr)}</p><p class="mut">Payment: ${o.pay}</p></div>${sum(o.t,0)}</div>
<button class="btn" onclick="go('home')">Order something else</button></section></div>`}
function draw(){badge();const V={home,menu,cart,checkout,done};$("app").innerHTML=V[S.v]();const a=document.activeElement;if(a&&a.id==="q")return}
draw();
