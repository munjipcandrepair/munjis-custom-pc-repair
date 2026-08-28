const products = [
  {id:1,cat:"pc",icon:"🖥️",tag:"GAMING PC",name:"Munjis Gaming PC",desc:"A powerful starter gaming build. Customize to your budget.",price:899},
  {id:2,cat:"pc",icon:"🎮",tag:"PERFORMANCE",name:"Munjis Performance PC",desc:"More horsepower for gaming, streaming, and content creation.",price:1299},
  {id:3,cat:"pc",icon:"⚡",tag:"HIGH END",name:"Munjis Beast PC",desc:"High-performance custom system for demanding games and workloads.",price:1999},
  {id:4,cat:"pc",icon:"🧊",tag:"CUSTOM BUILD",name:"Build To Order",desc:"Tell us your budget and goals and we'll spec a system.",price:0},
  {id:5,cat:"part",icon:"🧠",tag:"PROCESSOR",name:"CPU / Processor",desc:"Upgrade your system with a current-generation processor.",price:0},
  {id:6,cat:"part",icon:"🎨",tag:"GRAPHICS",name:"Graphics Card / GPU",desc:"Graphics upgrades for gaming and creative workloads.",price:0},
  {id:7,cat:"part",icon:"💾",tag:"STORAGE",name:"SSD Storage",desc:"Fast storage upgrades for your PC.",price:0},
  {id:8,cat:"part",icon:"🧩",tag:"MEMORY",name:"RAM / Memory",desc:"Add memory for smoother multitasking and gaming.",price:0},
  {id:9,cat:"electronics",icon:"🖥️",tag:"MONITOR",name:"Gaming Monitor",desc:"High-refresh displays for a smoother gaming experience.",price:0},
  {id:10,cat:"electronics",icon:"⌨️",tag:"PERIPHERAL",name:"Gaming Keyboard",desc:"Responsive keyboard for gaming and everyday use.",price:0},
  {id:11,cat:"electronics",icon:"🖱️",tag:"PERIPHERAL",name:"Gaming Mouse",desc:"Precision mouse for gaming and productivity.",price:0},
  {id:12,cat:"electronics",icon:"🎧",tag:"AUDIO",name:"Gaming Headset",desc:"Headset for games, calls, and entertainment.",price:0}
];

let cart = JSON.parse(localStorage.getItem("munjisCart") || "[]");

function renderProducts() {
  const groups = {pc:"pcProducts",part:"partProducts",electronics:"electronicsProducts"};
  Object.entries(groups).forEach(([cat,id]) => {
    document.getElementById(id).innerHTML = products.filter(p=>p.cat===cat).map(p => `
      <article class="product">
        <div class="product-image">${p.icon}</div>
        <div class="product-body">
          <div class="tag">${p.tag}</div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="price-row">
            <span class="price">${p.price ? "$"+p.price.toLocaleString() : "CONTACT US"}</span>
            <button class="add" onclick="addToCart(${p.id})">${p.price ? "ADD +" : "REQUEST"}</button>
          </div>
        </div>
      </article>`).join("");
  });
}

function addToCart(id) {
  const p = products.find(x=>x.id===id);
  if (!p) return;
  if (!p.price) {
    window.location.href="#contact";
    return;
  }
  cart.push(p);
  saveCart();
  openCart();
}

function saveCart(){localStorage.setItem("munjisCart",JSON.stringify(cart));renderCart()}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.length;
  const box=document.getElementById("cartItems");
  if(!cart.length){box.innerHTML='<p style="color:#8e98a5">Your cart is empty.</p>';document.getElementById("cartTotal").textContent="0.00";return}
  box.innerHTML=cart.map((p,i)=>`<div class="cart-item"><div><strong>${p.name}</strong><br><small>$${p.price.toLocaleString()}</small></div><button class="remove" onclick="removeItem(${i})">Remove</button></div>`).join("");
  document.getElementById("cartTotal").textContent=cart.reduce((s,p)=>s+p.price,0).toFixed(2);
}
function removeItem(i){cart.splice(i,1);saveCart()}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show")}

document.getElementById("cartBtn").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
document.getElementById("overlay").onclick=closeCart;
document.getElementById("checkoutBtn").onclick=()=>{
  if(!cart.length){alert("Your cart is empty.");return}
  const items=cart.map(p=>`${p.name} - $${p.price}`).join("%0D%0A");
  window.location.href=`mailto:YOUR-EMAIL@example.com?subject=Munjis%20Purchase%20Request&body=I%20would%20like%20to%20purchase:%0D%0A${items}%0D%0A%0D%0ATotal:%20$${cart.reduce((s,p)=>s+p.price,0).toFixed(2)}`;
};

document.getElementById("repairForm").addEventListener("submit",e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const body=`Name: ${f.get("name")}%0D%0AEmail: ${f.get("email")}%0D%0APhone: ${f.get("phone")}%0D%0ADevice: ${f.get("device")}%0D%0A%0D%0AProblem:%0D%0A${f.get("problem")}`;
  window.location.href=`mailto:YOUR-EMAIL@example.com?subject=Munjis%20Repair%20Request&body=${body}`;
});

document.querySelector(".menu-toggle").onclick=()=>document.querySelector(".nav").classList.toggle("open");
renderProducts();renderCart();
