const data=[
{id:"aadhaar",icon:"🪪",hi:"आधार सेवा",mr:"आधार सेवा",desc:"अपडेट, मोबाइल लिंक और नया नामांकन",check:["आधार नंबर / उपलब्ध पहचान विवरण","अपडेट के प्रकार के अनुसार मूल दस्तावेज़","मोबाइल नंबर (जहाँ आवश्यक हो)"],steps:"नजदीकी अधिकृत आधार केंद्र या UIDAI की आधिकारिक सेवा का उपयोग करें। बायोमेट्रिक अपडेट के लिए केंद्र पर जाना पड़ सकता है।"},
{id:"pan",icon:"💳",hi:"PAN कार्ड",mr:"पॅन कार्ड",desc:"नया PAN, सुधार और रीप्रिंट",check:["पहचान प्रमाण","पता प्रमाण","जन्मतिथि प्रमाण","सक्रिय मोबाइल / ईमेल"],steps:"आधिकारिक आयकर/निर्धारित PAN सेवा पोर्टल पर आवेदन प्रकार चुनें। विवरण भरने से पहले नाम और जन्मतिथि दस्तावेज़ से मिलाएँ।"},
{id:"passport",icon:"🛂",hi:"पासपोर्ट",mr:"पासपोर्ट",desc:"नया पासपोर्ट और री-इश्यू",check:["पता प्रमाण","जन्मतिथि प्रमाण","पहचान संबंधी दस्तावेज़","पुराना पासपोर्ट (री-इश्यू में)"],steps:"Passport Seva पोर्टल पर रजिस्ट्रेशन करें, आवेदन भरें, शुल्क और अपॉइंटमेंट की आधिकारिक जानकारी देखें।"},
{id:"dl",icon:"🚘",hi:"Driving Licence",mr:"ड्रायव्हिंग लायसन्स",desc:"लर्नर, स्थायी लाइसेंस और सेवाएँ",check:["आयु प्रमाण","पता प्रमाण","आवेदन / शुल्क रसीद","मेडिकल फॉर्म (जहाँ लागू हो)"],steps:"Parivahan की आधिकारिक वेबसाइट पर अपने राज्य की उपलब्ध सेवा और पात्रता जांचें।"},
{id:"rc",icon:"📄",hi:"Vehicle RC",mr:"वाहन RC",desc:"RC विवरण, डुप्लीकेट और अपडेट",check:["वाहन पंजीकरण नंबर","मालिक का पहचान/पता प्रमाण","आवश्यक आवेदन / शुल्क","लागू होने पर FIR या घोषणा"],steps:"Parivahan या संबंधित RTO के आधिकारिक निर्देशों के अनुसार ही आवेदन करें। वाहन और मालिक के विवरण का मिलान जरूरी है।"},
{id:"income",icon:"📑",hi:"Income Certificate",mr:"उत्पन्न प्रमाणपत्र",desc:"आय प्रमाणपत्र आवेदन मार्गदर्शन",check:["आधार / पहचान प्रमाण","पता प्रमाण","आय का प्रमाण / स्वघोषणा","फोटो (यदि मांगा जाए)"],steps:"महाराष्ट्र में Aaple Sarkar पोर्टल या अधिकृत सेवा केंद्र पर सेवा, पात्रता और दस्तावेज़ जांचें।"},
{id:"caste",icon:"📜",hi:"Caste Certificate",mr:"जात प्रमाणपत्र",desc:"जात प्रमाणपत्र के लिए जानकारी",check:["आवेदक का पहचान प्रमाण","पता प्रमाण","जाति का समर्थन करने वाले दस्तावेज़","परिवार/पूर्वजों के संबंधित रिकॉर्ड (जहाँ लागू)"],steps:"राज्य के सक्षम प्राधिकारी और आधिकारिक पोर्टल की सूची के अनुसार दस्तावेज़ जमा करें।"},
{id:"domicile",icon:"🏠",hi:"Domicile Certificate",mr:"अधिवास प्रमाणपत्र",desc:"अधिवास / रहिवासी प्रमाणपत्र",check:["पहचान प्रमाण","निवास प्रमाण","जन्म / शिक्षा / निवास संबंधी रिकॉर्ड","स्वघोषणा (यदि मांगी जाए)"],steps:"Aaple Sarkar पर वर्तमान सेवा निर्देश, पात्रता और स्थानीय आवश्यकताएँ जांचें।"},
{id:"schemes",icon:"🏛️",hi:"Government Schemes",mr:"शासकीय योजना",desc:"योजना पात्रता और आवेदन मार्गदर्शन",check:["आधार कार्ड","बैंक खाते का विवरण (योजना अनुसार)","आय / जाति / निवास प्रमाण (योजना अनुसार)","योजना-विशिष्ट दस्तावेज़"],steps:"योजना की आधिकारिक सरकारी वेबसाइट पर पात्रता, अंतिम तारीख और लाभ की पुष्टि करें। किसी एजेंट को OTP न दें।"},
{id:"forms",icon:"🖥️",hi:"Online Forms",mr:"ऑनलाइन अर्ज",desc:"सरकारी फॉर्म और आवेदन सहायता",check:["सही व्यक्तिगत विवरण","आवश्यक दस्तावेज़ स्कैन","सक्रिय मोबाइल नंबर","ईमेल (यदि आवश्यक)"],steps:"फॉर्म भरने से पहले आधिकारिक नोटिफिकेशन पढ़ें। सबमिट करने से पहले सभी विवरण जांचें और रसीद सुरक्षित रखें।"}
];
let lang="hi";const $=s=>document.querySelector(s);
function render(list=data){$("#categories").innerHTML=list.map(d=>`<button class="service" data-id="${d.id}"><span class="ico">${d.icon}</span><b>${d[lang]}</b><small>${d.desc}</small></button>`).join("");$("#count").textContent=`${list.length} ${lang==="hi"?"सेवाएँ":"सेवा"}`;$("#empty").hidden=list.length>0;document.querySelectorAll(".service").forEach(b=>b.onclick=()=>openDetail(b.dataset.id))}
function openDetail(id){const d=data.find(x=>x.id===id);$("#modalContent").innerHTML=`<span class="eyebrow blue">DOCMITRA GUIDE</span><h2>${d[lang]}</h2><p>${d.desc}</p><h3>${lang==="hi"?"सामान्य चेकलिस्ट":"सामान्य चेकलिस्ट"}</h3><ul class="checklist">${d.check.map(x=>`<li><label><input type="checkbox"> ${x}</label></li>`).join("")}</ul><h3>${lang==="hi"?"आवेदन प्रक्रिया":"अर्ज प्रक्रिया"}</h3><p>${d.steps}</p><div class="notice">यह सामान्य मार्गदर्शन है। अंतिम दस्तावेज़ और प्रक्रिया संबंधित सरकारी विभाग/पोर्टल से सत्यापित करें।</div>`;$("#modal").hidden=false}
const modal = $("#modal");
const closeBtn = $("#closeModal");

