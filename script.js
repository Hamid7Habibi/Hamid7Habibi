const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const FA = {
'.nav a':['خانه','محصولات','پلتفرم‌ها','درباره من','تماس'],
'.header-cta':['مشاهده ابزارها'],
'.eyebrow':['معامله‌گری الگوریتمی و توسعه','ابزارها و منابع','درباره توسعه‌دهنده','در ارتباط باشید'],
'.hero h1':['ابزارهای حرفه‌ای معاملاتی<br>برای <span class="green">متاتریدر</span> و <span class="blue">تریدینگ‌ویو</span>'],
'.lead':['اکسپرت‌ها، اندیکاتورها و ابزارهای کاربردی برای معامله‌ای هوشمندتر.'],
'.checks span':['راهنمای روشن','ابزارهای کاربردی','به‌روزرسانی‌ها'],
'.hero-actions a':['مشاهده محصولات','آشنایی با توسعه‌دهنده'],
'.floating-tag span':['ابزارهای معاملاتی'],
'.benefits b':['سبک','ساده و کاربردی','مستندات','به‌روزرسانی محصول'],
'.benefits small':['طراحی‌شده با توجه به کارایی','تنظیمات و راهنمای خوانا','راهنمای نصب و استفاده','انتشار نسخه‌های جدید'],
'#products h2':['محصولات'],
'#products .section-heading p:last-child':['ابزارهای مناسب پلتفرم معاملاتی خود را پیدا کنید.'],
'#products h3':['اکسپرت‌ها','اندیکاتورها','ابزارهای تریدینگ‌ویو'],
'#products .product-info p':['سیستم‌های معاملاتی خودکار و دستیارهای متاتریدر.','اندیکاتورهای اختصاصی برای تحلیل، سطوح و هشدارها.','اسکریپت‌ها و ابزارهای نمودار در تریدینگ‌ویو.'],
'#products li':['جزئیات محصول و راهنمای تنظیم','نسخه و پلتفرم','لینک دانلود','توضیح اندیکاتورها','ورودی‌ها و هشدارها','راهنمای نصب','امکانات و روش استفاده','نحوه دسترسی و انتشار','نکات تنظیم و به‌روزرسانی'],
'.text-link':['دانلود اکسپرت‌ها','دانلود اندیکاتورها','مشاهده ابزارها'],
'#dl-title':['دانلودها'],
'.about-avatar p':['معامله‌گری · توسعه · ابزار'],
'.about-copy h2':['به <span class="green">Hamid7Habibi</span> خوش آمدید'],
'.about-copy p:not(.eyebrow)':['این سایت خانه ابزارها، اکسپرت‌ها و اندیکاتورهای من برای MT4، MT5 و تریدینگ‌ویو است. اطلاعات محصولات، دانلودها و راهنماها را اینجا منتشر می‌کنم.','هیچ تضمینی برای سود یا عملکرد وجود ندارد. پیش از استفاده واقعی، ابزارها را با دقت آزمایش کنید.'],
'.community-card h3':['با هم رشد کنیم'],
'.community-card p':['برای ابزارها و نسخه‌های جدید دوباره سر بزنید.'],
'.community-card .btn':['تماس با من'],
'.contact-strip h2':['سؤال یا ایده‌ای دارید؟'],
'.contact-strip p:not(.eyebrow)':['از طریق ایمیل، تلگرام یا اینستاگرام با من در تماس باشید.'],
'.contact-strip .btn span':['ایمیل به توسعه‌دهنده'],
'footer p':['© Hamid7Habibi. تمام حقوق محفوظ است.'],
'footer>a:last-child':['بازگشت به بالا ↑']
};
const EN = {};
for (const s in FA) EN[s] = [...document.querySelectorAll(s)].map(e => e.innerHTML);
function renderProducts(lang) {
  document.querySelectorAll('.product-card').forEach((card, i) => {
    const box = card.querySelector('.dl-box');
    const items = PRODUCTS.filter(p => (p.type || 'indicator') === ['ea', 'indicator', 'tv'][i]);
    box.innerHTML = items.length ? items.map(p =>
      `<div class="dl-item"><b>${p.name} · ${p.platform} · v${p.version}</b><span>${p[lang]}</span>${(lang === 'fa' ? p.moreFa : p.moreEn) ? `<div class="more">${lang === 'fa' ? p.moreFa : p.moreEn}</div>` : ''}<a class="btn primary" href="${p.file}" download="${p.saveAs || ''}">${lang === 'fa' ? 'دانلود' : 'Download'}</a></div>`
    ).join('') : (lang === 'fa' ? 'به‌زودی' : 'Coming soon');
  });
}
document.querySelectorAll('.product-card').forEach(card => {
  const box = document.createElement('div');
  box.className = 'dl-box';
  box.hidden = true;
  card.querySelector('.product-info').append(box);
  const link = card.querySelector('.text-link');
  link.setAttribute('aria-expanded', 'false');
  card.querySelectorAll('.product-art, h3, .text-link').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    box.hidden = !box.hidden;
    link.setAttribute('aria-expanded', String(!box.hidden));
  }));
});
function setLang(lang) {
  const t = lang === 'fa' ? FA : EN;
  for (const s in FA) document.querySelectorAll(s).forEach((e, i) => { if (t[s][i] !== undefined) e.innerHTML = t[s][i]; });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.querySelector('.lang').textContent = lang === 'fa' ? 'English' : 'فارسی';
  renderProducts(lang);
  try { localStorage.setItem('lang', lang); } catch (e) {}
}
document.querySelector('.lang').addEventListener('click', () => setLang(document.documentElement.lang === 'fa' ? 'en' : 'fa'));
let saved = 'en';
try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
setLang(saved);
