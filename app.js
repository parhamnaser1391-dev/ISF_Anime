const ADMIN_EMAIL="parhamnaser1391@gmail.com";
const titles=[
{name:"عنوان نمونه ۱",genre:"اکشن",year:"۲۰۲۶",symbol:"炎",a:"#642c68",b:"#d45a70",type:"سریال"},
{name:"عنوان نمونه ۲",genre:"ماجراجویی",year:"۲۰۲۵",symbol:"冒",a:"#174d69",b:"#5d9cc0",type:"سریال"},
{name:"عنوان نمونه ۳",genre:"فانتزی",year:"۲۰۲۴",symbol:"夢",a:"#44306c",b:"#9c6ac5",type:"سریال"},
{name:"عنوان نمونه ۴",genre:"درام",year:"۲۰۲۶",symbol:"月",a:"#30394f",b:"#82719b",type:"فیلم"},
{name:"عنوان نمونه ۵",genre:"اکشن",year:"۲۰۲۳",symbol:"剣",a:"#71372f",b:"#cf754e",type:"سریال"},
{name:"عنوان نمونه ۶",genre:"فانتزی",year:"۲۰۲۵",symbol:"星",a:"#1d5660",b:"#657dc2",type:"سریال"},
{name:"عنوان نمونه ۷",genre:"ماجراجویی",year:"۲۰۲۴",symbol:"旅",a:"#365343",b:"#a2a05c",type:"فیلم"},
{name:"عنوان نمونه ۸",genre:"درام",year:"۲۰۲۳",symbol:"花",a:"#713653",b:"#bd7795",type:"سریال"},
{name:"عنوان نمونه ۹",genre:"علمی‌تخیلی",year:"۲۰۲۶",symbol:"電",a:"#263a70",b:"#5b9baf",type:"سریال"},
{name:"عنوان نمونه ۱۰",genre:"اکشن",year:"۲۰۲۲",symbol:"龍",a:"#5a332b",b:"#b86b39",type:"فیلم"}
];
let active="همه";
const grid=document.querySelector("#animeGrid"),search=document.querySelector("#search"),topSearch=document.querySelector("#topSearch");
function render(){const q=(search.value||topSearch.value).trim().toLowerCase();grid.innerHTML="";const filtered=titles.filter(x=>(active==="همه"||x.genre===active)&&x.name.toLowerCase().includes(q));filtered.forEach(x=>{const el=document.createElement("article");el.className="anime-card";el.innerHTML=`<div class="poster" style="--a:${x.a};--b:${x.b}"><span class="poster-badge">${x.type}</span><span class="poster-symbol">${x.symbol}</span></div><div class="anime-info"><h3>${x.name}</h3><div class="anime-meta"><span>${x.genre}</span><span>${x.year}</span></div><p>اطلاعات و قسمت‌ها به‌زودی</p></div>`;grid.append(el)});if(!filtered.length)grid.innerHTML='<p class="empty">نتیجه‌ای پیدا نشد.</p>'}
render();
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");active=b.dataset.filter;render()}));
search.addEventListener("input",()=>{topSearch.value=search.value;render()});topSearch.addEventListener("input",()=>{search.value=topSearch.value;render();document.querySelector("#catalog").scrollIntoView({behavior:"smooth"})});
const modal=document.querySelector("#modal"),email=document.querySelector("#email");
function openModal(title){document.querySelector("#modalTitle").textContent=title;email.value=ADMIN_EMAIL;document.querySelector("#modalMsg").textContent="";modal.classList.remove("hidden")}
document.querySelector("#loginBtn").onclick=()=>openModal("ورود به حساب");document.querySelector("#closeModal").onclick=()=>modal.classList.add("hidden");modal.onclick=e=>{if(e.target===modal)modal.classList.add("hidden")};
document.querySelectorAll(".subscribe").forEach(b=>b.onclick=()=>openModal("اشتراک "+b.dataset.plan));
document.querySelector("#demoSubmit").onclick=()=>{document.querySelector("#modalMsg").textContent=email.value.trim().toLowerCase()===ADMIN_EMAIL?"ایمیل مدیر وارد شده؛ ورود امن مدیر هنوز فعال نشده است.":"ورود واقعی هنوز به سامانه حساب کاربری متصل نشده است."};