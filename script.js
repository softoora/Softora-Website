const translations = {
  ar: {
    navAbout:"من نحن",navProducts:"منتجاتنا",navApproach:"منهجنا",navContact:"تواصل معنا",navCta:"ابدأ مشروعك",
    eyebrow:"شركة برمجيات وحلول رقمية",heroTitle:"نحوّل تعقيد العمل<br><em>إلى حلول ذكية.</em>",heroText:"نصمم ونطوّر برامج عملية تساعد أصحاب الأعمال على تنظيم عملياتهم، توفير وقتهم، واتخاذ قرارات أفضل.",explore:"اكتشف حلولنا <span>↙</span>",talk:"تحدث مع فريقنا",heroNote:"برمجيات واضحة. تجربة أسهل. أعمال أقوى.",tagOne:"حلول مصممة للأعمال",tagTwo:"نمو يبدأ من التنظيم",stripTitle:"نركز على ما يهم عملك",
    aboutKicker:"من نحن",aboutTitle:"التقنية المفيدة<br>هي التي <em>تخدمك.</em>",aboutText:"في SOFTORA نؤمن أن البرنامج الجيد لا ينبغي أن يكون معقداً. نعمل على بناء أدوات رقمية سهلة الاستخدام، موثوقة، وقابلة للتطوير لتناسب احتياجات الأنشطة التجارية والشركات.",aboutLink:"لنتحدث عن احتياجك <span>↙</span>",
    productsKicker:"منتجاتنا",productsTitle:"أدوات عملية،<br><em>لشغل أكثر سلاسة.</em>",productsText:"نبدأ من احتياج حقيقي، ونبني برنامجاً يساعدك في كل يوم عمل.",inDev:"قيد التطوير والاختبار",productName:"نظام إدارة الصالونات والحلاقة",productDesc:"إدارة الخدمات والمنتجات والمبيعات والفواتير من مكان واحد، مع سجل واضح للعمليات وتجهيز لدعم الطباعة الحرارية.",feature1:"إدارة الخدمات والمنتجات",feature2:"نقطة بيع وسجل فواتير",feature3:"صلاحيات وإدارة للعمليات",coming:"سيتم الإعلان عن الإطلاق بعد اكتمال الاختبارات",dashHello:"لوحة التحكم",dashSales:"المبيعات",dashBills:"الفواتير",dashActivity:"ملخص النشاط",
    approachKicker:"منهجنا",approachTitle:"من الفكرة<br><em>إلى نتيجة ملموسة.</em>",step1Title:"نفهم احتياجك",step1Text:"نبدأ بفهم طريقة عملك والتحديات التي تريد حلها.",step2Title:"نبني الحل",step2Text:"نطوّر تجربة واضحة وأدوات تناسب سير عملك.",step3Title:"نختبر ونحسّن",step3Text:"نراجع الجودة ونعمل على التحسين قبل الإطلاق.",
    contactKicker:"تواصل معنا",contactTitle:"عندك فكرة أو<br><em>تحدي في شغلك؟</em>",contactText:"احكِ لنا ما تحتاجه، ودعنا نبحث معك عن الحل البرمجي المناسب.",contactLabel:"ابدأ محادثة",contactSetup:"بيانات التواصل الرسمية ستُضاف قبل نشر الموقع.",contactButton:"قريباً — تواصل معنا",contactSmall:"لن ننشر بيانات تواصل غير مؤكدة.",footerText:"حلول برمجية تصنع فرقاً."
  },
  en: {
    navAbout:"About",navProducts:"Products",navApproach:"Our approach",navContact:"Contact",navCta:"Start a project",
    eyebrow:"SOFTWARE & DIGITAL SOLUTIONS",heroTitle:"Turning work complexity<br><em>into smart solutions.</em>",heroText:"We design and build practical software that helps businesses organize operations, save time, and make better decisions.",explore:"Explore solutions <span>↘</span>",talk:"Talk to our team",heroNote:"Clear software. Easier experiences. Stronger businesses.",tagOne:"Built around your business",tagTwo:"Growth starts with clarity",stripTitle:"Focused on what matters",
    aboutKicker:"ABOUT US",aboutTitle:"Technology that<br><em>works for you.</em>",aboutText:"At SOFTORA, we believe good software should not be complicated. We build intuitive, reliable, and scalable digital tools for businesses and growing teams.",aboutLink:"Tell us what you need <span>↘</span>",
    productsKicker:"OUR PRODUCTS",productsTitle:"Practical tools for<br><em>better business flow.</em>",productsText:"We start with a real need and build software that helps every working day.",inDev:"IN DEVELOPMENT & TESTING",productName:"Salon & Barber Management System",productDesc:"Manage services, products, sales, and invoices in one place, with clear activity records and thermal-printer support in development.",feature1:"Service and product management",feature2:"Point of sale and invoice history",feature3:"Roles and activity management",coming:"Launch details will be shared after testing is complete",dashHello:"Dashboard",dashSales:"Sales",dashBills:"Invoices",dashActivity:"Activity overview",
    approachKicker:"OUR APPROACH",approachTitle:"From an idea<br><em>to a real result.</em>",step1Title:"Understand",step1Text:"We learn how you work and what challenges need solving.",step2Title:"Build",step2Text:"We create a clear experience and tools that fit your workflow.",step3Title:"Test & improve",step3Text:"We review quality and refine the product before launch.",
    contactKicker:"CONTACT",contactTitle:"Have an idea or<br><em>a business challenge?</em>",contactText:"Tell us what you need, and let's explore the right software solution together.",contactLabel:"START A CONVERSATION",contactSetup:"Official contact details will be added before the website goes live.",contactButton:"Coming soon — contact us",contactSmall:"We will not publish unverified contact details.",footerText:"Software solutions that make a difference."
  }
};
let lang="ar";
const langSwitch=document.getElementById("langSwitch");
function setLanguage(next){
  lang=next;document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";document.body.dir=document.documentElement.dir;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[next][key]!==undefined)el.innerHTML=translations[next][key]});
  langSwitch.textContent=next==="ar"?"EN":"عربي";
}
langSwitch.addEventListener("click",()=>setLanguage(lang==="ar"?"en":"ar"));
document.getElementById("menuToggle").addEventListener("click",()=>document.body.classList.toggle("menu-open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.body.classList.remove("menu-open")));
document.getElementById("year").textContent=new Date().getFullYear();

// Scroll reveals, progress indicator and a restrained cursor light.
const revealTargets = document.querySelectorAll('.section-kicker,.about-grid,.section-heading,.product-card,.steps,.step,.contact-inner,.trust-strip');
revealTargets.forEach((el,index)=>{el.classList.add('reveal');if(el.classList.contains('step'))el.classList.add(`reveal-delay-${(index%3)+1}`)});
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}else{revealTargets.forEach(el=>el.classList.add('is-visible'))}
const progressBar=document.getElementById('scrollProgress');
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;const pct=max>0?(window.scrollY/max)*100:0;if(progressBar)progressBar.style.width=pct+'%'}
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
let pointerFrame=false;
window.addEventListener('pointermove',event=>{if(pointerFrame)return;pointerFrame=true;requestAnimationFrame(()=>{document.documentElement.style.setProperty('--glow-x',event.clientX+'px');document.documentElement.style.setProperty('--glow-y',event.clientY+'px');pointerFrame=false})},{passive:true});


// Button micro-interactions: subtle magnetic movement and click ripple.
document.querySelectorAll('.button:not(.contact-disabled),.nav-cta').forEach(button=>{
  button.addEventListener('pointermove',event=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || event.pointerType==='touch') return;
    const r=button.getBoundingClientRect();
    const dx=(event.clientX-r.left-r.width/2)/r.width;
    const dy=(event.clientY-r.top-r.height/2)/r.height;
    button.style.transform=`translate(${dx*5}px,${dy*4}px) translateY(-2px)`;
  });
  button.addEventListener('pointerleave',()=>{button.style.transform=''});
  button.addEventListener('click',event=>{
    const rect=button.getBoundingClientRect();
    const size=Math.max(rect.width,rect.height)*1.5;
    const ripple=document.createElement('span');
    ripple.className='ripple';ripple.style.width=ripple.style.height=size+'px';
    ripple.style.left=(event.clientX-rect.left-size/2)+'px';ripple.style.top=(event.clientY-rect.top-size/2)+'px';
    button.appendChild(ripple);ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});
  });
});