function closePopup() {
  modal.hidden = true;
  modal.setAttribute("hidden", "");
}

closeBtn.addEventListener("click", function(e) {
  e.preventDefault();
  e.stopPropagation();
  closePopup();
});

modal.addEventListener("click", function(e) {
  if (e.target === modal) {
    closePopup();
  }
});
$("#search").oninput=e=>{let q=e.target.value.toLowerCase();render(data.filter(d=>(d.hi+d.mr+d.desc+d.id).toLowerCase().includes(q)))};
$("#searchClear").onclick=()=>{$("#search").value="";render()};
$("#langBtn").onclick=()=>{lang=lang==="hi"?"mr":"hi";$("#langBtn").textContent=lang==="hi"?"मराठी":"हिंदी";document.querySelectorAll("[data-hi]").forEach(el=>el.innerHTML=el.dataset[lang]);$("#search").placeholder=lang==="hi"?"दस्तावेज़ खोजें...":"कागदपत्र शोधा...";render()};
function reply(q){let s=q.toLowerCase();let d=data.find(x=>[x.id,x.hi.toLowerCase(),x.mr.toLowerCase(),...x.desc.toLowerCase().split(" ")].some(k=>k&&s.includes(k)));if(d)return `${d[lang]} के लिए सामान्य चेकलिस्ट: ${d.check.join(", ")}. ${d.steps}`;return "कृपया दस्तावेज़ का नाम स्पष्ट लिखें, जैसे Aadhaar, PAN, Passport, RC या Income Certificate। मैं इस शुरुआती संस्करण में उपलब्ध सामान्य मार्गदर्शन और चेकलिस्ट बता सकता हूँ।"}
$("#askForm").onsubmit=e=>{e.preventDefault();let q=$("#question").value.trim();if(!q)return;$("#chat").insertAdjacentHTML("beforeend",`<div class="bubble user"></div>`);$("#chat").lastElementChild.textContent=q;$("#chat").insertAdjacentHTML("beforeend",`<div class="bubble bot"></div>`);$("#chat").lastElementChild.textContent=reply(q);$("#question").value="";$("#chat").scrollTop=$("#chat").scrollHeight};
render();
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
