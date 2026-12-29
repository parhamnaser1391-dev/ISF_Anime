const ADMIN_EMAIL="parhamnaser1391@gmail.com";
const titles=[
{name:"عنوان نمونه ۱",genre:"اکشن",year:"۲۰۲۶",symbol:"炎",tone:"#9b3f36"},
{name:"عنوان نمونه ۲",genre:"ماجراجویی",year:"۲۰۲۵",symbol:"冒",tone:"#315a68"},
{name:"عنوان نمونه ۳",genre:"فانتزی",year:"۲۰۲۴",symbol:"夢",tone:"#625078"},
{name:"عنوان نمونه ۴",genre:"درام",year:"۲۰۲۶",symbol:"月",tone:"#54505d"},
{name:"عنوان نمونه ۵",genre:"اکشن",year:"۲۰۲۳",symbol:"剣",tone:"#a45b3f"},
{name:"عنوان نمونه ۶",genre:"فانتزی",year:"۲۰۲۵",symbol:"星",tone:"#466d70"},
{name:"عنوان نمونه ۷",genre:"ماجراجویی",year:"۲۰۲۴",symbol:"旅",tone:"#68734d"},
{name:"عنوان نمونه ۸",genre:"درام",year:"۲۰۲۳",symbol:"花",tone:"#985d70"}
];
let active="همه";const grid=document.querySelector("#animeGrid");
function render(){const q=document.querySelector("#search").value.trim().toLowerCase();grid.innerHTML="";titles.filter(x=>(active==="همه"||x.genre===active)&&x.name.toLowerCase().includes(q)).forEach((x,i)=>{const el=document.createElement("article");el.className="anime-card";el.innerHTML=`<div class="poster" style="--tone:${x.tone}"><span>${x.symbol}</span></div><div class="card-meta"><span>COLLECTION / 0${i+1}</span><span>${x.year}</span></div><div class="card-info"><h3>${x.name}</h3><p>${x.genre} · معرفی به‌زودی</p></div><span class="card-arrow">↖</span>`;grid.append(el)})}
render();document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");active=b.dataset.filter;render()});document.querySelector("#search").oninput=render;
const modal=document.querySelector("#modal"),email=document.querySelector("#email");
function openModal(title){document.querySelector("#modalTitle").textContent=title;email.value=ADMIN_EMAIL;document.querySelector("#modalMsg").textContent="";modal.classList.remove("hidden")}
document.querySelector("#loginBtn").onclick=()=>openModal("ورود اعضا");document.querySelector("#closeModal").onclick=()=>modal.classList.add("hidden");modal.onclick=e=>{if(e.target===modal)modal.classList.add("hidden")};
document.querySelectorAll(".subscribe").forEach(b=>b.onclick=()=>openModal("اشتراک "+b.dataset.plan));
document.querySelector("#demoSubmit").onclick=()=>{const value=email.value.trim().toLowerCase();document.querySelector("#modalMsg").textContent=value===ADMIN_EMAIL?"ایمیل مدیر شناسایی شد؛ ورود امن مدیر در نسخه فعلی هنوز فعال نیست.":"نسخه نمایشی: ورود و ثبت‌نام واقعی هنوز به سرویس احراز هویت متصل نشده است."};