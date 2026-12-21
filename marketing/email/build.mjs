// node marketing/email/build.mjs → writes email-<id>.html and frame-<id>.html (image source)
import { writeFileSync } from 'node:fs';
import { APPS } from './apps.mjs';
const DIR = new URL('.', import.meta.url).pathname;
const SITE = 'https://baghdad-future-ai.my';
const PHONE = '9647806688044';
// Email signature: change it here and every app's email updates.
const SENDER = { name: 'فريق بغداد المستقبل', role: 'قسم المبيعات' };
const F = "font-family:'Segoe UI','Noto Sans Arabic','Geeza Pro',Tahoma,Arial,sans-serif;";
const AUD = { wakeel: 'لأصحاب المحلات والمتاجر', masar: 'لأصحاب المدارس الأهلية', carecar: 'لأصحاب مراكز صيانة السيارات', sanad: 'للمكاتب والدوائر', clinic: 'لأطباء وأصحاب العيادات', testahil: 'لأصحاب المحلات والمطاعم' };
const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;

const email = a => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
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
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;direction:rtl;text-align:right;">

  <tr><td class="px" style="background:#FFFFFF;border-top:5px solid ${a.ink};border-radius:18px 18px 0 0;padding:22px 32px 0;${F}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="${F}font-size:16px;font-weight:700;color:#0B1013;"><span style="color:#0B7A5C;">&#9679;</span>&nbsp; بغداد المستقبل <span style="color:#0B7A5C;font-family:Arial,sans-serif;">AI</span></td>
      <td align="left" style="${F}font-size:13px;"><a href="${a.url}" style="color:#7D898C;text-decoration:none;">${a.host}</a></td>
    </tr></table>
  </td></tr>

  <tr><td class="px" style="background:#FFFFFF;padding:36px 32px 28px;${F}">
    <div style="display:inline-block;padding:5px 14px;border:1px solid ${a.accent};background:${a.accent}2E;border-radius:999px;font-size:13px;font-weight:700;color:${a.ink};">${AUD[a.id]}</div>
    <h1 class="h1" style="margin:16px 0 0;${F}font-size:34px;line-height:1.35;font-weight:800;color:#0B1013;">${a.hook[0]}<br><span style="color:${a.ink};">${a.hook[1]}</span></h1>
    <p style="margin:16px 0 0;font-size:17px;line-height:1.95;color:#3D474A;">${a.scene}</p>
  </td></tr>

  <tr><td class="px" style="background:#FFFFFF;padding:34px 32px 8px;${F}">
    <p style="margin:0;font-size:16px;line-height:1.95;color:#2B3437;">السلام عليكم [اسم المستلم]،</p>
    <p style="margin:12px 0 0;font-size:16px;line-height:1.95;color:#2B3437;">${a.cost}</p>
    <div style="margin-top:22px;font-size:17px;font-weight:800;color:#0B1013;">ليش الحل المعتاد ما يكفي؟</div>
    <p style="margin:6px 0 0;font-size:16px;line-height:1.95;color:#2B3437;">${a.oldway}</p>
    <div style="margin-top:22px;font-size:17px;font-weight:800;color:#0B1013;">الحل: ${a.name}</div>
    <p style="margin:6px 0 0;font-size:16px;line-height:1.95;color:#2B3437;">${a.solution}</p>
  </td></tr>

  <tr><td class="px" style="background:#FFFFFF;padding:14px 32px 0;">
    <a href="${a.url}"><img src="${SITE}/images/email/${a.id}.jpg" width="536" alt="${a.name} — ${a.tag}" style="display:block;width:100%;max-width:536px;height:auto;border-radius:12px;"></a>
  </td></tr>

  <tr><td class="px" style="background:#FFFFFF;padding:14px 32px 10px;${F}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${a.benefits.map(([t, d], i) => `      <tr><td width="44" valign="top" style="padding:12px 0;${i ? 'border-top:1px solid #E6EAEA;' : ''}"><div style="width:32px;height:32px;border-radius:50%;background:${a.accent}33;color:${a.ink};font:700 15px/32px Arial,sans-serif;text-align:center;">${i + 1}</div></td>
          <td valign="top" style="padding:12px 0;${i ? 'border-top:1px solid #E6EAEA;' : ''}${F}"><div style="font-size:16px;font-weight:700;color:#0B1013;">${t}</div><div style="margin-top:2px;font-size:15px;line-height:1.8;color:#556063;">${d}</div></td></tr>`).join('\n')}
    </table>
  </td></tr>

  <tr><td class="px" style="background:#FFFFFF;padding:20px 32px 32px;${F}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3EEE4;border-radius:14px;">
      <tr><td style="padding:24px;${F}">
        <div style="font-size:19px;font-weight:800;color:#0B1013;">جرّبه قبل ما تقرر</div>
        <div style="margin-top:6px;font-size:15px;line-height:1.8;color:#556063;">${a.offer}</div>
        <div style="margin-top:18px;">
          <a class="btn" href="${wa(a.wa)}" style="display:inline-block;background:#0B1013;color:#FFFFFF;font-size:16px;font-weight:800;padding:14px 30px;border-radius:999px;text-decoration:none;">ابدأ التجربة على واتساب ←</a>
        </div>
        <div style="margin-top:12px;font-size:13px;color:#7D898C;">يرد عليك فريق عراقي، وباللهجة العراقية. أو <a href="${a.url}" style="color:#556063;">شوف موقع ${a.name}</a>.</div>
      </td></tr>
    </table>
  </td></tr>

  <tr><td class="px" style="background:#FFFFFF;padding:0 32px 32px;${F}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E6EAEA;"><tr><td style="padding-top:22px;${F}">
      <div style="font-size:15px;color:#556063;">مع التحية،</div>
      <div style="margin-top:4px;font-size:16px;font-weight:700;color:#0B1013;">${SENDER.name}</div>
      <div style="font-size:14px;color:#556063;">${SENDER.role}</div>
      <div style="margin-top:4px;font-size:14px;color:#556063;">واتساب: <a href="${wa(a.wa)}" style="color:#0B7A5C;text-decoration:none;" dir="ltr">+964 780 668 8044</a></div>
      <div style="margin-top:18px;padding:14px 16px;background:${a.accent}1F;border-right:3px solid ${a.ink};border-radius:8px;font-size:15px;line-height:1.85;color:#2B3437;"><b>ملاحظة:</b> ${a.ps}</div>
    </td></tr></table>
  </td></tr>

  <tr><td class="px" style="background:#F3EEE4;border-radius:0 0 18px 18px;padding:22px 32px;${F}">
    <div style="font-size:13px;line-height:1.9;color:#556063;"><b style="color:#0B1013;">${a.name}</b> منتج من <a href="${SITE}/" style="color:#0B7A5C;text-decoration:none;">بغداد المستقبل للذكاء الاصطناعي</a> — شركة تقنية عراقية منذ 2023.</div>
    <div style="margin-top:8px;font-size:12px;line-height:1.9;color:#7D898C;">بغداد — المنصور، قرب فلكة أبو جعفر المنصور · أربيل — شارع 100<br>وصلتك هذه الرسالة للتعريف بخدماتنا. إن لم ترغب بمثلها، رد بكلمة «إلغاء» وسنحذف عنوانك.</div>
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

for (const a of APPS) {
  writeFileSync(`${DIR}email-${a.id}.html`, email(a));
  writeFileSync(`${DIR}frame-${a.id}.html`, frame(a));
}
console.log('built', APPS.map(a => a.id).join(', '));
