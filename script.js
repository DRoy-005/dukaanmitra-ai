const STORE_KEY = "dukaanmitra_v1";
const $ = (id) => document.getElementById(id);
const money = (n) => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(n)||0);
const todayKey = () => new Date().toISOString().slice(0,10);
const dateTime = (iso) => new Date(iso).toLocaleString("en-IN",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});
const uid = () => "p" + Math.random().toString(36).slice(2,10);
const seed = () => {
  const products = [
    {id:"p-rice",name:"Basmati Rice",buy:40,sell:50,qty:28,threshold:5,emoji:"🌾"},
    {id:"p-oil",name:"Sunflower Oil",buy:112,sell:135,qty:4,threshold:5,emoji:"🫙"},
    {id:"p-sugar",name:"Sugar",buy:38,sell:45,qty:32,threshold:5,emoji:"🍚"},
    {id:"p-tea",name:"Assam Tea",buy:165,sell:210,qty:2,threshold:5,emoji:"🍵"},
    {id:"p-soap",name:"Bathing Soap",buy:26,sell:35,qty:46,threshold:8,emoji:"🧼"},
    {id:"p-dal",name:"Toor Dal",buy:92,sell:115,qty:18,threshold:5,emoji:"🫘"},
    {id:"p-biscuit",name:"Glucose Biscuits",buy:8,sell:10,qty:0,threshold:5,emoji:"🍪"}
  ];
  const now = new Date();
  const daysAgo = (d,h=11,m=20) => {const x=new Date(now);x.setDate(x.getDate()-d);x.setHours(h,m,0,0);return x.toISOString();};
  const sales = [
    {id:uid(),productId:"p-rice",product:"Basmati Rice",qty:5,price:50,buy:40,total:250,profit:50,date:daysAgo(0,9,35)},
    {id:uid(),productId:"p-soap",product:"Bathing Soap",qty:4,price:35,buy:26,total:140,profit:36,date:daysAgo(0,10,12)},
    {id:uid(),productId:"p-sugar",product:"Sugar",qty:3,price:45,buy:38,total:135,profit:21,date:daysAgo(1,16,10)},
    {id:uid(),productId:"p-dal",product:"Toor Dal",qty:2,price:115,buy:92,total:230,profit:46,date:daysAgo(2,12,5)},
    {id:uid(),productId:"p-tea",product:"Assam Tea",qty:1,price:210,buy:165,total:210,profit:45,date:daysAgo(3,13,25)},
    {id:uid(),productId:"p-rice",product:"Basmati Rice",qty:4,price:50,buy:40,total:200,profit:40,date:daysAgo(4,11,40)}
  ];
  return {products,sales};
};
let db;
try { db = JSON.parse(localStorage.getItem(STORE_KEY)) || seed(); } catch { db=seed(); }
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(db));}
function stockStatus(p){return p.qty<=0?"out":p.qty<=p.threshold?"low":"healthy";}
function sum(arr,key){return arr.reduce((a,x)=>a+(Number(x[key])||0),0);}
function todaysSales(){return db.sales.filter(s=>s.date.slice(0,10)===todayKey());}
function render(){
  renderOverview();renderInventory();renderSales();$("inventoryNavCount").textContent=db.products.length;
}
function renderOverview(){
  const today=todaysSales(), weekStart=new Date();weekStart.setDate(weekStart.getDate()-6);weekStart.setHours(0,0,0,0);
  $("todayRevenue").textContent=money(sum(today,"total"));$("todayProfit").textContent=money(sum(today,"profit"));
  $("productCount").textContent=db.products.length;$("lowStockCount").textContent=db.products.filter(p=>stockStatus(p)==="low").length;
  const low=db.products.filter(p=>stockStatus(p)==="low").length,out=db.products.filter(p=>stockStatus(p)==="out").length,healthy=db.products.length-low-out;
  $("healthyCount").textContent=healthy;$("ringLowCount").textContent=low;$("outCount").textContent=out;
  const pct=db.products.length?Math.round(healthy/db.products.length*100):0;$("healthyPercent").textContent=pct+"%";
  const lowPct=db.products.length?low/db.products.length*100:0,outPct=db.products.length?out/db.products.length*100:0;
  $("stockRing").style.background=`conic-gradient(#27945b 0 ${pct}%,#e8a04b ${pct}% ${pct+lowPct}%,#e16c62 ${pct+lowPct}% 100%)`;
  $("stockTip").textContent=out?`${out} product${out>1?"s are":" is"} out of stock. Consider restocking soon.`:low?`${low} product${low>1?"s are":" is"} running low. Check your inventory.`:"Your inventory is looking good.";
  const week=db.sales.filter(s=>new Date(s.date)>=weekStart);$("weekRevenue").textContent=money(sum(week,"total"));
  const dayLabels=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],now=new Date(),vals=[];
  for(let i=6;i>=0;i--){const d=new Date(now);d.setDate(d.getDate()-i);const key=d.toISOString().slice(0,10);vals.push(db.sales.filter(s=>s.date.slice(0,10)===key).reduce((a,s)=>a+s.total,0));}
  const max=Math.max(...vals,1);$("salesChart").innerHTML=vals.map((v,i)=>`<div class="chart-bar" style="height:${Math.max(4,v/max*100)}%" data-value="${money(v)}"></div>`).join("");
  $("chartDays")?.remove();
  const recent=[...db.sales].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,4);
  $("recentSalesBody").innerHTML=recent.length?recent.map(s=>`<tr><td><div class="product-cell"><span class="product-thumb">${emojiFor(s.productId)}</span>${escapeHtml(s.product)}</div></td><td>${dateTime(s.date)}</td><td>${s.qty}</td><td><strong>${money(s.total)}</strong></td><td><span class="status-pill">Completed</span></td></tr>`).join(""):`<tr><td colspan="5" class="muted">No transactions yet. Record your first sale.</td></tr>`;
}
function emojiFor(id){return db.products.find(p=>p.id===id)?.emoji||"🛍️";}
function renderInventory(){
  const q=($("inventorySearch")?.value||"").toLowerCase(),filter=$("stockFilter")?.value||"all";
  const rows=db.products.filter(p=>p.name.toLowerCase().includes(q)&&(filter==="all"||stockStatus(p)===filter));
  $("inventoryResultCount").textContent=`${rows.length} product${rows.length===1?"":"s"}`;
  $("inventoryEmpty").classList.toggle("hidden",rows.length!==0);
  $("inventoryBody").innerHTML=rows.map(p=>{const status=stockStatus(p);return `<tr><td><div class="product-cell"><span class="product-thumb">${p.emoji||"🛍️"}</span>${escapeHtml(p.name)}</div></td><td>${money(p.sell)}</td><td>${money(p.buy)}</td><td><strong>${p.qty}</strong> units</td><td class="profit-text">${money(p.sell-p.buy)}</td><td><span class="status-pill ${status}">${status==="out"?"Out of stock":status==="low"?"Low stock":"Healthy"}</span></td><td><div class="row-actions"><button class="row-action" data-edit="${p.id}">Edit</button><button class="row-action" data-delete="${p.id}">Delete</button></div></td></tr>`}).join("");
}
function renderSales(){
  $("totalTransactions").textContent=db.sales.length;$("allRevenue").textContent=money(sum(db.sales,"total"));$("allProfit").textContent=money(sum(db.sales,"profit"));
  const q=($("salesSearch")?.value||"").toLowerCase(),rows=[...db.sales].filter(s=>s.product.toLowerCase().includes(q)).sort((a,b)=>new Date(b.date)-new Date(a.date));
  $("salesEmpty").classList.toggle("hidden",rows.length!==0);
  $("salesBody").innerHTML=rows.map(s=>`<tr><td>${escapeHtml(s.product)}</td><td>${dateTime(s.date)}</td><td>${s.qty}</td><td>${money(s.price)}</td><td><strong>${money(s.total)}</strong></td><td class="profit-text">${money(s.profit)}</td></tr>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600);}
function showPage(name){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));$("breadcrumbTitle").textContent=({overview:"Overview",inventory:"Inventory",sales:"Sales",assistant:"AI Assistant"})[name];$("sidebar").classList.remove("open");if(name==="assistant")$("chatInput").focus();}
function openModal(id){$(id).classList.remove("hidden");}
function closeModal(id){$(id).classList.add("hidden");}
function resetProductForm(){ $("productForm").reset();$("productId").value="";$("productThreshold").value=5;$("productModalTitle").textContent="Add a product";}
function openProduct(id){
  resetProductForm();const p=db.products.find(x=>x.id===id);
  if(p){$("productModalTitle").textContent="Edit product";$("productId").value=p.id;$("productName").value=p.name;$("sellingPrice").value=p.sell;$("buyingPrice").value=p.buy;$("productQty").value=p.qty;$("productThreshold").value=p.threshold;}
  openModal("productModal");$("productName").focus();
}
function populateSaleProducts(){
  const available=db.products.filter(p=>p.qty>0);$("saleProduct").innerHTML=available.map(p=>`<option value="${p.id}">${escapeHtml(p.name)} — ${p.qty} available</option>`).join("");
  if(!available.length)$("saleProduct").innerHTML='<option value="">No products in stock</option>';
  updateSalePreview();
}
function updateSalePreview(){
  const p=db.products.find(x=>x.id===$("saleProduct").value),qty=Number($("saleQty").value)||0;
  if(p){$("salePrice").value=$("salePrice").dataset.touched==="1"?$("salePrice").value:p.sell;$("saleTotalPreview").textContent=money(qty*(Number($("salePrice").value)||0));$("saleStockHint").textContent=`Available stock: ${p.qty} units`;}
  else{$("saleTotalPreview").textContent=money(0);$("saleStockHint").textContent="No products available. Add stock first.";}
}
function openSale(){populateSaleProducts();$("saleQty").value=1;$("salePrice").dataset.touched="";const p=db.products.find(x=>x.id===$("saleProduct").value);if(p)$("salePrice").value=p.sell;updateSalePreview();openModal("saleModal");}
function addMessage(text,who){const wrap=document.createElement("div");wrap.className=`message-row ${who==="user"?"user-row":"bot-row"}`;if(who==="bot"){const av=document.createElement("div");av.className="bot-avatar";av.textContent="✳";wrap.append(av);}const bubble=document.createElement("div");bubble.className="message-bubble";const p=document.createElement("p");p.textContent=text;bubble.append(p);const small=document.createElement("small");small.textContent="Just now";bubble.append(small);wrap.append(bubble);$("chatMessages").append(wrap);$("chatMessages").scrollTop=$("chatMessages").scrollHeight;}
function assistantAnswer(q){
  const t=q.toLowerCase(),today=todaysSales(),rev=sum(today,"total"),profit=sum(today,"profit");
  if(/today|आज|আজ|earn|revenue|sale|বিক্রি|कमाई|कितना/.test(t))return `Today's recorded sales are ${money(rev)} across ${today.length} transaction${today.length===1?"":"s"}. Your estimated gross profit is ${money(profit)}. Keep recording each sale to keep this number up to date.`;
  if(/profit|profitable|लाभ|মুনাফা|margin/.test(t)){const best=[...db.products].sort((a,b)=>(b.sell-b.buy)-(a.sell-a.buy))[0];if(!best)return "Add products with their buying and selling prices, and I'll calculate which one gives you the highest profit per unit.";return `${best.name} currently gives the highest estimated profit per unit: ${money(best.sell-best.buy)} (${money(best.sell)} selling price minus ${money(best.buy)} buying price). This is a per-unit estimate, before other shop expenses.`;}
  if(/restock|stock|low|खरीद|স্টক|कम/.test(t)){const needs=db.products.filter(p=>stockStatus(p)!=="healthy");if(!needs.length)return "Good news! All your listed products are above their low-stock thresholds. Keep checking stock as sales come in.";return `These products need attention: ${needs.map(p=>`${p.name} (${p.qty} left${p.qty===0?", out of stock":""})`).join(", ")}. Consider checking supplier prices and restocking the most frequently sold items first.`;}
  if(/best.?sell|popular|most sold|বেশি বিক্রি/.test(t)){const totals={};db.sales.forEach(s=>totals[s.product]=(totals[s.product]||0)+s.qty);const best=Object.entries(totals).sort((a,b)=>b[1]-a[1])[0];return best?`${best[0]} is your best-selling product in the recorded transactions, with ${best[1]} units sold. Keep an eye on its stock so you don't miss a sale.`:"There aren't enough sales recorded yet to identify a best-selling product. Record a few sales and ask me again.";}
  if(/total|overall|all time|कुल|মোট/.test(t))return `Across all ${db.sales.length} recorded transactions, your revenue is ${money(sum(db.sales,"total"))} and estimated gross profit is ${money(sum(db.sales,"profit"))}. These figures use the purchase prices saved for each sale.`;
  if(/hello|hi|namaste|নমস্কার|नमस्ते/.test(t))return "Namaste! 🙏 I can help with sales, profit, best-selling products and stock alerts. What would you like to know?";
  return "I can help you understand your shop's numbers. Try asking: “How much did I earn today?”, “Which product is most profitable?”, “What should I restock?”, or “What sells the most?”";
}
$("productForm").addEventListener("submit",e=>{e.preventDefault();const id=$("productId").value||uid(),existing=db.products.find(p=>p.id===id);const p={id,name:$("productName").value.trim(),sell:Number($("sellingPrice").value),buy:Number($("buyingPrice").value),qty:Number($("productQty").value),threshold:Number($("productThreshold").value),emoji:existing?.emoji||"🛍️"};if(existing)Object.assign(existing,p);else db.products.push(p);save();render();closeModal("productModal");toast(existing?"Product updated":"Product added to inventory");});
$("saleForm").addEventListener("submit",e=>{e.preventDefault();const p=db.products.find(x=>x.id===$("saleProduct").value),qty=Number($("saleQty").value),price=Number($("salePrice").value);if(!p)return toast("Add available stock before recording a sale.");if(qty<1||qty>p.qty)return toast(`Only ${p.qty} units are available.`);if(price<0)return toast("Enter a valid selling price.");const total=qty*price,profit=qty*(price-p.buy);db.sales.push({id:uid(),productId:p.id,product:p.name,qty,price,buy:p.buy,total,profit,date:new Date().toISOString()});p.qty-=qty;save();render();closeModal("saleModal");toast("Sale recorded and stock updated!");});
$("saleProduct").addEventListener("change",()=>{$("salePrice").dataset.touched="";const p=db.products.find(x=>x.id===$("saleProduct").value);if(p)$("salePrice").value=p.sell;updateSalePreview();});
$("saleQty").addEventListener("input",updateSalePreview);$("salePrice").addEventListener("input",()=>{$("salePrice").dataset.touched="1";updateSalePreview();});
$("inventorySearch").addEventListener("input",renderInventory);$("stockFilter").addEventListener("change",renderInventory);$("salesSearch").addEventListener("input",renderSales);
document.addEventListener("click",e=>{
  const nav=e.target.closest("[data-page]");if(nav)showPage(nav.dataset.page);
  const go=e.target.closest("[data-goto]");if(go)showPage(go.dataset.goto);
  if(e.target.closest("[data-open-sale]"))openSale();
  const close=e.target.closest("[data-close]");if(close)closeModal(close.dataset.close);
  const edit=e.target.closest("[data-edit]");if(edit)openProduct(edit.dataset.edit);
  const del=e.target.closest("[data-delete]");if(del){const p=db.products.find(x=>x.id===del.dataset.delete);if(p&&confirm(`Delete ${p.name} from inventory? Existing sales records will remain.`)){db.products=db.products.filter(x=>x.id!==p.id);save();render();toast("Product deleted");}}
  const question=e.target.closest("[data-question]");if(question)ask(question.dataset.question);
  if(e.target.classList.contains("modal-backdrop"))e.target.classList.add("hidden");
});
$("addProductButton").addEventListener("click",()=>openProduct());
$("menuButton").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("resetButton").addEventListener("click",()=>{if(confirm("Reset all shop data to the original demo data?")){db=seed();save();render();toast("Demo data restored");}});
function ask(q){addMessage(q,"user");const answer=assistantAnswer(q);setTimeout(()=>addMessage(answer,"bot"),180);}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();const q=$("chatInput").value.trim();if(!q)return;$("chatInput").value="";ask(q);});
$("languageSelect").addEventListener("change",e=>{const lang=e.target.value;const labels={en:{overview:"Overview",inventory:"Inventory",sales:"Sales",assistant:"AI Assistant"},hi:{overview:"अवलोकन",inventory:"स्टॉक",sales:"बिक्री",assistant:"AI सहायक"},bn:{overview:"সংক্ষিপ্ত বিবরণ",inventory:"পণ্য মজুত",sales:"বিক্রয়",assistant:"AI সহায়ক"}};document.querySelectorAll(".nav-item").forEach(b=>{const s=labels[lang][b.dataset.page];if(s)b.querySelector("span").textContent=s;});$("breadcrumbTitle").textContent=labels[lang][document.querySelector(".nav-item.active")?.dataset.page||"overview"];toast(lang==="hi"?"भाषा बदली गई":lang==="bn"?"ভাষা পরিবর্তন হয়েছে":"Language changed");});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal-backdrop").forEach(m=>m.classList.add("hidden"));});
render();
