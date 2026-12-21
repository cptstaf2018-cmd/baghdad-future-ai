// node marketing/email/build.mjs → writes email-<id>.html and frame-<id>.html (image source)
import { writeFileSync } from 'node:fs';
import { APPS } from './apps.mjs';
const DIR = new URL('.', import.meta.url).pathname;
const SITE = 'https://baghdad-future-ai.my';
const PHONE = '9647806688044';
// Email signature: change it here and every app's email updates.
const SENDER = { name: 'فريق بغداد المستقبل', role: 'قسم المبيعات' };
const F = "font-family:'IBM Plex Sans Arabic','Segoe UI','Noto Sans Arabic','Geeza Pro',Tahoma,Arial,sans-serif;";
const AUD = { wakeel: 'لأصحاب المحلات والمتاجر', masar: 'لأصحاب المدارس الأهلية', carecar: 'لأصحاب مراكز صيانة السيارات', sanad: 'للمكاتب والدوائر', clinic: 'لأطباء وأصحاب العيادات', testahil: 'لأصحاب المحلات والمطاعم' };
const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;

const email = a => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<title>${a.subjects[0]}</title>
<!-- Subject line options:
${a.subjects.map((s, i) => `  ${i + 1}) ${s}`).join('\n')}
-->
<style>
  body{margin:0;padding:0;background:#E9EDED;-webkit-text-size-adjust:100%}
  table{border-collapse:collapse} img{border:0;outline:none;text-decoration:none}
  @media (max-width:620px){
    .px{padding-left:22px!important;padding-right:22px!important}
    .h1{font-size:28px!important}
    .btn{display:block!important;text-align:center!important;margin:0 0 10px!important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:#E9EDED;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${a.preheader}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#E9EDED;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;direction:rtl;text-align:right;background:#FFFFFF;border-top:5px solid ${a.ink};border-radius:0 0 18px 18px;">

  <tr><td class="px" style="padding:22px 32px 0;${F}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="${F}font-size:15px;font-weight:700;color:#0B1013;"><span style="color:#0B7A5C;">&#9679;</span>&nbsp; بغداد المستقبل <span style="color:#0B7A5C;font-family:Arial,sans-serif;">AI</span></td>
      <td align="left" style="${F}"><span style="display:inline-block;padding:4px 12px;border-radius:999px;background:${a.accent}2E;border:1px solid ${a.accent};font-size:12px;font-weight:700;color:${a.ink};">${AUD[a.id]}</span></td>
    </tr></table>
  </td></tr>

  <tr><td class="px" style="padding:28px 32px 0;${F}">
    <img src="${SITE}/images/email/${a.id}-hook.jpg" width="536" alt="${a.hook[0]} ${a.hook[1]}" style="display:block;width:100%;max-width:536px;height:auto;border-radius:16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
${a.punch.map((l, i, all) => `      <tr><td style="padding:8px 14px;border-right:3px solid ${i === all.length - 1 ? a.ink : '#D9DEDF'};${F}font-size:18px;line-height:1.7;${i === all.length - 1 ? `font-weight:800;color:${a.ink};` : 'color:#2B3437;'}">${l}</td></tr>`).join('\n')}
    </table>
  </td></tr>

  <tr><td class="px" style="padding:26px 32px 0;">
    <a href="${a.url}"><img src="${SITE}/images/email/${a.id}.jpg" width="536" alt="${a.name} — ${a.tag}" style="display:block;width:100%;max-width:536px;height:auto;border-radius:12px;"></a>
  </td></tr>

  <tr><td class="px" style="padding:22px 32px 30px;${F}">
    <p style="margin:0;font-size:19px;line-height:1.75;font-weight:700;color:#0B1013;">${a.one}</p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;"><tr><td>
      <a class="btn" href="${wa(a.wa)}" style="display:inline-block;background:#0B1013;color:#FFFFFF;font-size:17px;font-weight:800;padding:15px 32px;border-radius:999px;text-decoration:none;">جرّبه مجاناً على واتساب ←</a>
    </td></tr></table>
    <div style="margin-top:10px;font-size:14px;color:#556063;">${a.offer}</div>
  </td></tr>

  <tr><td class="px" style="padding:18px 32px 22px;background:#F3EEE4;border-radius:0 0 18px 18px;${F}">
    <div style="font-size:14px;color:#2B3437;"><b>${SENDER.name}</b> · واتساب <a href="${wa(a.wa)}" style="color:#0B7A5C;text-decoration:none;white-space:nowrap;" dir="ltr">+964 780 668 8044</a><br><a href="${a.url}" style="color:#556063;">${a.host}</a></div>
    <div style="margin-top:6px;font-size:11px;line-height:1.8;color:#7D898C;">بغداد المستقبل للذكاء الاصطناعي — بغداد، المنصور · أربيل، شارع 100. لإيقاف هذه الرسائل رد بكلمة «إلغاء».</div>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>
`;

// Hero image source: one framed screenshot on a dark stage lit in the app's colour.
const frame = a => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}
body{width:1200px;background:#FFFFFF}
.s{position:relative;padding:56px 80px 64px;overflow:hidden;background:radial-gradient(70% 80% at 50% 60%,${a.accent}55,transparent 70%),#F7F4EE}
.s:before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(11,16,19,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(11,16,19,.045) 1px,transparent 1px);background-size:40px 40px;mask-image:linear-gradient(transparent,#000 40%,transparent)}
.w{position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(11,16,19,.12);box-shadow:0 24px 60px -24px rgba(11,16,19,.35)}
.b{display:flex;align-items:center;gap:7px;height:40px;padding:0 16px;background:#ECEFEF;direction:ltr}
.b i{width:11px;height:11px;border-radius:50%;background:#C9D0D1}
.b span{margin:0 auto;padding:4px 18px;border-radius:8px;background:#FFFFFF;font:500 15px Inter,sans-serif;color:#556063}
img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
</style></head><body><div class="s"><div class="w"><div class="b"><i></i><i></i><i></i><span>${a.host}</span></div>
<img src="../../public/images/opt/${a.img}-1280.webp"></div></div></body></html>`;

// Hook card: the opening line as an image so it keeps its bold Arabic display font everywhere.
const hookCard = a => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;900&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{width:1072px;background:#fff}
.c{position:relative;overflow:hidden;padding:64px 64px 56px;border-radius:32px;background:linear-gradient(160deg,${a.accent}55,${a.accent}22 60%,#fff);border:3px solid ${a.accent}}
.c:after{content:'';position:absolute;left:-90px;top:-90px;width:320px;height:320px;border-radius:50%;background:${a.accent}44}
.q{position:relative;font:900 150px/0.8 Cairo,sans-serif;color:${a.ink};opacity:.35;height:70px}
h1{position:relative;font:900 90px/1.3 Cairo,sans-serif;color:#0B1013;letter-spacing:-.5px}
h1 span{display:block;color:${a.ink}}
.n{position:relative;display:inline-block;margin-top:36px;padding:14px 30px;border-radius:999px;background:#0B1013;color:#fff;font:600 32px Cairo,sans-serif}
</style></head><body><div class="c"><div class="q">”</div><h1>${a.hook[0]}<span>${a.hook[1]}</span></h1><div class="n">كمّل، هذا يخصك ↓</div></div></body></html>`;

for (const a of APPS) {
  writeFileSync(`${DIR}hook-${a.id}.html`, hookCard(a));
  writeFileSync(`${DIR}email-${a.id}.html`, email(a));
  writeFileSync(`${DIR}frame-${a.id}.html`, frame(a));
}
console.log('built', APPS.map(a => a.id).join(', '));
