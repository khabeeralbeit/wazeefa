// بناء قسم التدريب والاستشارات: شركات + كورسات
// يقرأ data/training/companies.json ويكتب صفحات ثابتة تحت training/
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/training/companies.json'), 'utf8'));
const UPDATED = DATA.updated; // 2026-12-23
const BASE = 'https://khabeeralbeit.com/wazeefa';

const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function digits(s){ return String(s).replace(/[0-9]/g, d => AR_DIGITS[+d]); }
const LATIN_MAP = [
  [/\bPower\s*BI\b/gi,'باور بي آي'],[/\bExcel\b/gi,'إكسل'],[/\bTVTC\b/gi,'المؤسسة العامة للتدريب التقني والمهني'],
  [/\bTQM\b/gi,'إدارة الجودة الشاملة'],[/\bTOT\b/gi,'تدريب المدربين'],[/\bOSHA\b/gi,'أوشا'],[/\bEIA\b/gi,'تقييم الأثر البيئي'],
  [/\bWBS\b/gi,'هيكل تجزئة العمل'],[/\bDAX\b/gi,'دالة تحليل البيانات'],[/\bPrimavera\s*P6\b/gi,'بريمافيرا'],
  [/\bKPIs?\b/gi,'مؤشرات الأداء'],[/\bHR\b/gi,'الموارد البشرية'],[/\bPMP\b/gi,'إدارة المشاريع الاحترافية'],
  [/\bSHRM[-\s]?CP\b/gi,'شهادة محترف الموارد البشرية'],[/\baPHRi\b/gi,'أخصائي الموارد البشرية المعتمد'],
  [/\bGRCP\b/gi,'أخصائي الحوكمة والمخاطر'],[/\bRMP\b/gi,'محترف إدارة المخاطر'],[/\bPHRi\b/gi,'الموارد البشرية المعتمد'],
  [/\bSTEP\b/gi,'ستيب'],[/\bIELTS\b/gi,'الآيلتس'],[/\bTOEFL\b/gi,'التوفل'],[/\bP6\b/gi,'بريمافيرا'],
  [/\bAI\b/gi,'الذكاء الاصطناعي'],[/\bLSA\b/gi,'مساعد دعم التعلم'],[/\bTOT\b/gi,'تدريب المدربين'],
];
// نص واجهة عربي بالكامل: نحوّل الأرقام ونستبدل المصطلحات اللاتينية المعروفة، وننظّف أي لاتيني متبقٍ
function ar(s){
  if (s === undefined || s === null) return '';
  let t = String(s);
  for (const [re, rep] of LATIN_MAP) t = t.replace(re, rep);
  t = t.replace(/[A-Za-z][A-Za-z0-9&+.\-]*/g, ' ');
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([،.:؛])/g, '$1').trim();
  return digits(t);
}
function fmtDate(iso){
  const [y,m,d] = iso.split('-').map(Number);
  return digits(d) + ' ' + MONTHS[m-1] + ' ' + digits(y);
}
function esc(s){ return String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function slugify(s){ return String(s).replace(/[^a-z0-9\-]+/gi,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').toLowerCase(); }

const NAV = '<nav class="mainnav"><a href="/wazeefa/">الرئيسية</a><a href="/wazeefa/jobs/workers/">وظايف عمال وحرفيين</a><a href="/wazeefa/jobs/from-home/">وظايف من البيت</a><a href="/wazeefa/jobs/remote/">وظايف عن بعد</a><a href="/wazeefa/jobs/abroad/">وظايف بالخارج</a><a href="/wazeefa/training/">تدريب واستشارات</a><a href="/wazeefa/freelancers/">فريلانسرز</a></nav>';

function head({title, desc, canonical}){
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(ar(title))}</title>
<meta name="description" content="${esc(ar(desc))}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(ar(title))}">
<meta property="og:description" content="${esc(ar(desc))}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0f6b5c">
<link rel="manifest" href="/wazeefa/manifest.webmanifest">
<link rel="icon" href="/wazeefa/icons/icon-192.png">
<link rel="apple-touch-icon" href="/wazeefa/icons/icon-192.png">
<link rel="stylesheet" href="/wazeefa/assets/styles.css">
<link rel="stylesheet" href="/wazeefa/assets/training.css">
</head>
<body>
<header class="top">
  <a class="brand" href="/wazeefa/"><span class="logo">و</span><span>وظيفة</span></a>
  ${NAV}
  <div class="acct"><a class="btn ghost" href="/wazeefa/app/#/login">دخول</a><a class="btn primary" href="/wazeefa/app/#/signup">حساب جديد</a></div>
</header>
`;
}

const FOOT = `<footer class="foot">
  <div><b>وظيفة</b> — وظايف مصر والخليج — بوسيط بشري
    <p class="muted">إحنا وسيط بين الباحث والشركة: بنعرض الوظايف وبنوصّل طلبات المتقدمين. التواصل: <a href="mailto:ahmedhr.business@gmail.com">ahmedhr.business@gmail.com</a></p>
  </div>
  <div class="cols">
    <div><b>أقسام</b><a href="/wazeefa/">الرئيسية</a><a href="/wazeefa/jobs/workers/">وظايف عمال وحرفيين</a><a href="/wazeefa/jobs/from-home/">وظايف من البيت</a><a href="/wazeefa/jobs/remote/">وظايف عن بعد</a><a href="/wazeefa/jobs/abroad/">وظايف بالخارج</a><a href="/wazeefa/training/">تدريب واستشارات</a><a href="/wazeefa/freelancers/">فريلانسرز</a></div>
    <div><b>قسم التدريب</b><a href="/wazeefa/training/companies/">شركات التدريب والاستشارات</a><a href="/wazeefa/training/courses/">الكورسات والدبلومات</a><a href="/wazeefa/training/methodology/">المصادر والمراجعة</a></div>
    <div><b>قانوني</b><a href="/wazeefa/privacy/">سياسة الخصوصية</a><a href="/wazeefa/terms/">الشروط</a><a href="/wazeefa/about/">عن المنصة</a></div>
  </div>
</footer>
<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('/wazeefa/sw.js').catch(()=>{}))}</script>
</body></html>
`;

function page({file, title, desc, canonical, body}){
  const html = head({title, desc, canonical}) + '<main>' + body + '</main>' + FOOT;
  const p = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(p), {recursive:true});
  fs.writeFileSync(p, html);
  return p;
}

function priceText(c){
  if (!c.price) return 'غير معلن على الموقع';
  return ar(c.price) + ' ' + ar(c.currency);
}
function durText(c){ return c.duration ? ar(c.duration) : 'غير معلن على الموقع'; }
function delText(c){ return c.delivery ? ar(c.delivery) : 'غير معلن على الموقع'; }
function summary(x){
  const parts=[];
  if (x.duration) parts.push(ar(x.duration));
  if (x.delivery) parts.push(ar(x.delivery));
  if (x.price) parts.push(priceText(x));
  if (x.accreditation) parts.push(ar(x.accreditation));
  return parts.length ? parts.join(' · ') : 'التفاصيل والمصدر عند الجهة';
}

const COUNTRY_ORDER = ['مصر','السعودية','الإمارات','الكويت','قطر','عُمان','البحرين'];
const FLAG = {eg:'🇪🇬',sa:'🇸🇦',ae:'🇦🇪',kw:'🇰🇼',qa:'🇶🇦',om:'🇴🇲',bh:'🇧🇭'};

// فهرسة الكورسات
let allCourses = [];
for (const c of DATA.companies){
  c.slug = c.slug || slugify(c.latin || c.name);
  c.courses = c.courses || [];
  c.courses.forEach((x, i) => {
    x.slug = c.slug + '-' + String(i+1).padStart(2,'0');
    x.company = c;
    allCourses.push(x);
  });
}
const countries = COUNTRY_ORDER.filter(k => DATA.companies.some(c => c.country === k));
const totalCourses = allCourses.length;

// ===== الصفحة الرئيسية للقسم =====
function hub(){
  const stats = `<div class="stats">
    <div class="stat"><b>${digits(DATA.companies.length)}</b><span>شركة ومعهد</span></div>
    <div class="stat"><b>${digits(totalCourses)}</b><span>كورس ودبلوم</span></div>
    <div class="stat"><b>${digits(countries.length)}</b><span>دول</span></div>
  </div>`;
  const recent = allCourses.slice(-6).reverse().map(c => `<a class="card jobcard" href="/wazeefa/training/courses/${c.slug}/" style="display:block;color:inherit">
      <div class="jobtop"><h3>${esc(ar(c.title))}</h3><span class="badge">${esc(ar(c.company.name))}</span></div>
      <p class="muted">${esc(summary(c))}</p></a>`).join('');
  return page({
    file: 'training/index.html',
    title: 'التدريب والاستشارات — شركات وكورسات معتمدة | وظيفة',
    desc: 'دليل شركات التدريب والاستشارات في مصر والخليج بعناوينها وطرق التواصل المنشورة رسميًا، وكورسات ودبلومات معتمدة بمصادرها الرسمية.',
    canonical: BASE + '/training/',
    body: `<div class="wrap">
      <h1>التدريب والاستشارات</h1>
      <div class="card"><p class="pre">القسم ده بيجمع حاجتين: الشركات والمعاهد اللي بتدرّب وبتستشير في مصر والخليج، بعناوينها وطرق التواصل اللي هي نفسها منشورة على موقعها، والكورسات والدبلومات المعتمدة اللي بتأهل للوظايف اللي على المنصة.

الفرق بسيط: الوظيفة شغل بمرتب، والكورس استثمار في مهارة. الاتنين مكمّلين لبعض، وكل صفحة هنا ليها مصدر رسمي وتاريخ آخر تحديث.</p></div>
      ${stats}
      <div class="grid">
        <a class="tile" href="/wazeefa/training/companies/">شركات التدريب والاستشارات</a>
        <a class="tile" href="/wazeefa/training/courses/">الكورسات والدبلومات المعتمدة</a>
        <a class="tile" href="/wazeefa/training/methodology/">المصادر والمراجعة</a>
      </div>
      <h2>آخر ما أضفنا</h2>
      <div class="list">${recent}</div>
      <h2>إزاي بنختار الشركات</h2>
      <p class="muted">بنعرض الشركة بس لما يكون على موقعها الرسمي محتوى كفاية: خدماتها، وطرق التواصل أو العنوان. مفيش أرقام ولا عناوين من مواقع تانية، ومفيش نقل من أدلة أو مواقع وسيطة. <a href="/wazeefa/training/methodology/">التفاصيل</a>.</p>
      <h2>عندك شركة تدريب أو كورس معتمد؟</h2>
      <p class="muted">ابعت لنا على <a href="mailto:ahmedhr.business@gmail.com">ahmedhr.business@gmail.com</a> ولينك صفحة الكورس أو الشركة على موقعك الرسمي، ونراجعه وننشره.</p>
      <p class="src">آخر تحديث للقسم: ${fmtDate(UPDATED)}</p>
    </div>`
  });
}

// ===== فهرس الشركات =====
function companiesIndex(){
  let body = `<div class="wrap">
    <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / شركات التدريب والاستشارات</p>
    <h1>شركات التدريب والاستشارات</h1>
    <p class="pre">كل شركة هنا ليها صفحة بمجالها، وخدماتها، والعنوان وطرق التواصل اللي هي منشورة على موقعها الرسمي. الترتيب حسب الدولة.</p>
    <div class="chips">${countries.map(k => `<a class="chip" href="#${DATA.companies.find(c=>c.country===k).cc}">${FLAG[DATA.companies.find(c=>c.country===k).cc]||''} ${k}</a>`).join('')}</div>`;
  for (const k of countries){
    const list = DATA.companies.filter(c => c.country === k);
    const cc = list[0].cc;
    body += `<h2 id="${cc}">${FLAG[cc]||''} ${k}</h2><div class="list">`;
    for (const c of list){
      body += `<a class="card jobcard" href="/wazeefa/training/companies/${c.slug}/" style="display:block;color:inherit">
        <div class="jobtop"><h3>${esc(ar(c.name))}</h3><span class="when">${digits(c.courses.length)} كورس</span></div>
        <div class="co">${esc(ar(c.type))}${c.city? ' · '+esc(ar(c.city)):''}</div>
        <div class="tags">${(c.specialities||[]).map(s=>`<span class="badge">${esc(ar(s))}</span>`).join('')}</div>
      </a>`;
    }
    body += '</div>';
  }
  body += `<p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p></div>`;
  return page({file:'training/companies/index.html',
    title:'شركات التدريب والاستشارات في مصر والخليج | وظيفة',
    desc:'دليل شركات ومعاهد التدريب والاستشارات في مصر والسعودية والإمارات وعُمان، بالعنوان وطرق التواصل المنشورة على كل موقع رسمي.',
    canonical: BASE + '/training/companies/', body});
}

// ===== صفحة شركة =====
function companyPage(c){
  const contact = [];
  if (c.address) contact.push(`<div class="row"><b>العنوان</b><span>${esc(ar(c.address))}</span></div>`);
  for (const p of (c.phones||[])) contact.push(`<div class="row"><b>هاتف${c.phones_note? ' / '+esc(ar(c.phones_note)):''}</b><span><a href="tel:${esc(p)}" dir="ltr">${esc(ar(p))}</a></span></div>`);
  for (const e of (c.emails||[])) contact.push(`<div class="row"><b>بريد إلكتروني</b><span><a href="mailto:${esc(e)}" dir="ltr">${esc(ar(e))}</a></span></div>`);
  contact.push(`<div class="row"><b>الموقع</b><span><a href="${esc(c.site)}" target="_blank" rel="noopener">زيارة الموقع الرسمي</a></span></div>`);

  const courses = c.courses.length ? `<div class="list">${c.courses.map(x => `<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
      <div class="jobtop"><h3>${esc(ar(x.title))}</h3></div>
      <p class="muted">${esc(summary(x))}</p></a>`).join('')}</div>`
    : '<div class="empty"><b>مفيش كورسات معلنة على الموقع حاليًا</b><p>الشركة منشورة ببياناتها الرسمية، وأول ما تنشر كورسات هتتضاف هنا.</p></div>';

  return page({
    file:`training/companies/${c.slug}/index.html`,
    title:`${c.name} — ${c.city}، ${c.country} | دليل التدريب`,
    desc:`${c.name}: ${c.type} في ${c.city}، ${c.country}. ${(c.services||[]).slice(0,2).join('، ')}. العنوان وطرق التواصل من الموقع الرسمي.`,
    canonical: `${BASE}/training/companies/${c.slug}/`,
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / <a href="/wazeefa/training/companies/">شركات التدريب والاستشارات</a> / ${esc(ar(c.name))}</p>
      <h1>${esc(ar(c.name))}</h1>
      <div class="tags"><span class="badge ok">${esc(ar(c.type))}</span>${c.city?`<span class="badge">${esc(ar(c.city))}</span>`:''}<span class="badge">${esc(ar(c.country))}</span>${(c.specialities||[]).map(s=>`<span class="badge">${esc(ar(s))}</span>`).join('')}</div>
      <div class="card"><h2>عن الشركة</h2><p class="pre">${esc(ar(c.about))}</p></div>
      <div class="card"><h2>الخدمات</h2><ul class="svc">${(c.services||[]).map(s=>`<li>${esc(ar(s))}</li>`).join('')}</ul></div>
      <div class="card"><h2>العنوان وطرق التواصل</h2>
        <p class="muted">كلها منشورة على الموقع الرسمي للشركة.</p>
        <div class="kv">${contact.join('')}</div>
      </div>
      <h2>الكورسات والدبلومات (${digits(c.courses.length)})</h2>
      ${courses}
      <div class="note"><b>المصادر</b>
        <ul class="svc">${(c.sources||[{label:'الموقع الرسمي',url:c.site}]).map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener nofollow">${esc(ar(s.label))}</a></li>`).join('')}</ul>
        <p class="src">آخر تحديث للصفحة: ${fmtDate(UPDATED)}</p>
      </div>
      <p class="src"><a href="/wazeefa/training/companies/">رجوع لفهرس الشركات</a></p>
    </div>`
  });
}

// ===== فهرس الكورسات =====
function coursesIndex(){
  let body = `<div class="wrap">
    <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / الكورسات والدبلومات</p>
    <h1>الكورسات والدبلومات المعتمدة</h1>
    <p class="pre">كل كورس هنا ليه صفحة بالمدة وطريقة الدراسة والسعر لو معلن، وجهة الاعتماد، ولينك المصدر الرسمي. الأسماء والأسعار والمواعيد بتتغير، فاتأكد من صفحة الجهة قبل ما تدفع.</p>
    <div class="stats">
      <div class="stat"><b>${digits(totalCourses)}</b><span>كورس ودبلوم</span></div>
      <div class="stat"><b>${digits(DATA.companies.filter(c=>c.courses.length).length)}</b><span>جهة مقدّمة</span></div>
      <div class="stat"><b>${digits(countries.length)}</b><span>دول</span></div>
    </div>`;
  for (const k of countries){
    const comps = DATA.companies.filter(c => c.country === k && c.courses.length);
    if (!comps.length) continue;
    body += `<h2>${FLAG[comps[0].cc]||''} ${k}</h2>`;
    for (const c of comps){
      body += `<h3 class="prov"><a href="/wazeefa/training/companies/${c.slug}/">${esc(ar(c.name))}</a> ${c.city?`<span class="muted">— ${esc(ar(c.city))}</span>`:''}</h3><div class="list">`;
      for (const x of c.courses){
        body += `<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
          <div class="jobtop"><h3>${esc(ar(x.title))}</h3><span class="when">${x.duration?esc(ar(x.duration)):''}</span></div>
          <div class="tags">${x.delivery?`<span class="badge">${esc(ar(x.delivery))}</span>`:''}${x.price?`<span class="badge ok">${esc(priceText(x))}</span>`:''}${x.accreditation?`<span class="badge">${esc(ar(x.accreditation))}</span>`:''}</div>
        </a>`;
      }
      body += '</div>';
    }
  }
  body += `<p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p></div>`;
  return page({file:'training/courses/index.html',
    title:'الكورسات والدبلومات المعتمدة في مصر والخليج | وظيفة',
    desc:'كورسات ودبلومات معتمدة من جهات تدريب رسمية في مصر والسعودية والإمارات وعُمان: المدة وطريقة الدراسة والسعر والاعتماد والمصدر.',
    canonical: BASE + '/training/courses/', body});
}

// ===== صفحة كورس =====
function coursePage(x){
  const c = x.company;
  const related = c.courses.filter(y => y.slug !== x.slug).slice(0,4);
  const rows = [
    ['الجهة المقدّمة', `<a href="/wazeefa/training/companies/${c.slug}/">${esc(ar(c.name))}</a>`],
    ['المدينة والدولة', (c.city? esc(ar(c.city)) + '، ' : '') + esc(ar(c.country))],
    ['المدة', esc(durText(x))],
    ['طريقة الدراسة', esc(delText(x))],
    ['السعر', esc(priceText(x)) + (x.old_price ? ` <span class="muted">(كان ${esc(ar(x.old_price))} ${esc(ar(x.currency))})</span>` : '')],
    ['الاعتماد', x.accreditation ? esc(ar(x.accreditation)) : 'غير معلن على الموقع'],
  ];
  return page({
    file:`training/courses/${x.slug}/index.html`,
    title:`${x.title} — ${c.name} | دليل التدريب`,
    desc:`${x.title} من ${c.name} في ${c.city}، ${c.country}. ${x.duration? 'المدة: '+x.duration+'. ':''}${x.price? 'السعر: '+x.price+' '+x.currency+'. ':''}المصدر الرسمي وتاريخ آخر تحديث.`,
    canonical:`${BASE}/training/courses/${x.slug}/`,
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / <a href="/wazeefa/training/courses/">الكورسات والدبلومات</a> / ${esc(ar(x.title))}</p>
      <h1>${esc(ar(x.title))}</h1>
      <div class="card">
        <div class="kv">${rows.map(r=>`<div class="row"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>
      </div>
      ${x.about ? `<div class="card"><h2>عن الكورس</h2><p class="pre">${esc(ar(x.about))}</p></div>` : ''}
      <div class="note"><b>المصدر</b>
        <p>الصفحة دي ملخّص من صفحة الجهة نفسها. الأسماء والمواعيد والأسعار بتتغير، فاتأكد من المصدر قبل التسجيل.</p>
        <a class="btn primary" href="${esc(x.source)}" target="_blank" rel="noopener nofollow">صفحة الكورس عند الجهة</a>
        <p class="src">المصدر: <a href="${esc(x.source)}" target="_blank" rel="noopener nofollow">${esc(ar(c.name))}</a> · آخر تحديث: ${fmtDate(UPDATED)}</p>
      </div>
      ${related.length ? `<h2>كورسات تانية من نفس الجهة</h2><div class="list">${related.map(y=>`<a class="card jobcard" href="/wazeefa/training/courses/${y.slug}/" style="display:block;color:inherit"><div class="jobtop"><h3>${esc(ar(y.title))}</h3></div><p class="muted">${esc(summary(y))}</p></a>`).join('')}</div>` : ''}
    </div>`
  });
}

// ===== المنهجية =====
function methodology(){
  const srcs = [];
  for (const c of DATA.companies) for (const s of (c.sources||[{label:'الموقع الرسمي',url:c.site}])) srcs.push({name:c.name, ...s});
  return page({file:'training/methodology/index.html',
    title:'المصادر والمراجعة — دليل التدريب | وظيفة',
    desc:'إزاي بنجمع بيانات شركات التدريب والكورسات: مصادر رسمية فقط، بدون نقل من أدلة تانية، وتاريخ تحديث لكل صفحة.',
    canonical: BASE + '/training/methodology/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / المصادر والمراجعة</p>
      <h1>المصادر والمراجعة</h1>
      <div class="card"><h2>مصدر واحد: الجهة نفسها</h2>
        <p class="pre">كل شركة وكل كورس في القسم ده مصدره موقع الجهة الرسمي أو موقع جهة الاعتماد. مفيش نقل من أدلة تانية ولا من مواقع وسيطة، ومفيش بيانات بتتجمع من مواقع التوظيف المنافسة.</p></div>
      <div class="card"><h2>إيه اللي بننشره</h2>
        <ul class="svc">
          <li>اسم الجهة ونوعها (شركة، معهد، أكاديمية، جهة حكومية).</li>
          <li>المدينة والدولة زي ما هما مكتوبين عندها.</li>
          <li>العنوان وأرقام التواصل والبريد — المنشورة على موقعها هي بس. لو مش منشورة، بنسيبها فاضية.</li>
          <li>الكورس: المدة وطريقة الدراسة والسعر وجهة الاعتماد لو معلنين. ولو مش معلنين بنكتب «غير معلن على الموقع».</li>
        </ul></div>
      <div class="card"><h2>إيه اللي مش بننشره</h2>
        <ul class="svc">
          <li>أي رقم أو عنوان مش منشور رسميًا، حتى لو متداول في مكان تاني.</li>
          <li>أسعار أو مواعيد منقولة من إعلان أو وسيط.</li>
          <li>شركة محتواها على موقعها قليل أو صفحة فاضية — منعملش صفحة عشان نكمّل عدد.</li>
        </ul></div>
      <div class="card"><h2>التحديث والتصحيح</h2>
        <p class="pre">كل صفحة عليها تاريخ آخر تحديث. لو لقيت رقم اتغير أو كورس اتوقف أو سعر مختلف، ابعت لنا على <a href="mailto:ahmedhr.business@gmail.com">ahmedhr.business@gmail.com</a> ولينك الصفحة عند الجهة، ونصحّحها في أقرب تحديث.</p></div>
      <div class="card"><h2>الجهات اللي بنعتمد عليها في القسم</h2>
        <ul class="svc">${srcs.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener nofollow">${esc(ar(s.name))}</a> <span class="muted">— ${esc(ar(s.label))}</span></li>`).join('')}</ul>
      </div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`
  });
}

// ===== التنفيذ =====
const files = [];
files.push(hub());
files.push(companiesIndex());
files.push(coursesIndex());
files.push(methodology());
for (const c of DATA.companies) files.push(companyPage(c));
for (const x of allCourses) files.push(coursePage(x));

// خريطة الموقع: إضافة الروابط الجديدة فقط
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const urls = ['/training/companies/','/training/courses/','/training/methodology/']
  .concat(DATA.companies.map(c => '/training/companies/' + c.slug + '/'))
  .concat(allCourses.map(x => '/training/courses/' + x.slug + '/'));
let added = 0;
const parts = urls.map(u => {
  const loc = BASE + u;
  if (sm.includes('<loc>' + loc + '</loc>')) return '';
  added++;
  return `<url><loc>${loc}</loc><lastmod>${UPDATED}</lastmod></url>\n`;
}).join('');
if (added) { sm = sm.replace('</urlset>', parts + '</urlset>'); fs.writeFileSync(smPath, sm); }

console.log('companies:', DATA.companies.length, 'courses:', allCourses.length, 'pages:', files.length, 'sitemap added:', added);
