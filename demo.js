/* شريط نسخة التجربة */
(function(){var p=location.pathname.split('/').pop()||'app.html';
  var b=document.createElement('div');b.className='demobar';
  b.innerHTML='<b>نسخة تجربة</b><a href="app.html" data-p="app.html">العميل</a><a href="merchant.html" data-p="merchant.html">التاجر</a><button type="button" id="dreset">إعادة ضبط</button>';
  document.body.prepend(b);Array.prototype.forEach.call(b.querySelectorAll('a'),function(a){if(a.dataset.p===p||(p===''&&a.dataset.p==='app.html'))a.className='on'});
  document.getElementById('dreset').onclick=function(){if(b.dataset.sure){window.ULUM_RESET();return}b.dataset.sure=1;this.textContent='متأكد؟ اضغط مرة ثانية'};
  var hint=document.createElement('div');hint.className='demohint';
  if(p==='merchant.html')hint.innerHTML='تاجر تجربة (كافي): <b dir="ltr">coffee@demo.com</b> · كلمة المرور <b dir="ltr">123456</b> — امسح كود العميل: <b dir="ltr">2553874569</b> أو عميل جديد <b dir="ltr">1234567890</b>';
  if(p==='app.html'||p==='')hint.innerHTML='عميل تجربة: <b dir="ltr">c@demo.com</b> وكلمة المرور <b dir="ltr">123456</b> — كوده: <b dir="ltr">2553874569</b>';
  if(hint.innerHTML)b.after(hint);
  var s=document.createElement('style');s.textContent='.demobar{position:relative;z-index:1;display:flex;align-items:center;gap:6px;justify-content:center;flex-wrap:wrap;background:#141414;color:#fff;padding:7px 10px;font:700 12.5px var(--kufi,sans-serif)}.demobar b{color:#7C67B0;margin-left:4px}.demobar a{color:#fff;text-decoration:none;border-radius:12px;padding:4px 11px;border:1px solid rgba(255,255,255,.25)}.demobar a.on{background:#7C67B0;border-color:#7C67B0}.demobar button{border:0;background:transparent;color:rgba(255,255,255,.65);font:700 11.5px var(--kufi,sans-serif);cursor:pointer;text-decoration:underline}.demohint{background:#FFF7E8;color:#6B4A00;text-align:center;font-size:12.5px;font-weight:700;padding:7px 10px;line-height:1.7}.demohint b{color:#141414}.mtabs{top:38px!important}.lsel{width:30px;height:30px;border-radius:50%;border:1.5px solid #6B4A00;background:#fff;color:#6B4A00;font:800 13px var(--kufi,sans-serif);margin:0 3px;cursor:pointer}.lsel.on{background:#141414;border-color:#141414;color:#fff}';
  document.head.appendChild(s);
})();
