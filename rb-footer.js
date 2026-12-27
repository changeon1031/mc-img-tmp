/* [28-gx] 갤럭시 케이스 상세 (2026-12-25). 12기종 × 4색. window.RBGX = 기종·idx 표. 되돌리기 = 이 블록 삭제 + rbDet/rbTop/R/GAL의 RBGX 분기 삭제 */
try{
(function(){
var U='https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@52c24c329c5dbda343043795c3a3c1c5e05d1f5c/';
/* 이름, 슬러그, [딥 블랙, 스페이스 그레이, 나르도 그레이, 와인 레드], 기기 크기, 시리즈, [네이비, 오션](예전 상품) */
var M=[
['Galaxy S26 Ultra','s26-ultra',[442,390,393,443],'163.6 × 78.1 × 7.9mm','S26',[391,392]],
['Galaxy S26 Plus','s26-plus',[444,394,397,445],'158.4 × 75.8 × 7.3mm','S26',[395,396]],
['Galaxy S26','s26',[446,398,401,447],'149.6 × 71.7 × 7.2mm','S26',[399,400]],
['Galaxy S25 Ultra','s25-ultra',[448,438,441,449],'162.8 × 77.6 × 8.2mm','S25',[439,440]],
['Galaxy S25 Plus','s25-plus',[450,451,452,453],'158.4 × 75.8 × 7.3mm','S25'],
['Galaxy S25','s25',[454,455,456,457],'146.9 × 70.5 × 7.2mm','S25'],
['Galaxy S24 Ultra','s24-ultra',[458,459,460,461],'162.3 × 79.0 × 8.6mm','S24'],
['Galaxy S24 Plus','s24-plus',[462,463,464,465],'158.5 × 75.9 × 7.7mm','S24'],
['Galaxy S24','s24',[466,467,468,469],'147.0 × 70.6 × 7.6mm','S24'],
['Galaxy Z Fold8 Ultra','z-fold8-ultra',[470,471,472,473],'158.4 × 72.8 × 8.9mm','Fold'],
['Galaxy Z Fold8','z-fold8',[474,475,476,477],'123.9 × 81.9 × 9.7mm','Fold'],
['Galaxy Z Fold7','z-fold7',[478,479,480,481],'158.4 × 72.8 × 8.9mm','Fold']];
var C=[['딥 블랙','Deep Black','deep-black'],['스페이스 그레이','Space Gray','space-gray'],['나르도 그레이','Nardo Gray','nardo-gray'],['와인 레드','Wine Red','wine-red']];
var OLD=[['네이비 블루','Navy Blue','navy-blue'],['오션 블루','Ocean Blue','ocean-blue']];
function img(m,c,v){return U+m[1]+'/'+c[2]+'/'+v+'.webp'}
function find(n){for(var i=0;i<M.length;i++){var k=M[i][2].indexOf(n);if(k>-1)return{m:M[i],c:C[k],k:k};k=M[i][5]?M[i][5].indexOf(n):-1;if(k>-1)return{m:M[i],c:OLD[k],k:-1}}return null}
var q=/[?&]idx=(\d+)(&|$)/.exec(location.search),cur=q?find(+q[1]):null;
window.RBGX={U:U,M:M,C:C,img:img,find:find,cur:cur};
/* 모델 목록(/model?list=…): 갤럭시 카드를 12기종 표 기준으로 다시 그림. /model?model=galaxy-… 는 상세로 이동 */
if(/^\/model\/?$/.test(location.pathname)){
var gm=/[?&]model=galaxy-([a-z0-9-]+)/.exec(location.search);
if(gm)M.forEach(function(x){if(x[1]===gm[1])location.replace('/shop_view/?idx='+x[2][1])});
var HX=['#1c1c1e','#56585d','#9b9b9d','#6b1f33'];
var lk=0,lt=setInterval(function(){if(++lk>40)clearInterval(lt);
var cs=[].filter.call(document.querySelectorAll('.pm-lst .pm-c'),function(e){return /model=galaxy-/.test((e.querySelector('a')||{}).href||'')});
if(!cs.length)return;clearInterval(lt);
var P=cs[0].parentNode,ref=cs[cs.length-1].nextSibling,tpl=cs[0].cloneNode(true);cs.forEach(function(e){e.remove()});
M.forEach(function(x){var e=tpl.cloneNode(true),u='/shop_view/?idx='+x[2][1],im=e.querySelector('img'),n=e.querySelector('.pm-n');
[].forEach.call(e.querySelectorAll('a'),function(a){a.href=u});im.src=img(x,C[1],'front');im.alt=x[0];im.style.setProperty('object-fit','contain');im.style.setProperty('padding','7%');im.style.boxSizing='border-box';
if(n)n.lastChild.nodeValue=x[0];
var sw=e.querySelector('.pm-sw');if(sw)sw.innerHTML=C.map(function(c,i){return '<a'+(i===1?' class="on"':'')+' href="/shop_view/?idx='+x[2][i]+'" title="'+c[1]+'" style="background:'+HX[i]+'"></a>'}).join('');
P.insertBefore(e,ref)})},250);
}
if(!cur)return;
document.documentElement.classList.add('rbgx2');
var m=cur.m,c=cur.c,FD=m[4]==='Fold',o=function(v){return img(m,c,v)};
function I(v,a,x){return '<img src="'+(v.indexOf('//')>-1?v:o(v))+'" alt="'+a+'" loading="lazy" decoding="async"'+(x||'')+'>'}
var Y='<i class="mk y"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></i>',N='<i class="mk n"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"></path></svg></i>',D='https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/';
function vr(a,b,x,y,z){return '<div class="vs-r"><div><b>'+a+'</b><span class="d">'+b+'</span></div><div class="vs-c vs-me">'+Y+'<span>'+x+'</span></div><div class="vs-c">'+N+'<span>'+y+'</span></div><div class="vs-c">'+N+'<span>'+z+'</span></div></div>'}
function art(k,h,p,v,a){return '<article class="'+k+'"><div class="tx"><h3>'+h+'</h3><p>'+p+'</p></div>'+I(v,a)+'</article>'}
var rib=['Made for '+m[0],'Soft to the touch','Italian Alcantara®','Hand finished edges','Four colours'].map(function(t){return '<span class="ri">'+t+'</span><i class="rd"></i>'}).join('');
var H='<section class="cover"><div class="in"><div><p class="k">Inspired by the sports car interior</p><h2>매일 쥐는 물건일수록,<br>감촉이 품격을 결정합니다.</h2><p>스포츠카의 스티어링 휠을 감싸던 알칸타라®를 하루에도 수십 번 손에 쥐는 Galaxy 위로 옮겼습니다.</p></div>'+I('tilt',m[0]+' 알칸타라 케이스')+'</div></section>'
+'<div class="rbRib" aria-hidden="true"><div class="rt">'+Array(5).join('<div class="rg">'+rib+'</div>')+'</div></div>'
+'<section class="sec"><div class="in"><div class="story"><figure class="st-ph">'+I('tilt',m[0]+' '+c[0]+' 케이스 사선')+'</figure><div class="st-tx"><p class="k">'+m[0]+'</p><h2>결, 두께, 마감까지<br>'+(FD?'폴드에 맞춰 다시 그렸습니다.':'기종에 맞춰 다시 그렸습니다.')+'</h2><p>스포츠카 실내의 정돈된 분위기가 알칸타라®에서 온다는 것을 알고, 그 감각을 가장 가까이 두는 물건인 휴대폰 케이스에 먼저 옮겼습니다.</p><p>카메라 배열과 버튼 위치, 모서리 곡선까지 '+m[0]+' 한 기종만을 기준으로 설계했습니다.</p><blockquote>매일 손에 쥐는 물건일수록,<br>감촉이 품격을 결정합니다.</blockquote><p class="sig">지금 세대와 다음 세대가 함께 누릴 미적 감각.</p><b class="logo">ROYAL BLANC</b></div></div></div></section>'
+'<section class="sec soft"><div class="in"><p class="k">Details</p><h2 class="bh">모든 디테일을 꼼꼼히 다듬었습니다.</h2><div class="bento">'
+art('b-a','뒷면 전체를 감싼 결','로고 없이, 알칸타라®의 결만 남겼습니다.','front',m[0]+' 케이스 정면')
+art('b-b','렌즈 배열 그대로',FD?'카메라 둘레를 따라 원단의 가장자리를 단정하게 마감했습니다.':'카메라 둘레까지 원단이 이어지도록 개구부의 곡선을 맞췄습니다.','close',m[0]+' 카메라 개구부')
+art('b-c','또렷한 버튼','음량과 측면 버튼의 위치에 맞춰 재단했습니다.','left',m[0]+' 케이스 버튼 쪽 옆면')
+art('b-d',FD?'접히는 쪽은 간결하게':'얇게 이어지는 옆선',FD?'힌지의 움직임을 고려해 옆면을 정리했습니다.':'뒷면의 결이 옆면까지 끊기지 않습니다.','right',m[0]+' 케이스 반대쪽 옆면')
+art('b-e',m[0]+' 전용','기기 크기 '+m[3]+(FD?' (접었을 때)':'')+'. 다른 기종과 호환되지 않습니다.','tilt',m[0]+' 케이스 사선')
+art('b-g','버튼 둘레까지 같은 기준으로','원단을 자르는 순간부터 버튼 둘레까지 같은 기준으로 다듬습니다.','keys',m[0]+' 케이스 버튼 클로즈업')
+'</div></div></section>'
+'<section class="sec"><div class="in"><div class="vh"><div><p class="k">Our Values</p><h2 class="bh">로얄 블랑을 로얄 블랑답게 만드는 것.</h2></div><a class="more" href="/story">브랜드 이야기</a></div><div class="vals">'
+'<figure>'+I(U+'macro/'+c[2]+'.webp','알칸타라 결 클로즈업')+'<figcaption><b>엄선한 소재</b><span>이탈리아에서 생산된 Alcantara®만 씁니다.</span></figcaption></figure>'
+'<figure>'+I('close','카메라 둘레 마감')+'<figcaption><b>같은 기준의 마감</b><span>눈에 잘 띄지 않는 가장자리까지 같은 기준으로 다듬습니다.</span></figcaption></figure>'
+'<figure class="ct">'+I('front','로고 없는 뒷면')+'<figcaption><b>시대를 타지 않는 디자인</b><span>유행보다 오래 곁에 두는 절제된 형태를 고릅니다.</span></figcaption></figure></div></div></section>'
+'<section class="sec alc"><div class="in"><div class="hd2"><p class="k">The Material</p><h2>알칸타라®</h2><p>이탈리아에서 개발·생산되는 극세사 소재입니다. 고급 자동차의 스티어링 휠과 시트, 천장에 쓰여 왔으며, 스웨이드처럼 부드럽지만 동물성 가죽을 쓰지 않습니다.</p></div>'+I(D+'fabric.webp','알칸타라 원단 결').replace('<img','<img class="band"')+'<div class="ag"><div><span>Italy</span><b>이탈리아산</b><p>이탈리아에서 개발·생산되는 Alcantara®를 씁니다.</p></div><div><span>Soft</span><b>스웨이드 같은 촉감</b><p>부드럽고 따뜻한 결이 손에 감깁니다.</p></div><div><span>Durable</span><b>매일을 위한 소재</b><p>스티어링 휠과 시트에 쓰이는 극세사입니다.</p></div><div><span>Vegan</span><b>동물성 소재 미사용</b><p>가죽을 비롯한 동물성 소재를 쓰지 않습니다.</p></div></div></div></section>'
+'<section class="sec soft"><div class="in"><div class="hd2"><p class="k">Why Royal Blanc</p><h2>무엇이 다른가요</h2><p>같은 케이스라도, 손에 닿는 소재가 매일의 감각을 바꿉니다.</p></div><div class="vs"><div class="vs-h"><div></div><div class="vs-me top">'+I('t-front','')+'<span class="logo">ROYAL BLANC</span><em>Alcantara® Case</em></div><div class="vs-o"><img src="https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@e2644dc3721dd2ab465f0937cf9d69c318e14a05/vs-silicone.webp" alt="일반 실리콘 케이스" width="76" height="76" loading="lazy">실리콘<br><small>케이스</small></div><div class="vs-o"><img src="https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@e2644dc3721dd2ab465f0937cf9d69c318e14a05/vs-clear.webp" alt="누렇게 변한 투명 케이스" width="76" height="76" loading="lazy">투명 하드<br><small>케이스</small></div></div><div>'
+vr('부드러운 촉감','손에 닿는 첫 느낌','스웨이드 같은 감촉','말랑한 고무 질감','딱딱하고 차가움')+vr('그립','한 손으로 쥘 때','손에 감기는 결','먼지가 붙기 쉬움','미끄러지기 쉬움')+vr('이탈리아 Alcantara®','겉면 소재','Made in Italy','실리콘','PC · TPU')
+'</div><div class="vs-f"><div></div><div class="vs-me bot"><a href="#" data-rbtop="1" class="vs-btn">구매하기</a></div><div></div><div></div></div></div></div></section>'
+'<section class="sec gxc"><div class="in"><div class="hd2"><p class="k">Four Colours</p><h2>네 가지 색, 같은 촉감</h2></div><div class="gc">'+C.map(function(x,i){return '<a href="/shop_view/?idx='+m[2][i]+'"'+(i===cur.k?' class="on" aria-current="true"':'')+'>'+I(img(m,x,'front'),m[0]+' '+x[0])+'<b>'+x[0]+'</b><span>'+x[1]+'</span></a>'}).join('')+'</div>'
+'<div class="hd2 h2b"><p class="k">Galaxy Collection</p><h2>다른 기종 보기</h2></div><div class="gm">'+M.filter(function(x){return x!==m}).map(function(x){return '<a href="/shop_view/?idx='+x[2][Math.max(cur.k,0)]+'">'+I(img(x,cur.k<0?C[1]:c,'t-front'),x[0])+'<b>'+x[0]+'</b></a>'}).join('')+'</div>'
+'<p class="nt">제품 이미지는 이해를 돕기 위해 제작한 이미지로, 실제 제품과 세부 형태나 색감이 다를 수 있습니다.<br>MagSafe 자석은 내장되어 있지 않습니다.</p></div></section>';
window.RBGX.H=H;
var css='#rbDet .rbRib .rt{display:flex;width:max-content;animation:rbGxR 60s linear infinite}#rbDet .rbRib .rg{display:flex;align-items:center;flex:none}@keyframes rbGxR{to{transform:translateX(-25%)}}'
/* 룩을 완성하세요·최근 본 상품·추천 상품 숨김 (2026-12-26 대표 요청, 아이폰 상세와 동일) */
+'html.rbgx2 #pxPD .sec{display:none!important}'
+'html.rbgx2 #rbDet .cover img{object-fit:contain}html.rbgx2 #rbDet .st-ph img{object-fit:contain;padding:4%}html.rbgx2 #rbDet .bento article{background:#fff}html.rbgx2 #rbDet .bento article img{object-fit:contain;object-position:50% 50%;padding:14px 18px 26px;margin-top:0}'
+'html.rbgx2 #rbDet .bento .b-b img{object-fit:cover;padding:0;object-position:50% 38%;margin-top:14px}@media(min-width:561px){html.rbgx2 #rbDet .bento .b-a img{height:0;min-height:420px}html.rbgx2 #rbDet .bento .b-c img,html.rbgx2 #rbDet .bento .b-d img{flex:none;height:400px}html.rbgx2 #rbDet .bento .b-e img{height:0;min-height:300px}html.rbgx2 #rbDet .bento .b-b img,html.rbgx2 #rbDet .bento .b-g img{height:0;min-height:440px}}html.rbgx2 #rbDet .b-g{grid-area:f}html.rbgx2 #rbDet .bento .b-g{min-height:0}html.rbgx2 #rbDet .bento .b-g img{object-fit:cover;padding:0;margin-top:14px}'
+'html.rbgx2 #rbDet .vals figure:nth-child(2) img{object-position:0 0;padding-top:9%}html.rbgx2 #rbDet .vals figure.ct img{object-fit:contain;padding:10% 8% 24%}html.rbgx2 #rbDet .vs-me.top img{object-fit:contain;padding:0;border-radius:0;background:none}'
+'#rbDet .gc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:44px}#rbDet .gc a,#rbDet .gm a{display:block;text-align:center;color:var(--ink);text-decoration:none}#rbDet .gc img{width:100%;aspect-ratio:1/1.12;object-fit:contain;background:#f7f5f0;border-radius:16px;padding:12% 10%;border:1px solid transparent}#rbDet .gc a.on img{border-color:#141414}#rbDet .gc b{display:block;margin-top:14px;font-size:15px;font-weight:600}#rbDet .gc span{display:block;font-size:12.5px;color:var(--mute)}'
+'#rbDet .hd2.h2b{margin-top:clamp(72px,8vw,112px)}#rbDet .gm{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:28px 14px;margin-top:40px}#rbDet .gm img{width:100%;aspect-ratio:1/1;object-fit:contain;padding:6%}#rbDet .gm b{display:block;margin-top:8px;font-size:13px;font-weight:500;line-height:1.4}#rbDet .nt{margin-top:56px;text-align:center;font-size:12px;line-height:1.7;color:var(--mute)}'
+'@media(max-width:900px){#rbDet .gm{grid-template-columns:repeat(4,minmax(0,1fr))}}'
+'@media(max-width:760px){#rbDet .gc{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 12px;margin-top:32px}#rbDet .gm{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 8px;margin-top:28px}#rbDet .gm b{font-size:12px}html.rbgx2 #rbDet .cover img{padding:0}html.rbgx2 #rbDet .st-ph img{aspect-ratio:1/1!important;padding:18px}html.rbgx2 #rbDet .bento article{background:none}html.rbgx2 #rbDet .bento article img{background:#fff!important;padding:26px 18px}html.rbgx2 #rbDet .bento .b-b img,html.rbgx2 #rbDet .bento .b-g img{padding:0;margin:0!important;object-fit:cover}html.rbgx2 #rbDet .vals figure.ct img{padding:26px 18px}#rbDet .nt{margin-top:40px;text-align:left}}';
var st=document.createElement('style');st.id='rbGx2Css';st.textContent=css;(document.head||document.documentElement).appendChild(st);
})();
}catch(e){try{console.error("[rb-footer 28-gx]",e)}catch(_){}}

/* ROYAL BLANC footer scripts — built 2026-12-16T17:27:00.903Z from Imweb Footer Code. 각 블록은 서로 독립 실행(한 블록 오류가 다른 블록을 멈추지 않음). */

/* [1] (function(){ if(window.__pxMenu)return; window.__pxMenu=1; */
try{

(function(){
  if(window.__pxMenu)return; window.__pxMenu=1;
  /* ===== RB 속도개선 (2026-12-13) — 사진 실시간 가공(pxCut) 대신 CSS로 같은 모양 그리기 =====
     지금은 시험 모드: 주소 끝에 ?rbfast=1 로 한 번 들어오면 이 브라우저에서만 켜짐, ?rbfast=0 이면 꺼짐.
     되돌리기: 이 블록 전체와 pxNScan 첫 줄의 'if(window.__rbFast)return;' 만 지우면 원래대로. */
  try{(function(){
    var q=location.search; if(/[?&]rbfast=1/.test(q))localStorage.setItem('rbfast','1'); if(/[?&]rbfast=0/.test(q))localStorage.setItem('rbfast','0');
    if(localStorage.getItem('rbfast')==='0')return;
    window.__rbFast=1; document.documentElement.classList.add('rbf');
    var s=document.createElement('style'); s.id='rbFastCss';
    s.textContent='html.rbf .pellis.plp .pp-im{container-type:inline-size}'
      +'html.rbf .pellis.plp .pp-im img,html.rbf .pellis.plp .pp-it.big .pp-im img{position:absolute!important;inset:auto!important;left:14.5%!important;top:11.5%!important;width:71%!important;height:71%!important;max-width:none!important;max-height:none!important;margin:0!important;object-fit:contain;mix-blend-mode:normal!important;filter:drop-shadow(0 2.75cqw 1.6cqw rgba(40,36,30,.17))!important}'
      +'html.rbf #pl-m .pm-ph{container-type:inline-size}'
      +'html.rbf #pl-m .pm-w .pm-ph img{width:72%!important;height:72%!important;margin-top:-4%;object-fit:contain;mix-blend-mode:normal!important;filter:url(#rbKey) drop-shadow(0 2.75cqw 1.6cqw rgba(40,36,30,.17))!important}';
    document.head.appendChild(s);
    var w=document.createElement('div'); w.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
    w.innerHTML='<svg width="0" height="0" aria-hidden="true"><filter id="rbKey" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4 -4 -4 12 0"/></filter></svg>';
    (document.body||document.documentElement).appendChild(w);
  })();}catch(e){}

  if(/^\/admin/.test(location.pathname))return;                     /* 관리자 화면에서는 작동 안 함 */
  /* 옛 컬렉션 페이지(/collection)는 더 이상 쓰지 않음 → 새 SHOP 컬렉션(/32)으로 바로 이동 */
  if(/^\/collection\/?$/.test(location.pathname)){location.replace('/32'+location.hash);return;}
  var BRAND='';   /* 브랜드명(로고 글자) — 정해지면 여기에만 넣으면 메뉴·하단에 함께 나타남 */
  var BASE='https://fragrant-rain-7775.changeon1031.workers.dev';    /* Cloudflare 사진 주소 */
  var VER='?v=20261118-1';
  var C='https://cdn.imweb.me/upload/S20261007f588fffea0abb/';       /* 아임웹 상품 사진 */

  /* 카드: [이름, 링크, 사진, 'p'(사진)|'c'(상품 누끼), (선택)사진 위치] */
  /* ROYAL BLANC 개편 (2026-12): 사이트에는 전자기기용 케이스(아이폰 18 Pro·Duo·아이패드·맥북)만 노출.
     가방·지갑·차량 액세서리는 상품 등록은 그대로 두고 메뉴에서만 뺌 → 다시 보이게 하려면 아래 MENU_OFF 항목을 MENU로 옮기면 됨
     링크 '/#기기' = 메인(새 ROYAL BLANC 화면)에서 그 기기의 색상 화면이 바로 열림 */
  var FEATURED=[
    ['아이폰 18 Pro','/#iphone-18-pro','/m_iphone_hand.webp','p'],
    ['아이폰 Duo','/#iphone-duo','eb4517816998f.png','c'],
    ['아이패드 Pro','/#ipad-pro-11','/s_ipad.webp','p'],
    ['맥북 Pro','/#macbook-pro-14','/s_macbook.webp','p']
  ];
  var MENU=[
    {name:'케이스', all:['모든 제품 보기','/'], items:[
      ['아이폰 18 Pro','/#iphone-18-pro','/m_iphone.webp','p','32% 40%'],   /* 5번째 값: 사진에서 보여줄 위치(가로 세로) */
      ['아이폰 Duo','/#iphone-duo','eb4517816998f.png','c'],
      ['아이패드 Pro','/#ipad-pro-11','/s_ipad.webp','p'],
      ['맥북 Pro','/#macbook-pro-14','/s_macbook.webp','p']
    ]}
  ];
  /* (보관) 개편 전 메뉴 — 지금은 화면에 쓰지 않음 */
  var FEATURED_OFF=[
    ['아이폰 18 Pro','/model?model=iphone-18-pro','/m_iphone_hand.webp','p'],
    ['SHOP 컬렉션','/32','/look/look10.webp','p'],
    ['룩북','/33','/look/look03.webp','p'],
    ['알칸타라 이야기','/34','/cp_3.webp','p']
  ];
  var MENU_OFF=[
    {name:'케이스', all:['모든 케이스 보기','/cases'], items:[
      ['아이폰 18 Pro','/model?model=iphone-18-pro','/m_iphone.webp','p','32% 40%'],   /* 5번째 값: 사진에서 보여줄 위치(가로 세로) */
      ['아이폰 Duo','/model?model=iphone-duo','eb4517816998f.png','c'],
      ['에어팟 Pro 3','/shop/?idx=175','54bfbe3b713c0.png','c'],
      ['아이패드 Pro','/shop/?idx=276','/s_ipad.webp','p'],
      ['에어팟 Max','/shop/?idx=192','ad8523913e4f6.png','c'],
      ['맥북 Pro','/shop/?idx=209','/s_macbook.webp','p'],
      ['애플워치 밴드','/shop/?idx=374','/s_watch.webp','p']
    ]},
    {name:'가방', all:['모든 가방 보기','/bags'], items:[
      ['백팩','/shop/?idx=351','/s_backpack.webp','p'],
      ['더플백','/shop/?idx=352','/look/look09.webp','p'],
      ['노트북 가방','/shop/?idx=368','/look/look12.webp','p']
    ]},
    {name:'지갑', all:['모든 제품 보기','/all-products'], items:[
      ['파우치','/shop/?idx=333','/m_pouch.webp','p'],
      ['맥세이프 월렛','/shop/?idx=148','/m_magsafe.webp','p'],
      ['카드 월렛','/shop/?idx=360','/m_wallet2.webp','p']      /* ※ 카드 월렛 상품이 따로 생기면 링크만 바꾸기 */
    ]},
    {name:'차량 액세서리', all:['모든 제품 보기','/all-products'], items:[
      ['럼버 쿠션','/shop/?idx=370','/s_lumbar.webp','p'],
      ['헤드레스트','/shop/?idx=369','d151f7b7e5d29.png','c'],
      ['키링','/shop/?idx=357','/s_keychain.webp','p']
    ]}
  ];
  /* ★ 개편 스위치 ★ true = ROYAL BLANC 개편(전자기기 4종만) / false = 개편 전 메뉴·푸터·상세페이지 추천으로 그대로 복구
     (메인 화면은 홈 코드 위젯이라 이 스위치와 별개: 복구할 땐 백업 폴더의 '홈 코드위젯(개편 전)'을 다시 붙여넣기) */
  var RB_MODE=false;
  window.RB_MODE=RB_MODE;
  if(!RB_MODE){FEATURED=FEATURED_OFF;MENU=MENU_OFF;}
  var LINKS=[['우리의 스토리','/story'],['알칸타라 소개','/34']];
  var SMALL=[['공지사항','/notice'],['고객 문의','/contact']];

  var I={x:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',go:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
         l:'<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6"/></svg>'};
  function src(s){return s.charAt(0)==='/'?BASE+s+VER:C+s;}
  function card(c,cls){return '<a class="cd'+(c[3]==='c'?' cut':'')+(cls?' '+cls:'')+'" href="'+c[1]+'"><img src="'+src(c[2])+'" alt="'+c[0]+'"'+(c[4]?' style="object-position:'+c[4]+'"':'')+' decoding="async"><span class="lb">'+c[0]+'</span></a>';}

  /* 화면 만들기 */
  var html='<div class="dim"></div><div class="pan" role="dialog" aria-modal="true" aria-label="전체 메뉴">'
    +'<div class="bar"><button class="x" type="button" aria-label="메뉴 닫기">'+I.x+'</button><a class="logo" href="/">'+BRAND+'</a><span style="width:30px"></span></div>'
    +'<div class="views"><section class="view main">'
    +'<div class="feat">'+FEATURED.map(function(c){return card(c,'');}).join('')+'</div>'
    +'<nav class="list">'+MENU.map(function(m,i){return '<button type="button" data-sub="'+i+'"><span>'+m.name+'</span>'+I.r+'</button>';}).join('')
    +LINKS.map(function(l){return '<a href="'+l[1]+'"><span>'+l[0]+'</span>'+I.go+'</a>';}).join('')
    +'<span class="gap"></span>'+SMALL.map(function(l){return '<a class="sm" href="'+l[1]+'">'+l[0]+'</a>';}).join('')+'</nav></section>'
    +MENU.map(function(m,i){
      var pages=[],k=0,n=0;
      while(k<m.items.length){var rest=m.items.length-k,take=rest>=3?3:rest,grp=m.items.slice(k,k+take);
        var cls=take===1?'one':take===2?'two':(n%2?'rev':'');
        pages.push('<div class="pg '+cls+'">'+grp.map(function(c,j){return card(c,(j===0&&take!==2)?'tall':'');}).join('')+'</div>');k+=take;n++;}
      return '<section class="view sub" data-i="'+i+'"><div class="hd"><button type="button" class="bk" aria-label="뒤로">'+I.back+'</button><i></i><b>'+m.name+'</b></div>'
        +'<div class="car"><div class="trk">'+pages.join('')+'</div></div>'
        +(pages.length>1?'<div class="ctl"><span style="width:114px"></span><div class="dots">'+pages.map(function(_,p){return '<i'+(p?'':' class="on"')+'></i>';}).join('')+'</div>'
          +'<div class="arw"><button type="button" class="pv" aria-label="이전" disabled>'+I.l+'</button><button type="button" class="nx" aria-label="다음">'+I.r+'</button></div></div>':'')
        +'<a class="all" href="'+m.all[1]+'">'+m.all[0]+'</a></section>';}).join('')
    +'</div></div>';

  /* 밝은 배경(거의 흰색)만 순수 흰색으로 바꾸는 필터 — 상품 색은 그대로 */
  (function(){var v=[];for(var k=0;k<=50;k++){var x=k/50;v.push((x<=0.90?x:(x>=0.945?1:0.90+(x-0.90)*(0.10/0.045))).toFixed(3));}
    var t=v.join(' '),f='<feFunc? type="table" tableValues="'+t+'"/>';
    var d=document.createElement('div');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML='<svg width="0" height="0" aria-hidden="true"><filter id="pxWhite" color-interpolation-filters="sRGB"><feComponentTransfer>'
      +f.replace('?','R')+f.replace('?','G')+f.replace('?','B')+'</feComponentTransfer></filter></svg>';
    (function m(){if(!document.body)return setTimeout(m,30);document.body.appendChild(d);})();})();

  /* 모델(색상 선택) 페이지 상품 사진: 테두리에서부터 이어진 밝은 배경만 골라 순수 흰색으로 바꿈
     → 칸 배경색과 완전히 같아짐. 상품 색·그림자 경계는 건드리지 않음 (사진 9장 약 0.3초) */
  var pxQ=Promise.resolve();
  function pxClean(img){
    if(img.dataset.pxc||/^blob:/.test(img.src)||!img.src)return; img.dataset.pxc='1';
    pxQ=pxQ.then(function(){return fetch(img.currentSrc||img.src).then(function(r){return r.blob();}).then(createImageBitmap).then(function(bm){
      var W=bm.width,H=bm.height,c=document.createElement('canvas');c.width=W;c.height=H;
      var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bm,0,0);
      var id=x.getImageData(0,0,W,H),d=id.data,N=W*H,L=new Uint8Array(N),S=new Uint8Array(N),bg=new Uint8Array(N),st=new Int32Array(N),sp=0,k,i;
      for(k=0,i=0;k<N;k++,i+=4){var a=d[i],b=d[i+1],e=d[i+2],mx=Math.max(a,b,e),mn=Math.min(a,b,e);L[k]=mn;S[k]=mx-mn;}
      function t(q,p){if(bg[q]||L[q]<180||S[q]>26||Math.abs(L[q]-L[p])>10)return;bg[q]=1;st[sp++]=q;}   /* 밝고·무채색이고·옆 픽셀과 비슷할 때만 배경 */
      for(k=0;k<W;k++){t(k,k);t((H-1)*W+k,(H-1)*W+k);} for(k=0;k<H;k++){t(k*W,k*W);t(k*W+W-1,k*W+W-1);}
      while(sp){var q=st[--sp],X=q%W;if(X>0)t(q-1,q);if(X<W-1)t(q+1,q);if(q>=W)t(q-W,q);if(q<N-W)t(q+W,q);}
      for(k=0,i=0;k<N;k++,i+=4){if(bg[k]){d[i]=d[i+1]=d[i+2]=255;}}
      x.putImageData(id,0,0);
      return new Promise(function(res){c.toBlob(function(bl){if(bl){img.style.filter='none';img.src=URL.createObjectURL(bl);}res();},'image/webp',0.92);});
    });}).catch(function(){});
  }
  function pxScan(){[].forEach.call(document.querySelectorAll('.pm-ph img'),function(im){
    if(im.complete&&im.naturalWidth)pxClean(im);else im.addEventListener('load',function(){pxClean(im);},{once:true});});}
  /* (이전 방식 pxClean·pxScan은 남겨 두고, 아래 pxNorm 방식으로 대체) */

  /* ===== 상품 사진 통일: 배경 투명 → 제품만 잘라 같은 크기 상자에 맞춤 → 그림자를 사진 안에 그림 =====
     · 투명 PNG(케이스 목록)는 그대로, 흰 배경 JPG(모델 페이지)는 테두리에서 이어진 흰 배경만 투명으로
     · 상자 크기 BOX: 칸 가로·세로의 66% — 숫자 하나로 모든 제품 크기 조절 */
  var BOX=0.66, pxNQ=Promise.resolve();
  /* 사진 1장 처리: ① 테두리에서 이어진 흰·옅은 회색 배경 투명 ② 제품 안쪽에 갇힌 흰 배경(시계줄 고리 등) 투명
     ③ 제품과 떨어진 얼룩·먼지 조각 제거 ④ 제품만 잘라 같은 크기 상자에 맞춤 ⑤ 그림자를 사진 안에 그림 */
  function pxCut(bm){
    var W=bm.width,H=bm.height,c=document.createElement('canvas');c.width=W;c.height=H;
    var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bm,0,0);
    var id=x.getImageData(0,0,W,H),d=id.data,N=W*H,k,i,q,j,r;
    var L=new Uint8Array(N),S=new Uint8Array(N);
    for(k=0,i=0;k<N;k++,i+=4){var a=d[i],b=d[i+1],e=d[i+2],mx=Math.max(a,b,e),mn=Math.min(a,b,e);L[k]=mn;S[k]=mx-mn;}
    var st=new Int32Array(N),sp=0;
    function nb(q){var X=q%W;return [X>0?q-1:-1,X<W-1?q+1:-1,q>=W?q-W:-1,q<N-W?q+W:-1];}
    if(d[3]>10&&d[(N-1)*4+3]>10){                                     /* 흰 배경 사진(JPG) */
      var bg=new Uint8Array(N);
      var t=function(q,p){if(bg[q]||L[q]<196||S[q]>22||Math.abs(L[q]-L[p])>14)return;bg[q]=1;st[sp++]=q;};   /* ① 밝기 196 이상 무채색 */
      for(k=0;k<W;k++){t(k,k);t((H-1)*W+k,(H-1)*W+k);} for(k=0;k<H;k++){t(k*W,k*W);t(k*W+W-1,k*W+W-1);}
      while(sp){q=st[--sp];var n1=nb(q);for(j=0;j<4;j++)if(n1[j]>=0)t(n1[j],q);}
      var hv=new Uint8Array(N);                                        /* ② 갇힌 흰 배경 */
      for(k=0;k<N;k++){if(bg[k]||hv[k]||L[k]<238||S[k]>10)continue;var reg=[],sl=0;sp=0;st[sp++]=k;hv[k]=1;
        while(sp){q=st[--sp];reg.push(q);sl+=L[q];var n2=nb(q);
          for(j=0;j<4;j++){r=n2[j];if(r>=0&&!bg[r]&&!hv[r]&&L[r]>=228&&S[r]<=12&&Math.abs(L[r]-L[q])<=8){hv[r]=1;st[sp++]=r;}}}
        if(reg.length>=N*0.0008&&sl/reg.length>=246)reg.forEach(function(p){bg[p]=1;});}
      for(k=0,i=0;k<N;k++,i+=4){
        if(bg[k]){d[i+3]=0;continue;}
        var X2=k%W,ed=(X2>0&&bg[k-1])||(X2<W-1&&bg[k+1])||(k>=W&&bg[k-W])||(k<N-W&&bg[k+W]);
        if(ed&&L[k]>150)d[i+3]=Math.min(255,(255-L[k])*2.4|0);         /* 경계 부드럽게 */
      }
    }
    var lab=new Int32Array(N),cnt=[0],avg=[0],n=0;                     /* ③ 떨어진 조각 */
    for(k=0;k<N;k++){if(lab[k]||d[k*4+3]<=24)continue;n++;lab[k]=n;var cn=0,s2=0;sp=0;st[sp++]=k;
      while(sp){q=st[--sp];cn++;s2+=L[q];var n3=nb(q);for(j=0;j<4;j++){r=n3[j];if(r>=0&&!lab[r]&&d[r*4+3]>24){lab[r]=n;st[sp++]=r;}}}
      cnt.push(cn);avg.push(s2/cn);}
    var big=0;for(k=1;k<=n;k++)if(cnt[k]>big)big=cnt[k];
    var kill=new Uint8Array(n+1);for(k=1;k<=n;k++)if(cnt[k]<big*0.02||(avg[k]>=200&&cnt[k]<big*0.5))kill[k]=1;
    for(k=0;k<N;k++){if(lab[k]&&kill[lab[k]])d[k*4+3]=0;else if(!lab[k]&&d[k*4+3]>0)d[k*4+3]=0;}
    x.putImageData(id,0,0);
    var x0=W,y0=H,x1=-1,y1=-1;                                          /* ④ 제품 영역 */
    for(var y=0;y<H;y++)for(var xx=0;xx<W;xx++){if(d[(y*W+xx)*4+3]>24){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y;}}
    if(x1<0)return null;
    var bw=x1-x0+1,bh=y1-y0+1,Z=800,sc=Math.min(Z*BOX/bw,Z*BOX/bh),dw=bw*sc,dh=bh*sc;
    var o=document.createElement('canvas');o.width=o.height=Z;var ox=o.getContext('2d');
    ox.imageSmoothingQuality='high';
    ox.shadowColor='rgba(40,36,30,.17)';ox.shadowBlur=26;ox.shadowOffsetY=22;   /* ⑤ 그림자 */
    ox.drawImage(c,x0,y0,bw,bh,(Z-dw)/2,Z*0.47-dh/2,dw,dh);
    return o;
  }
  window.__pxCut=pxCut;   /* 상세페이지 추천 카드에서도 같은 처리 사용 */
  function pxNorm(img){
    if(img.dataset.pxn)return; var src=img.currentSrc||img.src||img.getAttribute('data-src'); if(!src)return; img.dataset.pxn='1';
    pxNQ=pxNQ.then(function(){return fetch(src).then(function(r){return r.blob();}).then(createImageBitmap).then(function(bm){
      var o=pxCut(bm); if(!o)return;
      return new Promise(function(res){o.toBlob(function(bl){if(bl){img.removeAttribute('srcset');img.src=URL.createObjectURL(bl);img.classList.add('px-n');}res();},'image/png');});
    });}).catch(function(){img.dataset.pxn='';});
  }
  var pxIO='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){pxIO.unobserve(e.target);pxNorm(e.target);}});},{rootMargin:'900px 0px'}):null;
  function pxNScan(){if(window.__rbFast)return;[].forEach.call(document.querySelectorAll('.pellis.plp .pp-im img,#pl-m .pm-ph img'),function(im){
    if(im.dataset.pxn||im.dataset.pxo)return; im.dataset.pxo='1'; if(pxIO)pxIO.observe(im);else pxNorm(im);});}
  /* 사이트 곳곳의 옛 컬렉션(/collection) 링크를 새 주소로: 'All Products·모든 제품·전체' 글자면 전체 제품(/all-products), 나머지는 SHOP 컬렉션(/32) */
  /* 홈처럼 '한 장씩 넘김' 스크롤이 있는 페이지에서 푸터가 멈출 때 상단 고정 메뉴바 높이만큼 내려서 멈추게 함
     → PC에서 푸터 맨 위 SNS 아이콘 줄이 메뉴바 뒤에 가려지던 문제 해결 (이미 여백이 잡힌 모바일은 그만큼 빼고 적용) */
  function pxFootSnap(){
    var f=document.querySelector('#pxFoot .in');if(!f)return;var h=0;
    [].forEach.call(document.querySelectorAll('#doz_header_wrap ._fixed_header_section'),function(sct){var r=sct.getBoundingClientRect();if(r.height>h)h=r.height;});
    var pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
    var m=Math.max(0,Math.round(h-pad))+'px';if(f.style.scrollMarginTop!==m)f.style.scrollMarginTop=m;}
  addEventListener('scroll',function(){clearTimeout(pxFootSnap.t);pxFootSnap.t=setTimeout(pxFootSnap,60);},{passive:true});
  addEventListener('resize',pxFootSnap);addEventListener('load',pxFootSnap);setTimeout(pxFootSnap,1000);

  /* 없어진 페이지(/shop-iphone18) 링크가 다른 위젯에 남아 있어도 아이폰 모델 페이지로 연결 (없는 주소로 가면 오류 화면이 뜸) */
  function pxDeadLinks(){[].forEach.call(document.querySelectorAll('a[href*="/shop-iphone18"]'),function(a){
    a.setAttribute('href',/m=duo/.test(a.getAttribute('href'))?'/model?model=iphone-duo':'/model?model=iphone-18-pro');});}
  function pxColLinks(){pxDeadLinks();[].forEach.call(document.querySelectorAll('a[href*="/collection"]'),function(a){
    if(a.host!==location.host||!/^\/collection\/?$/.test(a.pathname))return;
    a.setAttribute('href',/all\s*products|모든\s*제품|전체/i.test(a.textContent)?'/all-products':'/32');});}
  var pxT;new MutationObserver(function(){clearTimeout(pxT);pxT=setTimeout(function(){pxNScan();pxColLinks();},120);}).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',function(){pxNScan();pxColLinks();});setTimeout(function(){pxNScan();pxColLinks();},800);pxColLinks();


  /* ===== 사이트 하단(푸터) 만들기 — 내용은 여기서만 고치면 됨 ===== */
  var FOOT={
    groups:[
      ['고객 지원',[['공지사항','/notice'],['고객 문의','/contact'],['이메일 문의','mailto:changeon1031@gmail.com']]],
      ['쇼핑',[['전체 제품','/'],['아이폰 18 Pro','/#iphone-18-pro'],['아이폰 Duo','/#iphone-duo'],['아이패드 Pro','/#ipad-pro-11'],['맥북 Pro','/#macbook-pro-14'],['장바구니','/shop_cart']]],
      ['브랜드 소개',[['우리의 스토리','/story'],['알칸타라 소개','/34'],['ABOUT','/about']]],
      /* (보관) 개편 전: 쇼핑 SHOP 컬렉션 /32 · 전체 제품 /all-products · 케이스 /cases · 가방 /bags / 브랜드 소개 룩북 /33 */
      ['연결','SNS'],
      ['배송 정책','POLICY']     /* 소식 받기 안내 + SNS 아이콘 */
    ],
    /* 소식 받기 안내 (SNS 아이콘 위 한 줄) */
    news:'최신 컬렉션과 캠페인 소식을 가장 먼저 받아보고 싶다면, <a href="javascript:;" class="px-join">회원가입</a> 후 소식 받기에 동의하세요.',
    /* SNS 주소를 넣으면 아이콘이 나타남 (비워두면 숨김) */
    /* SNS 순서·주소. 주소를 넣으면 눌렀을 때 그 계정으로 이동 (비워두면 아이콘만 보이고 눌러도 이동 안 함)
       예) instagram:'https://www.instagram.com/계정이름' */
    sns:{instagram:'',youtube:'',tiktok:'',facebook:''},
    biz:['상호명: 라이즈업','대표자: 김찬휘','사업장주소: 경상남도 김해시 가락로 301 (구산동, 유신주택) 가동 509호','연락처: 01082078732',
         '사업자등록번호: 2181664402','통신판매업신고번호: 2026-경남김해-0696호','대표자 이메일: kimchanhui12@gmail.com','호스팅 제공자: (주)아임웹','개인정보 보호책임자: 김찬휘'],
    bizCheck:'https://www.ftc.go.kr/bizCommPop.do?wrkr_no=2181664402',
    /* 배송·교환·환불 안내 (토스페이 심사 대응 2026-12-11) */
    policy:[['배송','CJ대한통운 · 무료배송<br>결제 후 2~3영업일 내 출고'],['교환·반품','상품 수령 후 7일 이내 신청<br>단순 변심 시 반품 왕복 10,000원 · 교환 5,000원'],['반품·교환지','경상남도 김해시 가락로 301 가동 509호'],['환불','반품 회수 확인 후 3영업일 이내<br>결제 수단으로 환불']],
    story:{img:'/st_banner.webp',href:'/story',eb:'Our Story',title:'Our Story',text:'스포츠카 실내에서 시작된 감촉을, 매일 손에 닿는 물건으로.'}
  };
  if(!RB_MODE){   /* 개편 전 푸터로 복구 */
    FOOT.groups[1]=['쇼핑',[['SHOP 컬렉션','/32'],['전체 제품','/all-products'],['케이스','/cases'],['가방','/bags'],['장바구니','/shop_cart']]];
    FOOT.groups[2]=['브랜드 소개',[['우리의 스토리','/story'],['알칸타라 소개','/34'],['룩북','/33'],['ABOUT','/about']]];
  }
  var SNSN={instagram:'Instagram',facebook:'Facebook',youtube:'YouTube',tiktok:'TikTok',kakao:'카카오톡 채널'};
  var SNSI={facebook:'<svg viewBox="0 0 24 24"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',instagram:'<svg viewBox="0 0 24 24"><path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.6c2.7 0 3 0 4.1.1 2.8.1 4.1 1.4 4.2 4.2.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.8-1.4 4.1-4.2 4.2-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.8-.1-4.1-1.4-4.2-4.2C3.6 15 3.6 14.7 3.6 12s0-3 .1-4.1C3.8 5.1 5.1 3.8 7.9 3.7 9 3.6 9.3 3.6 12 3.6zM12 2c-2.7 0-3.1 0-4.2.1C4.2 2.3 2.3 4.2 2.1 7.8 2 8.9 2 9.3 2 12s0 3.1.1 4.2c.2 3.6 2.1 5.5 5.7 5.7 1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1c3.6-.2 5.5-2.1 5.7-5.7.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.2-3.6-2.1-5.5-5.7-5.7C15.1 2 14.7 2 12 2z"/></svg>',
    youtube:'<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15V9l5.8 3-5.8 3z"/></svg>',
    tiktok:'<svg viewBox="0 0 24 24"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.1-2.8V9.2a6.3 6.3 0 1 0 5.5 6.2V8.6a8 8 0 0 0 4.4 1.3V6.5a4.4 4.4 0 0 1-4.4-4.5z"/></svg>',
    kakao:'<svg viewBox="0 0 24 24"><path d="M12 3C6.5 3 2 6.5 2 10.8c0 2.8 1.9 5.2 4.7 6.6l-1 3.6c-.1.3.3.6.6.4l4.3-2.8c.5.1.9.1 1.4.1 5.5 0 10-3.5 10-7.9S17.5 3 12 3z"/></svg>'};
  function buildFoot(){
    var wrap=document.getElementById('doz_footer_wrap');if(!wrap||document.getElementById('pxFoot'))return;
    var pm='<svg viewBox="0 0 24 24"><path class="h" d="M12 5v14M5 12h14"/><path class="v" d="M5 12h14"/></svg>';
    var sns=Object.keys(FOOT.sns).map(function(k){var u=FOOT.sns[k];return u?'<a href="'+u+'" target="_blank" rel="noopener" aria-label="'+SNSN[k]+'">'+SNSI[k]+'</a>'
      :'<a href="javascript:;" class="off" aria-label="'+SNSN[k]+' (준비 중)" tabindex="-1">'+SNSI[k]+'</a>';}).join('');
    var onStory=/^\/story/.test(location.pathname);
    var f=document.createElement('div');f.id='pxFoot';
    f.innerHTML='<div class="in">'+(BRAND?'<a class="wm" href="/">'+BRAND+'</a>':'')
      +'<div class="sns top">'+sns+'</div>'                                   /* 고객 지원 위 SNS 줄 */
      +'<div class="cols">'
      +FOOT.groups.map(function(g){
        var body=g[1]==='SNS'
          ?'<div class="cn"><p>'+FOOT.news+'</p><div class="sns">'+sns+'</div></div>'   /* 연결: 소식 받기 + SNS */
          :g[1]==='POLICY'
          ?'<ul>'+[['배송 안내','#policy-ship'],['교환·반품 안내','#policy-return'],['환불 안내','#policy-refund']].map(function(l){return '<li><a href="'+l[1]+'">'+l[0]+'</a></li>';}).join('')+'</ul>'   /* 배송 정책 → 정책 페이지(아래 RB 정책 페이지 블록) */
          :'<ul>'+g[1].map(function(l){return '<li><a href="'+l[1]+'">'+l[0]+'</a></li>';}).join('')+'</ul>';
        return '<div class="grp'+(g[1]==='SNS'?' sg':'')+'"><h4><button type="button"><span>'+g[0]+'</span>'+pm+'</button></h4>'+body+'</div>';}).join('')+'</div>'
      +'<div class="legal"><a href="/?mode=policy">이용약관</a><a class="b" href="/?mode=privacy">개인정보처리방침</a></div>'
      +'<p class="biz">'+FOOT.biz.map(function(t){return '<span>'+t+'</span>';}).join('<i>|</i>')
      +'<i>|</i><span><a href="'+FOOT.bizCheck+'" target="_blank" rel="noopener">사업자정보확인</a></span><br><span class="cp">© '+new Date().getFullYear()+(BRAND?' '+BRAND:'')+'. All rights reserved.</span></p></div>'
      +(onStory?'':'<a class="os" href="'+FOOT.story.href+'"><span class="osi"><span class="tx"><em>'+FOOT.story.eb+'</em><b>'+FOOT.story.title+'</b><p>'+FOOT.story.text+'</p><u>더 알아보기</u></span>'
        +'<span class="ph"><img src="'+BASE+FOOT.story.img+VER+'" alt="Our Story" loading="lazy"></span></span></a>');
    wrap.appendChild(f);
    [].forEach.call(f.querySelectorAll('.grp h4 button'),function(b){b.onclick=function(){if(window.innerWidth>=900)return;var g=b.closest('.grp'),o=!g.classList.contains('op');[].forEach.call(f.querySelectorAll('.grp.op'),function(x){x.classList.remove('op');});if(o)g.classList.add('op');};});
    /* '회원가입' → 아임웹 기본 가입 창 열기 (이미 로그인했으면 마이페이지) */
    [].forEach.call(f.querySelectorAll('.px-join'),function(a){a.onclick=function(e){e.preventDefault();
      var j=[].filter.call(document.querySelectorAll('a,button'),function(x){return /^\s*(JOIN|회원가입)\s*$/i.test(x.textContent)&&!f.contains(x);})[0];
      if(!j)j=[].filter.call(document.querySelectorAll('a,button'),function(x){return /^\s*(MY|마이페이지)\s*$/i.test(x.textContent)&&!f.contains(x);})[0];
      if(j){j.click();}else{location.href='/shop_mypage';}};});
  }
  if(document.readyState!=='loading')buildFoot();else document.addEventListener('DOMContentLoaded',buildFoot);
  setTimeout(buildFoot,600);

  var el=document.createElement('div');el.id='pxMenu';el.innerHTML=html;
  function mount(){if(!document.body)return setTimeout(mount,30);document.body.appendChild(el);}
  mount();

  var main=el.querySelector('.view.main');
  function open(){el.classList.add('on');document.documentElement.classList.add('px-lock');}
  function close(){el.classList.remove('on');document.documentElement.classList.remove('px-lock');
    setTimeout(function(){showSub(-1);},260);}
  function showSub(i){[].forEach.call(el.querySelectorAll('.view.sub'),function(s){s.classList.toggle('on',+s.dataset.i===i);});
    main.classList.toggle('away',i>=0);}
  el.querySelector('.x').onclick=close; el.querySelector('.dim').onclick=close;
  [].forEach.call(el.querySelectorAll('[data-sub]'),function(b){b.onclick=function(){showSub(+b.dataset.sub);};});
  [].forEach.call(el.querySelectorAll('.bk'),function(b){b.onclick=function(){showSub(-1);};});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&el.classList.contains('on'))close();});
  /* 메인에서 '/#기기' 링크를 누르면 페이지 이동이 없으므로 메뉴를 직접 닫음 (메인 화면이 그 기기 색상 화면으로 바뀜) */
  [].forEach.call(el.querySelectorAll('a[href^="/#"]'),function(a){a.addEventListener('click',function(){if(location.pathname==='/'||location.pathname==='')close();});});

  /* 하위 화면 넘기기 (버튼·점·손가락 밀기) */
  [].forEach.call(el.querySelectorAll('.view.sub'),function(s){
    var trk=s.querySelector('.trk'),pg=trk.children.length,cur=0,dots=s.querySelectorAll('.dots i'),pv=s.querySelector('.pv'),nx=s.querySelector('.nx');
    function go(k){cur=Math.max(0,Math.min(pg-1,k));trk.style.transform='translateX('+(-100*cur)+'%)';
      [].forEach.call(dots,function(d,j){d.className=j===cur?'on':'';});if(pv){pv.disabled=cur===0;nx.disabled=cur===pg-1;}}
    if(pv){pv.onclick=function(){go(cur-1);};nx.onclick=function(){go(cur+1);};}
    var sx=0,sy=0,mv=false;
    trk.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;mv=false;},{passive:true});
    trk.addEventListener('touchmove',function(e){if(Math.abs(e.touches[0].clientX-sx)>Math.abs(e.touches[0].clientY-sy))mv=true;},{passive:true});
    trk.addEventListener('touchend',function(e){if(!mv)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));});
  });

  /* 아임웹 기본 삼단바를 누르면 이 메뉴를 엶 (PC·모바일 공통) */
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest&&e.target.closest('[onclick*="SLIDE_MENU"],[onclick*="slideNavToggle"],.icon-menu');
    if(!t||el.contains(t)||t.closest('.slide-close,.pc-navbar-toggle,.close'))return;   /* 아임웹 기본 메뉴 안의 닫기 버튼은 제외 */
    e.preventDefault();e.stopImmediatePropagation();open();
  },true);
})();

}catch(e){try{console.error("[rb-footer 1]",e)}catch(_){}}

/* [2] (function(){ var idx=+(new URLSearchParams(location.search */
try{

(function(){
  var idx=+(new URLSearchParams(location.search).get('idx')||0);
  if(!/^\/shop/.test(location.pathname)||!idx)return;
  /* 고딕 글꼴(프리텐다드) — 상세페이지에서만 불러옴 */
  document.documentElement.classList.add('px-pd');
  var fl=document.createElement('link');fl.rel='stylesheet';
  fl.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
  document.head.appendChild(fl);

  /* 상품명 위 'PELLIS · IPHONE 18 PRO' → 'IPHONE 18 PRO' (브랜드명 확정 전까지 브랜드 표기 빼기) */
  function fixEye(){[].forEach.call(document.querySelectorAll('.plx-eye:not(.px-ok)'),function(e){
    var t=e.textContent.replace(/^\s*PELLIS\s*·?\s*/i,'');if(t){e.textContent=t;e.classList.add('px-ok');}else{e.remove();}});}
  /* 상품 소개글에서 '자동차 인테리어 등에 쓰이는 소재입니다.' 문장 빼기 (상품 설명 원문은 관리자에 그대로 있음) */
  function noCar(){[].forEach.call(document.querySelectorAll('.goods_summary'),function(g){
    /* 소개글 줄 구분: 첫 문장(px-ld) / ✓ 특징 줄(px-ft) — 위 CSS로 모든 상품 같은 모양 */
    [].forEach.call(g.querySelectorAll('.fr-view p'),function(p,n){var f=p.firstElementChild;
      if(f&&f.tagName==='SPAN'&&/width:\s*18px/.test(f.getAttribute('style')||'')&&(f.textContent.trim()==='✓'||/plx-nock/.test(f.className)||!f.textContent.trim())){
        if(!p.classList.contains('px-ft')){p.classList.add('px-ft');f.classList.add('px-ck');}}
      else if(!p.classList.contains('px-ld')&&f&&f.tagName==='SPAN'&&/font-weight:\s*500/.test(f.getAttribute('style')||'')&&!g.querySelector('.px-ld'))p.classList.add('px-ld');});
    var w=document.createTreeWalker(g,NodeFilter.SHOW_TEXT,null),n;
    while((n=w.nextNode())){if(/자동차/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\s*자동차 인테리어[^.]*\.\s*/g,'');}});}
  /* MODEL 선택: 상품 설명 안의 기종 목록을 '누르면 펼쳐지는 목록'으로 바꿔 보여줌
     · 맨 위 '내 기종'(✓ 지금 보는 기종), 그 아래 'iPhone 18 시리즈 / 17 시리즈 / 16 시리즈' 묶음
     · 이동 주소는 원래 목록의 색상별 상품 주소를 그대로 사용 (같은 색상으로 이동)
     · LINEUP: 화면에 보일 기종 순서와 이름. 상품이 아직 없는 기종은 '준비 중'으로 표시(누를 수 없음)
     · DUO: iPhone Duo 색상별 상품 번호 — 모든 아이폰 페이지에서 같은 색상의 Duo로 이동 */
  var LINEUP=[
    ['iPhone 18 시리즈',[['iPhone 18 Pro Max'],['iPhone 18 Pro'],['iPhone 18 Max'],['iPhone 18'],['iPhone Duo']]],
    ['iPhone 17 시리즈',[['iPhone 17 Pro Max'],['iPhone 17 Pro'],['iPhone 17 Air','iPhone Air'],['iPhone 17']]],
    ['iPhone 16 시리즈',[['iPhone 16 Pro Max'],['iPhone 16 Pro'],['iPhone 16 Plus'],['iPhone 16']]]
  ];
  var DUO={'Deep Black':388,'Space Gray':389,'Wine Red':386,'Navy Blue':385,'Ocean Blue':384,'Nardo Gray':387,'Orange':383,'Midnight Green':382,'Chocolate Brown':381};
  var CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  function idxOf(h){var m=(h||'').match(/[?&]idx=(\d+)/);return m?m[1]:'';}
  function modelChips(){[].forEach.call(document.querySelectorAll('.goods_summary details:not(.px-mdl-src)'),function(dt){
    var as=dt.querySelectorAll('a[href]');if(!as.length)return;
    var map={};[].forEach.call(as,function(a){map[a.textContent.trim()]=a.getAttribute('href');});
    var names=Object.keys(map);if(!names.every(function(n){return /^iPhone\b/i.test(n);}))return;   /* 지금은 아이폰만 */
    var pidx=idxOf(location.search),title=document.title.split(' : ')[0],col=(title.split(' - ').pop()||'').trim();
    if(!map['iPhone Duo']&&DUO[col])map['iPhone Duo']='/shop_view?idx='+DUO[col];
    if(/^iPhone Duo/i.test(title))map['iPhone Duo']=location.pathname+location.search;
    var cur='',curName=((dt.querySelector('summary span')||{}).textContent||'').trim();
    LINEUP.forEach(function(g){g[1].forEach(function(m){var h=map[m[0]]||(m[1]&&map[m[1]]);if(h&&idxOf(h)===pidx)cur=m[0];});});
    if(!cur)LINEUP.forEach(function(g){g[1].forEach(function(m){if(m[0]===curName||m[1]===curName)cur=m[0];});});
    function it(m){var h=map[m[0]]||(m[1]&&map[m[1]]);
      if(m[0]===cur)return '<span class="it on" aria-current="true">'+m[0]+'</span>';
      return h?'<a class="it" href="'+h+'">'+m[0]+'</a>':'<span class="it na">'+m[0]+'<em>준비 중</em></span>';}
    var html=(cur?'<span class="gh">내 기종</span>'+it([cur]):'');
    LINEUP.forEach(function(g){var rows=g[1].filter(function(m){return m[0]!==cur;});if(rows.length)html+='<span class="gh">'+g[0]+'</span>'+rows.map(it).join('');});
    var w=document.createElement('div');w.className='px-mdd';
    w.innerHTML='<button type="button" class="tg" aria-expanded="false"><span>'+(cur||curName||'기종 선택')+'</span>'+CHEV+'</button><div class="pn" role="listbox">'+html+'</div>';
    var tg=w.querySelector('.tg');
    tg.onclick=function(e){e.stopPropagation();var o=w.classList.toggle('op');tg.setAttribute('aria-expanded',o);};
    document.addEventListener('click',function(e){if(!w.contains(e.target)){w.classList.remove('op');tg.setAttribute('aria-expanded','false');}});
    dt.classList.add('px-mdl-src');dt.parentNode.insertBefore(w,dt.nextSibling);    /* MODEL 옆 글자도 'iPhone Air' → 'iPhone 17 Air' */
    [].forEach.call(dt.parentNode.querySelectorAll('p span'),function(sp){if(sp.textContent.trim()==='iPhone Air')sp.textContent='iPhone 17 Air';});
  });}
  var eyeMo=new MutationObserver(function(){fixEye();noCar();modelChips();});
  function eyeStart(){fixEye();noCar();modelChips();eyeMo.observe(document.body,{childList:true,subtree:true});setTimeout(function(){eyeMo.disconnect();},15000);}
  if(document.body)eyeStart();else document.addEventListener('DOMContentLoaded',eyeStart);

  /* 자주 묻는 질문: 상품 설명 안의 FAQ를 푸터 '연결' 바로 밑으로 옮김 (상품마다 내용이 달라 상품 설명에서 그대로 가져옴) */
  function moveFaq(){
    var cols=document.querySelector('#pxFoot .cols');if(!cols)return false;if(cols.querySelector('.grp.fq'))return true;
    var acc=[].filter.call(document.querySelectorAll('#prod_detail_body .plx-acc'),function(a){return /^\s*FAQ/.test(a.textContent);})[0];
    if(!acc)return false;
    var qa=[].map.call(acc.querySelectorAll('details'),function(dt){var q=dt.querySelector('summary span'),a=dt.querySelector('p');
      return q&&a?'<div class="qa"><b>'+q.innerHTML+'</b><span>'+a.innerHTML+'</span></div>':'';}).join('');
    if(!qa)return false;
    var g=document.createElement('div');g.className='grp fq';
    g.innerHTML='<h4><button type="button"><span>자주 묻는 질문</span><svg viewBox="0 0 24 24"><path class="h" d="M12 5v14M5 12h14"/><path class="v" d="M5 12h14"/></svg></button></h4><div class="fqb">'+qa+'</div>';
    cols.appendChild(g);
    g.querySelector('button').onclick=function(){if(innerWidth<900)g.classList.toggle('op');};
    return true;
  }
  var faqMo=new MutationObserver(function(){if(moveFaq())faqMo.disconnect();});
  function faqStart(){if(!moveFaq()){faqMo.observe(document.body,{childList:true,subtree:true});setTimeout(function(){faqMo.disconnect();},20000);}}
  if(document.body)faqStart();else document.addEventListener('DOMContentLoaded',faqStart);

  var C='https://cdn-optimized.imweb.me/upload/S20261007f588fffea0abb/';
  /* 상품 목록: 번호 → [이름, 분류, 가격, 대표사진] */
  var P={
    342:['iPhone 18 Pro Case','케이스',119000,'e520289f2a6f0.jpg'],
    389:['iPhone Duo Case','케이스',129000,'a767c4008afcf.jpg'],
    175:['AirPods Pro 3 Case','케이스',71000,'8ec2b5f35add8.jpg'],
    192:['AirPods Max Case','케이스',190000,'de5c21c57524b.jpg'],
    209:['MacBook Pro 14 Case','케이스',328000,'6b446000e70c0.jpg'],
    276:['iPad Pro 11 Case','케이스',250000,'7fac858a4402c.jpg'],
    374:['Apple Watch Band','케이스',97000,'d001151c5f77d.jpg'],
    351:['Backpack','가방',553000,'97623db401683.jpg'],
    368:['Laptop Bag','가방',400000,'4f587ae503d36.jpg'],
    352:['Duffle Bag','가방',629000,'5ea20f36dd54b.jpg'],
    350:['Washbag','가방',173000,'ee0cc887c04b1.jpg'],
    148:['Card Wallet','지갑',77000,'a40793396bb32.jpg'],          /* 맥세이프에 붙이는 카드 월렛 */
    360:['Alcantara Card Wallet','지갑',82000,'c60d5ed1c050c.jpg'],
    333:['Pouch','지갑',173000,'b50c50e11785c.jpg'],
    370:['Lumbar Cushion','차',249000,'fe6196b26aaaa.jpg'],
    369:['Head Rest','차',173000,'2140590bca140.jpg'],
    357:['Keychain','차',82000,'fe334364469f9.jpg']
  };
  /* 룩을 완성하세요: 이 상품을 보고 있을 때 보여줄 4개 */
  var LOOK={
    342:[148,175,192,276], 389:[148,175,192,276],          /* 휴대폰 케이스 → 카드 월렛·에어팟·에어팟맥스·아이패드 */
    175:[342,148,192,374], 192:[342,175,148,276],          /* 에어팟 */
    209:[368,276,333,342], 276:[368,209,333,342],          /* 맥북·아이패드 */
    374:[342,175,148,192],                                 /* 워치 */
    351:[368,333,350,148], 368:[209,351,333,148],
    352:[350,351,333,357], 350:[352,333,351,148],          /* 가방 */
    148:[342,333,357,351], 360:[342,333,357,351], 333:[148,350,351,342],          /* 지갑·파우치 */
    370:[369,357,148,342], 369:[370,357,148,342], 357:[148,370,369,342]
  };
  var REC=[342,148,351,333];        /* 추천 상품 기본값 (아래 RECM에 없는 상품일 때만 사용) */
  /* 추천 상품: 보고 있는 상품 종류별로 관련 있는 것 4개 (색은 아래 색상 맞춤으로 자동) */
  var RECM={
    342:[148,175,276,374], 389:[148,175,276,374],          /* 휴대폰 케이스 → 카드 월렛·에어팟 케이스·아이패드 케이스·워치 스트랩 */
    175:[342,148,374,276], 192:[342,175,148,374],          /* 에어팟 */
    276:[209,342,148,175], 209:[276,368,342,175],          /* 아이패드·맥북 */
    374:[342,148,175,276],                                 /* 워치 */
    351:[352,368,350,333], 368:[351,352,209,333], 352:[351,350,368,333], 350:[352,333,351,368],   /* 가방 */
    148:[342,175,333,360], 360:[148,333,357,342], 333:[350,148,360,351],                         /* 지갑·파우치 */
    370:[369,357,148,360], 369:[370,357,148,360], 357:[370,369,148,333]                          /* 차량용품·키링 */
  };
  /* 갤럭시 케이스: 아이폰·맥세이프 대신 가방·노트북 가방·파우치 추천 (2026-12-14 대표 요청) */
  LOOK[390]=[351,368,352,333];RECM[390]=[368,351,333,352];
  /* ROYAL BLANC 개편 (2026-12): 사이트에 노출하는 전자기기 4종끼리만 추천 (가방·지갑 등은 메뉴에서 숨김) — 위 기존 표는 보관용 */
  if(window.RB_MODE!==false){   /* 메뉴 공통코드의 개편 스위치가 false면 개편 전 추천 그대로 */
  LOOK[342]=[389,276,209];LOOK[389]=[342,276,209];LOOK[276]=[209,342,389];LOOK[209]=[276,342,389];
    RECM[342]=[276,209,389];RECM[389]=[276,209,342];RECM[276]=[342,389,209];RECM[209]=[342,389,276];
    REC=[342,389,276,209];
  }
  /* 색상별 상품(번호가 다른 것)도 같은 종류로 묶기: 상품명 → 대표 번호 */
  var REP=[[/Galaxy/i,390],[/iPhone Duo/i,389],[/iPhone/i,342],[/AirPods Max/i,192],[/AirPods/i,175],[/MacBook/i,209],[/iPad/i,276],
    [/Watch/i,374],[/Backpack/i,351],[/Laptop Bag/i,368],[/Duffle/i,352],[/Washbag/i,350],[/^Card Wallet/i,148],
    [/Card Wallet/i,360],[/Pouch/i,333],[/Lumbar/i,370],[/Head ?Rest/i,369],[/Key ?chain/i,357]];
  function repOf(){var t=((document.querySelector('meta[property="og:title"]')||{}).content||document.title||'').split(' : ')[0];
    for(var i=0;i<REP.length;i++)if(REP[i][0].test(t))return REP[i][1];return 0;}
  /* 색상 맞춤 추천: 같은 상품의 색상별 번호·사진. 보고 있는 상품 색과 같은 색(없으면 가장 비슷한 색)을 추천
     한 가지 색만 있는 상품(가방·에어팟 맥스·차량용품)은 그대로 추천 */
  var VAR={
    342:[[341,'Deep Black','5aec181311789'],[342,'Space Gray','e520289f2a6f0'],[343,'Wine Red','3ec18bd4d227a'],[344,'Navy Blue','574fb46a8ae3f'],[345,'Ocean Blue','3943e9161f950'],[346,'Nardo Gray','63f117ce202ef'],[347,'Orange','69031e5382998'],[348,'Midnight Green','1647f0e59360f'],[349,'Chocolate Brown','7337006d5053d']],
    148:[[147,'Deep Black','4c4d1e1b124c0'],[148,'Space Gray','a40793396bb32'],[149,'Wine Red','a0f77db4be7d3'],[150,'Navy Blue','3850057d119a0'],[151,'Ocean Blue','ce3818cd6c508'],[152,'Nardo Gray','a7993fe8c3463'],[153,'Orange','86422409f8246'],[154,'Midnight Green','07d69083c9a4f'],[155,'Chocolate Brown','2532ea9ad131d']],
    175:[[174,'Deep Black','450b469ae20cc'],[175,'Space Gray','8ec2b5f35add8'],[176,'Wine Red','9f9ac17595370'],[177,'Navy Blue','da9029116ef47'],[178,'Ocean Blue','8793587c808b8'],[179,'Nardo Gray','130f7d512efa5'],[180,'Orange','b6fb1e56e0a21'],[181,'Midnight Green','819ee35998f0f'],[182,'Chocolate Brown','239f8dbdd799f']],
    333:[[332,'Deep Black','186f370cbd7d9'],[333,'Space Gray','b50c50e11785c'],[334,'Wine Red','cf2ade9063ed6'],[335,'Navy Blue','835d9263e5275'],[336,'Ocean Blue','2e65c30ef2f3b'],[337,'Nardo Gray','13fc6943402b9'],[338,'Orange','b3be810abf8d8'],[339,'Midnight Green','cee8b76aa037e'],[340,'Chocolate Brown','6b6e1d68612e5']],
    276:[[271,'Black','802db89a3c140'],[272,'Charcoal','2de727c03c35d'],[273,'Wine Red','6fb050fffbc66'],[274,'Deep Navy','655224b746e8e'],[275,'Blue','4779fd75f183b'],[276,'Grey','7fac858a4402c'],[277,'Green','82773a4d3a7e3'],[278,'Dark Brown','4bc4988b82c79']],
    209:[[206,'Charcoal','72f0ba531a0d4'],[207,'Deep Green','c81057617df05'],[208,'Blue','ebadd1a7b3ecb'],[209,'Grey','6b446000e70c0'],[210,'Dark Brown','dc9b9dc85e7db']],
    374:[[371,'Black','21d2c50f16e65'],[372,'Burgundy','1ab3cf3807139'],[373,'Blue','6e6246f51cf61'],[374,'Grey','d001151c5f77d'],[375,'Midnight Green','6b8eac46eef0d']],
    357:[[353,'Deep Black','9de84ff0fe9a5'],[354,'Midnight Green','828060cca91f7'],[355,'Ocean Blue','5ff57da624d9d'],[356,'Wine Red','0a831b77ca985'],[357,'Nardo Gray','fe334364469f9'],[358,'Navy Blue','18dcd8cfb8b63'],[359,'Chocolate Brown','3f6a7bfefe2a9']],
    360:[[360,'Space Gray','c60d5ed1c050c'],[361,'Deep Black','daae16be14d5c'],[362,'Wine Red','0f01960e23788'],[363,'Navy Blue','111755648b8c5'],[364,'Ocean Blue','4f795d66d035e'],[365,'Nardo Gray','a193339847a86'],[366,'Midnight Green','db7f3820037e8'],[367,'Chocolate Brown','f389b2b639426']]
  };
  /* 색 이름 → 대략적인 색값 (같은 색이 없을 때 가장 가까운 색을 찾는 데만 씀) */
  var HEX={'deep black':'1a1a1a','black':'141414','charcoal':'34343a','space gray':'4a4a4e','nardo gray':'7c7e80','grey':'808080',
    'wine red':'5a1f2b','burgundy':'6b1f2e','red':'7a2030','navy blue':'1e2a44','deep navy':'1b2438','navy':'1f2a40',
    'ocean blue':'2f5c9a','blue':'2f5fa0','deep blue':'284a80','orange':'c96a2c',
    'midnight green':'2f4a3c','deep green':'2e4a38','forest green':'2f5038','green':'3f6a4c','chocolate brown':'3a2a22','dark brown':'3b2b22'};
  function norm(c){return (c||'').toLowerCase().replace('space grey','space gray').trim();}
  function curColor(){var t=norm((document.querySelector('meta[property="og:title"]')||{}).content||document.title);
    var ks=Object.keys(HEX).sort(function(a,b){return b.length-a.length;});
    for(var i=0;i<ks.length;i++)if(t.indexOf(ks[i])>-1)return ks[i];return '';}
  function rgb(h){return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
  /* 색 계열과, 같은 색이 없을 때 넘어갈 순서 (예: 오렌지 → 브라운 → 레드) */
  var FAM={'deep black':'k','black':'k','charcoal':'g','space gray':'g','nardo gray':'g','grey':'g','wine red':'r','burgundy':'r','red':'r',
    'navy blue':'n','deep navy':'n','navy':'n','ocean blue':'b','blue':'b','deep blue':'b','orange':'o',
    'midnight green':'e','deep green':'e','forest green':'e','green':'e','chocolate brown':'w','dark brown':'w'};
  var NEXT={k:'kgn',g:'gkn',r:'rwo',n:'nbk',b:'bn',o:'owr',e:'enk',w:'wor'};
  function pick(rep,col){var v=VAR[rep];if(!v||!col||!FAM[col])return null;
    for(var i=0;i<v.length;i++)if(norm(v[i][1])===col)return v[i];          /* 1) 같은 색 */
    var a=rgb(HEX[col]),order=NEXT[FAM[col]];
    for(var j=0;j<order.length;j++){                                          /* 2) 같은 계열 → 가까운 계열 순서로, 그 안에서 가장 비슷한 색 */
      var best=null,bd=1e9;
      v.forEach(function(x){var c=norm(x[1]);if(FAM[c]!==order[j])return;var b=rgb(HEX[c]),d=Math.pow(a[0]-b[0],2)+Math.pow(a[1]-b[1],2)+Math.pow(a[2]-b[2],2);if(d<bd){bd=d;best=x;}});
      if(best)return best;}
    return null;}
  var COL=curColor();
  /* 추천 칸 하나: 대표 번호 → 색 맞춘 실제 상품 (번호, 이름, 색, 가격, 사진) */
  function variantOf(rep){var p=P[rep];if(!p)return null;var v=pick(rep,COL);
    return v?{id:v[0],n:p[0],c:v[1],pr:p[2],img:v[2]+'.jpg'}:{id:rep,n:p[0],c:'',pr:p[2],img:p[3]};}

  var KEY='pxRecent', MAX=8;

  function won(n){return '₩'+n.toLocaleString('ko-KR');}
  var MK='pxRecentMeta2',META={};try{META=JSON.parse(localStorage.getItem(MK)||'{}')||{};}catch(e){}
  function card(id){var p=P[id]||META[id];if(!p)return '';
    return '<a class="cd" href="/shop/?idx='+id+'"><span class="im"><img data-src="'+C+p[3]+'?w=600" alt="'+p[0]+'"></span>'
      +'<span class="nm">'+p[0]+'</span><span class="ct">Alcantara · '+p[1]+'</span><span class="pr">'+won(p[2])+'</span></a>';}
  function vcard(o){if(!o)return '';
    return '<a class="cd" href="/shop/?idx='+o.id+'"><span class="im"><img data-src="'+C+o.img+'?w=600" alt="'+o.n+(o.c?' '+o.c:'')+'"></span>'
      +'<span class="nm">'+o.n+'</span><span class="ct">Alcantara · '+(o.c||(P[o.id]||P[repOf()]||['','',''])[1]||'')+'</span><span class="pr">'+won(o.pr)+'</span></a>';}
  function sec(cls,eb,tt,inner,extra){return '<section class="sec '+cls+'"><div class="hd"><div><em>'+eb+'</em><h3>'+tt+'</h3></div>'+(extra||'')+'</div>'+inner+'</section>';}

  /* 최근 본 상품 기록 (이 브라우저에만 저장) */
  var list=[];try{list=JSON.parse(localStorage.getItem(KEY)||'[]')||[];}catch(e){}
  var seen=list.filter(function(i){return i!==idx&&(P[i]||META[i]);});
  try{localStorage.setItem(KEY,JSON.stringify([idx].concat(seen).slice(0,MAX+1)));}catch(e){}

  /* 지금 보는 상품 정보 저장 (색상별 상품도 최근 본 상품에 나오도록) */
  function remember(){
    if(P[idx])return;var r=P[repOf()];
    var t=((document.querySelector('meta[property="og:title"]')||{}).content||'').split(' : ')[0].trim();
    /* 사진은 상품 대표 사진(og:image)을 씀. 갤러리 사진은 다른 스크립트가 주소를 바꿔 두는 경우가 있어 쓰지 않음 */
    var f=((document.querySelector('meta[property="og:image"]')||{}).content||'').split('/').pop().split('?')[0];
    if(!t||!/^[0-9a-f]{8,}\.\w+$/i.test(f))return;
    var q=t.split(' - '),cs=/^Alcantara Case$/i.test(q[1]||''),col=(q[q.length-1]||'').trim();
    if(!cs&&!r)return;
    var pe=document.querySelector('.pay_detail .real_price'),pr=pe?+pe.textContent.replace(/[^0-9]/g,''):0;
    var nm=cs?q[0]+' Case'+(q[2]?' · '+q[2].trim():''):r[0]+(q.length>1&&!/Alcantara/i.test(col)?' · '+col:'');
    META[idx]=[nm,r?r[1]:'케이스',pr||(r?r[2]:0),f];
    if(!META[idx][2]){delete META[idx];return;}
    var ks=Object.keys(META);if(ks.length>40)delete META[ks[0]];
    try{localStorage.setItem(MK,JSON.stringify(META));}catch(e){}
  }
  /* 사진 배경 흰색 처리: 사진 가장자리에서 시작해 밝고 색이 거의 없는 배경만 따라가며 흰색으로 바꿈 (제품 자체는 그대로)
     한 번 처리한 사진은 이 브라우저 창이 열려 있는 동안 저장해 두어 다시 처리하지 않음. 실패하면 원본 사진을 그대로 보여줌 */
  var wq=Promise.resolve();
  function whiten(img){if(window.__rbFast){var u0=img.getAttribute('data-src');if(u0){img.src=u0;img.classList.add('px-w');}return;}
    var url=img.getAttribute('data-src');if(!url)return;var key=(window.__pxCut?'pxN:':'pxW:')+url.split('/').pop();
    function show(src){img.onload=function(){img.classList.add('px-w');};img.onerror=function(){img.src=url;img.classList.add('px-w');};img.src=src;}
    try{var hit=sessionStorage.getItem(key);if(hit){show(hit);return;}}catch(e){}
    wq=wq.then(function(){return fetch(url).then(function(r){return r.blob();}).then(createImageBitmap).then(function(bm){
      /* 공통 사진 처리(메뉴 공통코드의 pxCut): 배경 투명·얼룩 제거·같은 크기 상자 정렬·그림자 → 모든 카드의 제품 크기와 위치가 같아짐 */
      if(window.__pxCut){var oc=window.__pxCut(bm);if(oc){var o2=oc.toDataURL('image/webp',0.9);try{sessionStorage.setItem(key,o2);}catch(e){}show(o2);return;}}
      var W=bm.width,H=bm.height,c=document.createElement('canvas');c.width=W;c.height=H;
      var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bm,0,0);
      var id=x.getImageData(0,0,W,H),dd=id.data,N=W*H,bg=new Uint8Array(N),st=new Int32Array(N),sp=0,k,i;
      function L(q){return Math.min(dd[q*4],dd[q*4+1],dd[q*4+2]);}
      function S(q){return Math.max(dd[q*4],dd[q*4+1],dd[q*4+2])-L(q);}
      function nd(q,p){return Math.abs(dd[q*4]-dd[p*4])+Math.abs(dd[q*4+1]-dd[p*4+1])+Math.abs(dd[q*4+2]-dd[p*4+2]);}
      function t(q,p){if(bg[q]||L(q)<150||S(q)>30||(p!==q&&nd(q,p)>9))return;bg[q]=1;st[sp++]=q;}
      for(k=0;k<W;k++){t(k,k);t((H-1)*W+k,(H-1)*W+k);}for(k=0;k<H;k++){t(k*W,k*W);t(k*W+W-1,k*W+W-1);}
      while(sp){var q=st[--sp],X=q%W;if(X>0)t(q-1,q);if(X<W-1)t(q+1,q);if(q>=W)t(q-W,q);if(q<N-W)t(q+W,q);}
      var o=new Uint8ClampedArray(dd);
      for(k=0;k<N;k++){i=k*4;if(bg[k]){o[i]=o[i+1]=o[i+2]=255;continue;}
        var X2=k%W,nb=(X2>0&&bg[k-1])||(X2<W-1&&bg[k+1])||(k>=W&&bg[k-W])||(k<N-W&&bg[k+W]);
        if(nb&&L(k)>120&&S(k)<40){o[i]=dd[i]+(255-dd[i])*.6;o[i+1]=dd[i+1]+(255-dd[i+1])*.6;o[i+2]=dd[i+2]+(255-dd[i+2])*.6;}}   /* 경계 부드럽게 */
      id.data.set(o);x.putImageData(id,0,0);
      var out=c.toDataURL('image/webp',0.88);try{sessionStorage.setItem(key,out);}catch(e){}
      show(out);
    }).catch(function(){show(url);});});
  }
  function whitenAll(root){
    var imgs=root.querySelectorAll('.cd img[data-src]');
    if(!('IntersectionObserver' in window)){[].forEach.call(imgs,whiten);return;}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);whiten(e.target);}});},{rootMargin:'600px'});
    [].forEach.call(imgs,function(im){io.observe(im);});
  }
  function build(){
    var wrap=document.getElementById('doz_footer_wrap');
    if(!wrap||document.getElementById('pxPD'))return;
    remember();
    var me=repOf()||idx;
    var look=(LOOK[idx]||LOOK[me]||REC).filter(function(i){return i!==idx&&i!==me;}).slice(0,4).map(variantOf).filter(function(o){return o&&o.id!==idx;});
    var rec=(RECM[idx]||RECM[me]||REC).filter(function(i){return i!==idx&&i!==me;}).slice(0,4).map(variantOf).filter(function(o){return o&&o.id!==idx;});
    var d=document.createElement('div');d.id='pxPD';
    d.innerHTML=
       sec('lk','Complete the Look','룩을 완성하세요','<div class="grid">'+look.map(vcard).join('')+'</div>')
      +(seen.length?sec('rv','Recently Viewed','최근 본 상품','<div class="rail">'+seen.slice(0,MAX).map(card).join('')+'</div>','<button type="button" class="clr">기록 지우기</button>'):'')
      +sec('rc','Recommended','추천 상품','<div class="grid">'+rec.map(vcard).join('')+'</div>','<a class="all" href="/all-products">전체 보기</a>');
    /* 위치: 상품 정보 바로 아래, '상세정보·구매평·Q&A' 탭보다 위.
       PC·모바일은 아임웹이 탭 영역을 따로 그리므로 지금 보이는 쪽 앞에 넣고, 화면 폭이 바뀌면 다시 맞춤 */
    function place(){
      var t=[].filter.call(document.querySelectorAll('.categorize-mobile._categorize_mobile,.categorize.review-box'),function(e){return e.offsetParent;})[0];
      if(t){if(d.nextElementSibling!==t)t.parentNode.insertBefore(d,t);d.className='in-form';}
      else if(!d.parentNode){wrap.insertBefore(d,wrap.firstChild);d.className='';}
    }
    place();var lw=innerWidth;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;place();}});
    whitenAll(d);
    var clr=d.querySelector('.clr');
    if(clr)clr.onclick=function(){try{localStorage.setItem(KEY,JSON.stringify([idx]));}catch(e){}var r=d.querySelector('.rv');if(r)r.remove();};
  }
  if(document.readyState!=='loading')build();else document.addEventListener('DOMContentLoaded',build);
  setTimeout(build,600);
})();

}catch(e){try{console.error("[rb-footer 2]",e)}catch(_){}}

/* [3] RB 로고 정리 (2026-12-03): 상단 배경에 깔린 큰 로고 제거 + 로고를 선명한 SVG로 교체 */
try{

(function(){
  var G="H4sIAAAAAAAC/91Xy44VOQz9lejOZmZRdJzYSYxoFrMuFrVlhzTQIDUPQYvm8+ccp+reBjG0ZotaXfbNy88cO8++fL1J397ffvhyfXp7d/fp6dXV/f39k/v65OPnm6uSc77CilP6+u71/d8fv12fljJyWmRITjK8jVSk5NPzZzfpzbvb2+vTH6L8w8inV3dv093nVx++vPn4+f31KdjbV3ev/8wp/3VK/1yfXnSRlFfr8Vmqr6WXg4g24eiZWs5rLx7MNoYGkyRnwRrzTUS4WkYSGdhfq25StC34eJqciM8xH85lYDJ3FltGwUiWvHSv68FsXmXpMHNU/G553SnGx9JNKb4vvZT1YDbJnpc2Ko6vZWkycHzXxYwjwxftDSrkCjuhacm61CIcsaWocgQmdqopMEI4Qh2MevtSW5KaM+i60w2GljkOL2nFb1hPizWXxXy9UGkLFaxeFkzXig9OHdgqkCL0yLpT+mTEeO59oYIZPrJCg6FWbpv3gQh4csSqFPxuON1r8mbQRvFboY0lt7FYLpubLNawvoylFXgWlrfe0rCy9Dy2AWu65gSedD2oejtTpAZSZicpv3zBwUiQWNU5bqTbwDLQNKDlQAxcdRnWoK0vXhklqQtjliYXiREcvB2r4N4e2+DPGueIwns8mBITJYXoM3Mo8/J09av0lz7K5QYYrhCMDbK1rCBJB7Njqw1xwjhEI002caQK7x0cqZahbl+MaczEs7zuNMadkTNaaAidwxrxnMqApsXbVjuNyCWpT2u2RrMMsqFJMOvBIFA2pyIFYjXSUucBcFeeZ0qVNsUIFZ+SFUEMXciEkjszp0L9ioQJe3APpoGl7haLKT0guYZDXEqaKoK8fBEatqloAyLAghbp1jucUBk5hrfzYlFn6FfVeC/hQK4BbCwtM93BhHY7M6eGQ3FcA9iCfMV+WCqGA3LDWCHkhEdqQ9ZbZn7oNjo9M3Q6Esx6MFvTMqes9bk43M/tqvuJSmdTSB19yq3NQxNS6rjTGKfyFUGlNUo0gHmqEvYq/QEH2HRIq0b3TGc9kqG1YeWRobDWgM9M+fjy9jU9k16AGXsWrZovlHDdmIJnJmZsXzK0LiMDN4EdcwTXrz/kuA9e+o6L2dL3wwYgpjcNCnWo6UEBDr+20VQe3MIWKe6Ad5mMVI2CBNn1oLB/eJnfKQdwDsrYaxur1hYUiMph9bGTH2rcdN4hEyAGXLfcV9YU0p4DhnTdJx6xBDXxYokQkr8XV8dBflpSGcQLEzFq5cJQ00ozt2H07sRvFDXWXUfpyMzqgB2UHdQ1jABvSvf9xvHCABZ4xdcHjF2YR2NFWXYJVm7/00JUptk0uB9NQ6wV3mqUNyAPlSQH1F/P3JxFWGhlQ/1gak4G5ayiQchpoIz1XtadQkbkZJTFrrLulG0B6xxrLQLfCuCnVAC49hQMmqb1YOaUEH4yagrA1eFFlkZaHl9kDYLT7Ryk1nkHtm6MVUIzAy2nwTUnJyYAI52FJaO+gSqhHdQYU8w3KbG+DYvtHVWTp0FG4uGUddBd9lTinCpwBy66km5s1Oie7uys4HoAxzBogtx2SkYBcadmgEtYOSttQc/BFdC5xRbUXo0zcP1rHBq1l1JC7Jk5FHksk6T1/ptfllpK/j2QDZ1Ozg8KERutWQu8PeRmVRh24dhTRScHWilUzYKBejZjDPKD9jOApf3H28NUd6FF2eK2yRwV6zsOyx6zrQEZLmHyHm1gkM3GiDawskRu7P8Ery5xqG86+z425z/r+3qNdehf+txY94NE58F7l+d97/J2Bld/7/KICehS2EJ11up4tyD+fDasD7hiRwyKy0MuD8bAJrdDWSHoSmf7Ofgg4tOmdl4I8dkKefSWcMmILoCIujNb8zKnWmawgVPQE/sBTBqdmI5No/nE+6nSesRg9k142/y0b5K5UIGRGveuxVHF6jwbzycKGx7C4WwqU8Y6CRrRxkGHz4y3G7A4+FqafoZ99IPjLrO5KY0PPjZObEcLWm8VXy9MlQuT6MROlAcc0CLbAiHmw4sdHGTnNCPIJphJdnWDfzzTn/8L+deZCs4PAAA=";
  function run(uri){document.querySelectorAll('img.normal_logo,img.scroll_logo').forEach(function(i){if(i.src.indexOf('data:image/svg')!==0){i.src=uri;i.alt='ROYAL BLANC';}});}
  try{var b=Uint8Array.from(atob(G),function(c){return c.charCodeAt(0);});
    new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text().then(function(s){var u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);run(u);setTimeout(function(){run(u);},800);setTimeout(function(){run(u);},2500);});
  }catch(e){}
})();

}catch(e){try{console.error("[rb-footer 3]",e)}catch(_){}}

/* [4] (function(){ if(/^\/admin/.test(location.pathname))return; */
try{

(function(){
  if(/^\/admin/.test(location.pathname))return;
  var T='https://cdn.imweb.me/thumbnail/', O='https://cdn-optimized.imweb.me/upload/S20261007f588fffea0abb/';
  var M={ /* 모델 페이지 주소 → [이름, 썸네일] */
    'iphone-18-pro-max':['iPhone 18 Pro Max','20261014/65c2501742f24e37.jpg'],'iphone-18-pro':['iPhone 18 Pro','20261018/45259d25a375495a.jpg'],
    'iphone-duo':['iPhone Duo','20261019/131b7df6113948f7.jpg'],'iphone-17-pro-max':['iPhone 17 Pro Max','20261014/08d9f16d71d44836.jpg'],
    'iphone-17-pro':['iPhone 17 Pro','20261014/4d1e2e6212cf408e.jpg'],'iphone-air':['iPhone Air','20261014/dc99733f066945cf.jpg'],
    'iphone-17':['iPhone 17','20261014/afc343c12c094c0b.jpg'],'iphone-16-pro-max':['iPhone 16 Pro Max','20261014/0d2808f3bc5c4cd6.jpg'],
    'iphone-16-pro':['iPhone 16 Pro','20261014/3178040a587e46c7.jpg'],'iphone-16-plus':['iPhone 16 Plus','20261014/19735da05f114d58.jpg'],
    'iphone-16':['iPhone 16','20261014/fb4f8abba9034897.jpg'],
    'airpods-pro-3':['AirPods Pro 3','20261015/fac2e1ba8cc24a0c.jpg'],'airpods-pro-2':['AirPods Pro 2','20261015/be108e6fbede4267.jpg'],
    'airpods-pro-1':['AirPods Pro 1','20261015/928da675de494608.jpg'],'airpods-3':['AirPods 3','20261015/f5760e488adc4cf7.jpg'],
    'airpods-max-2':['AirPods Max 2','20261015/dd0ac3bf5ca62.jpg'],'airpods-max-1':['AirPods Max 1','20261015/4e3f5cd3c8964892.jpg'],
    'watch-42-49':['42 · 44 · 45 · 46 · 49mm','20261019/c8d0dc0dd070488b.jpg'],'watch-38-42':['38 · 40 · 41 · 42mm','20261019/c481c31734dc4120.jpg'],
    'card-wallet':['카드 월렛','20261019/fcd98e2d7e424b50.jpg'],'pouch':['파우치','20261017/0daa2416141540ce.jpg'],
    'ipad-pro-13':['iPad Pro 13인치','20261016/88215fc54850402c.jpg'],'ipad-pro-11':['iPad Pro 11인치','20261016/c81d2e10e85e4504.jpg'],
    'ipad-air-13':['iPad Air 13인치','20261016/1d1d220a533e4797.jpg'],'ipad-air-11':['iPad Air 11인치','20261016/e7b64b90b2f74c21.jpg'],
    'ipad-a16-11':['iPad A16 11인치','20261016/a857ae0cde8543f6.jpg'],
    'macbook-pro-16':['MacBook Pro 16','20261015/8977a56aa5524ba7.jpg'],'macbook-pro-14':['MacBook Pro 14','20261015/2f4bf76204124339.jpg'],
    'macbook-pro-13':['MacBook Pro 13','20261015/b5cd33ff9c3645b7.jpg'],'macbook-air-15':['MacBook Air 15','20261015/c5758f331c2f44bc.jpg'],
    'macbook-air-13':['MacBook Air 13.6','20261015/676a79b26785482b.jpg'],'macbook-neo':['MacBook Neo','20261015/c9e0c85bc7194bfa.jpg'],
    'laptop-bag':['노트북 가방','20261019/1cf4dd96d43947a3.jpg'],'backpack':['백팩','20261019/45ab978543f24b3b.jpg'],
    'duffle-bag':['더플백','20261019/e97f16691e9f416a.jpg'],'washbag':['워시백','20261019/b5b5b3245aa84be2.jpg'],
    'keychain':['키 커버','20261019/b148b00223ac4af3.jpg'],'head-rest':['헤드레스트','20261019/0b1641f81d4f49f3.jpg'],
    'lumbar':['럼버 쿠션','20261019/479dd8fb5c204850.jpg']
  };
  function L(s){return {n:M[s][0],img:T+M[s][1],href:'/model?model='+s};}
  function G(n,s,k){return {n:n,img:T+M[s][1],kids:k};}
  function GX(ser){var g=window.RBGX;return g?g.M.filter(function(m){return ser.indexOf(m[4])>-1;}).map(function(m){return {n:m[0],img:g.img(m,g.C[1],'t-front'),href:'/shop_view/?idx='+m[2][1]};}):[];}
  var GAL=GX(['S26','S25','S24']),GZF=GX(['Fold']);
  var TREE=[
    {n:'휴대폰 케이스',img:T+M['iphone-18-pro'][1],all:['모든 케이스 보기','/cases'],kids:[
      G('iPhone','iphone-18-pro',['iphone-18-pro-max','iphone-18-pro','iphone-duo','iphone-17-pro-max','iphone-17-pro','iphone-air','iphone-17','iphone-16-pro-max','iphone-16-pro','iphone-16-plus','iphone-16'].map(L)),
      {n:'Galaxy S 시리즈',img:(GAL[0]||{}).img,isNew:1,kids:GAL},
      {n:'Galaxy Z 폴드',img:(GZF[0]||{}).img,isNew:1,kids:GZF}
    ]},
    {n:'지갑',img:'https://cdn-optimized.imweb.me/upload/S20261007f588fffea0abb/a40793396bb32.jpg?w=200',kids:[   /* 지갑 = 맥세이프 월렛 + 카드지갑 (2026-12-14) */
      {n:'맥세이프 월렛',img:'https://cdn-optimized.imweb.me/upload/S20261007f588fffea0abb/a40793396bb32.jpg?w=200',href:'/model?model=magsafe-wallet'},
      {n:'카드지갑',img:T+M['card-wallet'][1],href:'/model?model=card-wallet'}]},
    G('무선 이어폰 케이스','airpods-pro-3',['airpods-pro-3','airpods-pro-2','airpods-pro-1','airpods-3','airpods-max-2','airpods-max-1'].map(L)),
    G('애플워치 밴드','watch-42-49',['watch-42-49','watch-38-42'].map(L)),
    G('태블릿 케이스','ipad-pro-11',['ipad-pro-13','ipad-pro-11','ipad-air-13','ipad-air-11','ipad-a16-11'].map(L)),
    G('노트북 케이스','macbook-pro-14',['macbook-pro-16','macbook-pro-14','macbook-pro-13','macbook-air-15','macbook-air-13','macbook-neo'].map(L)),
    G('가방 · 파우치','backpack',['backpack','duffle-bag','laptop-bag','washbag','pouch'].map(L)),
    G('자동차','keychain',['keychain','head-rest','lumbar'].map(L))
  ];
  var LINKS=[['SHOP 컬렉션','/32'],['룩북','/33'],['우리의 스토리','/story'],['알칸타라 소개','/34'],['함께하기','/?together']], SMALL=[['공지사항','/notice'],['고객 문의','/contact']];
  var CH='<svg class="ch" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>', BK='<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>';
  function row(it,i){var inner='<span class="th"><img src="'+it.img+'" alt="" loading="lazy" decoding="async"></span><span class="nm">'+it.n+(it.isNew?'<i class="nw">NEW</i>':'')+'</span>'+CH;
    return it.kids?'<button type="button" class="rw" data-k="'+i+'">'+inner+'</button>':'<a class="rw" href="'+it.href+'">'+inner+'</a>';}
  function list(items){return items.map(row).join('');}

  function build(){
    if(window.RB_MODE)return;                         /* 개편 모드(true)일 땐 기존 메뉴 유지 */
    var el=document.getElementById('pxMenu'); if(!el)return setTimeout(build,120);
    var views=el.querySelector('.views'); if(!views||views.dataset.v2)return; views.dataset.v2='1';
    views.innerHTML='<section class="view main pv2"><h2>전 상품</h2>'+list(TREE)
      +'<nav class="ln">'+LINKS.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>';}).join('')
      +'<span class="gp"></span>'+SMALL.map(function(l){return '<a class="sm" href="'+l[1]+'">'+l[0]+'</a>';}).join('')+'</nav></section>';
    var main=views.firstChild, stack=[];
    function bind(sec,items){[].forEach.call(sec.querySelectorAll('[data-k]'),function(b){b.onclick=function(){push(items[+b.dataset.k]);};});}
    function push(node){
      var s=document.createElement('section'); s.className='view sub pv2';
      s.innerHTML='<div class="hd2"><button type="button" aria-label="뒤로">'+BK+'</button><b>'+node.n+'</b></div>'+list(node.kids)
        +(node.all?'<a class="all2" href="'+node.all[1]+'">'+node.all[0]+'</a>':'');
      views.appendChild(s); bind(s,node.kids); s.querySelector('.hd2 button').onclick=pop;
      var prev=stack.length?stack[stack.length-1]:main; prev.classList.add('away'); stack.push(s);
      s.offsetWidth; s.classList.add('on'); s.scrollTop=0;
    }
    function pop(){var s=stack.pop(); if(!s)return; s.classList.remove('on');
      var prev=stack.length?stack[stack.length-1]:main; prev.classList.remove('away'); setTimeout(function(){s.remove();},280);}
    function reset(){while(stack.length){stack.pop().remove();} main.classList.remove('away');}
    bind(main,TREE);
    [].forEach.call(el.querySelectorAll('.x,.dim'),function(b){b.addEventListener('click',function(){setTimeout(reset,300);});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')setTimeout(reset,300);});
  }
  if(document.readyState!=='loading')build();else document.addEventListener('DOMContentLoaded',build);
  setTimeout(build,700);
})();

}catch(e){try{console.error("[rb-footer 4]",e)}catch(_){}}

/* [5] RB 함께하기 (2026-12-05): 인플루언서 협업 프로그램 안내 + 신청. 주소 /?together 로 열림. 지우면 사라짐 */
try{

(function(){
  if(/^\/admin/.test(location.pathname))return;
  var MAIL='changeon1031@gmail.com';   /* 신청이 도착하는 메일 */
  var IG='';                            /* 공식 인스타그램 ID (예: 'royalblanc.official') — 정해지면 넣기만 하면 DM 버튼이 나타남 */
  function open(){
    if(document.getElementById('rbTg'))return;
    var d=document.createElement('div');d.id='rbTg';d.setAttribute('role','dialog');d.setAttribute('aria-label','함께하기');
    d.innerHTML='<div class="tb"><a href="/">ROYAL BLANC</a><button type="button" aria-label="닫기"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>'
    +'<div class="w"><p class="ey">ROYAL BLANC CREATORS</p><h1>함께하기</h1>'
    +'<p class="ld">ROYAL BLANC은 매달 한 분의 크리에이터와 함께합니다.<br>선정된 분께 알칸타라 케이스를 보내드리고, 일상 속 모습을 함께 기록합니다.</p>'
    +'<details class="ac"><summary>진행 방법</summary><div class="st">'
    +'<div><i>01</i><b>신청</b><p>아래 양식으로 계정 정보를 보내주세요.</p></div>'
    +'<div><i>02</i><b>검토</b><p>공식 팀이 계정을 검토한 뒤, 선정된 분께만 개별 연락드립니다.</p></div>'
    +'<div><i>03</i><b>제품 발송</b><p>선택하신 기종과 색상으로 케이스를 보내드립니다.</p></div>'
    +'<div><i>04</i><b>게시</b><p>제품과 함께한 사진을 인스타그램에 게시합니다.</p></div></div></details>'
    +'<details class="ac"><summary>참여 조건</summary><ul>'
    +'<li>인스타그램 팔로워 1만 명 이상 계정을 우선 선정합니다.</li>'
    +'<li>제품이 보이는 사진 게시물 1건을 올리고, ROYAL BLANC 공식 계정을 태그합니다. 공식 계정은 선정 시 안내드립니다.</li>'
    +'<li>제품 수령 후 1주일 이내에 게시합니다.</li></ul></details>'
    +'<details class="ac"><summary>신청하기</summary><form novalidate>'
    +'<label class="f">인스타그램 ID<input name="ig" placeholder="@아이디" autocomplete="off"></label>'
    +'<label>주요 콘텐츠 분야<input name="cat" placeholder="예: 패션, 테크, 라이프스타일"></label>'
    +'<label>희망 기종 · 색상<input name="pick" placeholder="예: iPhone 18 Pro · Space Gray"></label>'
    +'<label class="f">연락처 (이메일 또는 휴대폰)<input name="ct" placeholder="선정 시 연락드릴 곳"></label>'
    +'<label class="f">하고 싶은 말 (선택)<textarea name="msg" placeholder="계정 소개나 촬영 계획을 자유롭게 적어주세요."></textarea></label>'
    +'<label class="ag"><input type="checkbox" name="ok">위 참여 조건을 확인했으며, 선정 시 이를 지키는 데 동의합니다.</label>'
    +'<p class="ms" aria-live="polite"></p>'
    +'<div class="bt"><button type="submit" class="p">신청서 보내기</button>'+(IG?'<a class="s" href="https://ig.me/m/'+IG+'" target="_blank" rel="noopener">인스타그램 DM으로 문의</a>':'')+'</div>'
    +'</form><p class="nt">‘신청서 보내기’를 누르면 작성하신 내용이 담긴 메일 창이 열립니다. 메일 앱이 열리지 않으면 '+MAIL+'로 같은 내용을 보내주세요. 접수된 신청은 공식 팀이 검토 후 안내드립니다.</p></details>'
    +'</div>';
    document.body.appendChild(d);document.documentElement.classList.add('rbtg-lock');
    var lg=document.querySelector('img.normal_logo');if(lg&&lg.src){d.querySelector('.tb a').innerHTML='<img src="'+lg.src+'" alt="ROYAL BLANC" style="height:18px;width:auto;display:block">';}
    d.querySelector('.tb button').onclick=close;
    [].forEach.call(d.querySelectorAll('details.ac'),function(x){x.addEventListener('toggle',function(){if(x.open)[].forEach.call(d.querySelectorAll('details.ac'),function(y){if(y!==x)y.open=false;});});});
    var f=d.querySelector('form'),ms=d.querySelector('.ms');
    f.onsubmit=function(e){e.preventDefault();var v=function(n){return (f.elements[n].value||'').trim();};
      if(!v('ig')||!v('ct')){ms.textContent='인스타그램 ID와 연락처를 입력해 주세요.';return;}
      if(!f.elements.ok.checked){ms.textContent='참여 조건 동의에 체크해 주세요.';return;}
      ms.textContent='';
      var body='[ROYAL BLANC 함께하기 신청]\n\n인스타그램 ID: '+v('ig')+'\n주요 콘텐츠 분야: '+v('cat')+'\n희망 기종·색상: '+v('pick')+'\n연락처: '+v('ct')+'\n\n하고 싶은 말:\n'+v('msg')+'\n\n참여 조건 동의: 예';
      location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('[함께하기 신청] '+v('ig'))+'&body='+encodeURIComponent(body);};
  }
  function close(){var d=document.getElementById('rbTg');if(d)d.remove();document.documentElement.classList.remove('rbtg-lock');
    if(/[?&]together\b/.test(location.search)){try{var u=new URL(location.href);u.searchParams.delete('together');history.replaceState(null,'',u.pathname+u.search+u.hash);}catch(e){}}}
  window.rbTogether=open;
  function chk(){if(/[?&]together\b/.test(location.search)){if(document.body)open();else setTimeout(chk,30);}}
  chk();
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="/?together"]');if(!a)return;e.preventDefault();
    var m=document.getElementById('pxMenu');if(m&&m.classList.contains('on')){var x=m.querySelector('.x');if(x)x.click();}
    try{var u=new URL(location.href);u.searchParams.set('together','1');history.pushState(null,'',u.pathname+u.search+u.hash);}catch(_){}open();},true);
  addEventListener('popstate',function(){if(/[?&]together\b/.test(location.search))open();else close();});
})();

}catch(e){try{console.error("[rb-footer 5]",e)}catch(_){}}

/* [6] RB 고객 문의 양식 보완 (2026-12-05): 연락처 자동 넘김(3→4→4자리), 내용칸 안내 문구 */
try{

(function(){
  if(!/^\/contact\/?$/.test(location.pathname))return;
  function run(n){
    var f=document.querySelector('.form-widget'); if(!f){if((n||0)<40)setTimeout(function(){run((n||0)+1);},250);return;}
    if(f.dataset.rbcs)return; f.dataset.rbcs='1';
    var ps=[].slice.call(f.querySelectorAll('.phonenumber_wrap input')), L=[3,4,4];
    ps.forEach(function(a,i){var n=L[i]||4; a.setAttribute('maxlength',n); a.setAttribute('inputmode','numeric');
      a.addEventListener('input',function(){var v=a.value.replace(/\D/g,'').slice(0,n); if(a.value!==v)a.value=v; if(v.length>=n&&ps[i+1]){ps[i+1].focus();ps[i+1].select&&ps[i+1].select();}});
      a.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!a.value&&ps[i-1]){e.preventDefault();ps[i-1].focus();}});});
    [].forEach.call(f.querySelectorAll('textarea'),function(t){if(!t.placeholder)t.placeholder='궁금하신 문의 남겨주세요.';});
  }
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',function(){run();});
})();

}catch(e){try{console.error("[rb-footer 6]",e)}catch(_){}}

/* [7] (function(){ if(window.__rbHelp)return;window.__rbHelp=1; */
try{

(function(){
  if(window.__rbHelp)return;window.__rbHelp=1;
  if(/^\/admin/.test(location.pathname))return;
  var HOURS='평일 10:00 - 17:00 · 주말·공휴일 휴무';
  var FOOT='상담은 24시간 바로 도와드립니다. 상담원 연결은 평일 10:00 - 17:00이며, 문의가 많을 경우 답변이 다소 지연될 수 있습니다.';
  var WAIT='현재 문의가 많아 답변이 다소 지연될 수 있습니다. 너그러운 양해를 부탁드립니다.';
  function hideAiLauncher(){var ok=false;(function walk(r){r.querySelectorAll('*').forEach(function(e){if(e.shadowRoot){var w=e.shadowRoot.querySelector('.fo-chat-launcher-wrapper');if(w){ok=true;if(!e.shadowRoot.getElementById('rbHideL')){var s=document.createElement('style');s.id='rbHideL';s.textContent='.fo-chat-launcher-wrapper{display:none!important}';e.shadowRoot.appendChild(s);}}walk(e.shadowRoot);}});})(document);return ok;}
  var chOpen=false;   /* 채널톡 창이 열려 있는지 */
  function chHide(){try{if(window.ChannelIO)window.ChannelIO('hideMessenger');}catch(e){}chOpen=false;}
  function aiOn(){try{return !!(window.__foChatWidget__&&window.__foChatWidget__.getIsOpen());}catch(e){return false;}}
  /* AI 상담(아임웹): 주문·배송 조회, 반품 접수, 상품·정책 질문 */
  /* 상담창 안의 버튼 찾기 (아임웹 상담창은 shadow DOM 안에 있음) */
  function findEl(sel,txt){var hit=null,k=(txt||'').replace(/\s+/g,'');(function walk(r){if(hit)return;r.querySelectorAll(sel).forEach(function(b){if(!hit&&b.getBoundingClientRect().width>0&&!b.closest('#rbHelp')&&(txt?b.textContent.replace(/\s+/g,'')===k:true))hit=b;});r.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)walk(e.shadowRoot);});})(document);return hit;}
  /* 메뉴에서 고른 주제로 바로 대화 시작: 처음 화면이면 주제 선택, 이전 대화가 있으면 새 대화를 열고 주제 선택 */
  /* 상담창이 준비되는 동안(새 대화·주제 선택)은 보이지 않게 했다가 부드럽게 나타냄 */
  function veil(on){[].forEach.call(document.querySelectorAll('fo-chat,fo-chat-portal'),function(h){h.style.transition='opacity .22s ease';h.style.opacity=on?'0':'1';});}
  function ai(topic){if(chOpen)chHide();var w=window.__foChatWidget__;if(w&&w.open){try{hideAiLauncher();if(topic)veil(true);w.open();if(topic)setTimeout(function(){veil(false);},2500);
      if(topic){var n=0,step=0,t=setInterval(function(){
        var o=findEl('li[role=option],button',topic);if(o){clearInterval(t);o.click();setTimeout(function(){veil(false);},120);return;}
        var nw=findEl('button','새 대화 시작');if(nw){nw.click();step=2;}
        else if(step===0){var hb=findEl('button[aria-label="이전 대화 열기"]');if(hb){hb.click();step=1;}}
        if(++n>40){clearInterval(t);veil(false);}},120);}
      return;}catch(e){}}chat('');}
  /* 상담원(채널톡): 사람이 직접 답해야 하는 문의 */
  function chat(msg){
    if(aiOn()){try{window.__foChatWidget__.close();}catch(e){}}
    if(window.ChannelIO){try{msg?window.ChannelIO('openChat',undefined,msg):window.ChannelIO('showMessenger');return}catch(e){}}
    location.href='/contact';
  }
  var ITEMS=[
    {k:'ship',t:'배송조회',h:'주문 · 배송 조회',b:'<p>결제 후 2~3영업일 이내 CJ대한통운으로 출고됩니다.</p><p>AI 상담에서 주문·배송 현황을 바로 확인하실 수 있습니다.</p>',
     a:[['AI 상담으로 바로 조회','ai',''],['주문 내역 보기','link','/shop_mypage/?m2=order']]},
    {k:'ret',t:'반품 접수',h:'교환 · 반품 접수',b:'<p>상품 수령 후 7일 이내 접수하실 수 있습니다.</p><p>단순 변심의 경우 왕복 배송비 10,000원이 부과되며, 사용 흔적이나 포장 훼손이 있으면 접수가 어렵습니다.</p><p>불량 · 오배송은 확인 즉시 무상으로 처리해 드립니다.</p>',
     a:[['AI 상담으로 반품 접수','ai',''],['상담원에게 접수','chat','반품 접수합니다.\n주문번호: \n사유: ']]},
    {k:'prod',t:'상품 문의',h:'상품 문의',b:'<p>기종 호환, 색상, 소재 등 궁금하신 점을 남겨 주세요.</p><p>문의하실 상품명과 사용 중인 기종을 함께 적어 주시면 더 빠르게 안내드립니다.</p>',
     a:[['AI에게 바로 물어보기','ai',''],['상담원에게 문의','chat','상품 문의드립니다.\n상품명: \n사용 기종: ']]},
    {k:'etc',t:'기타 문의',h:'기타 문의',b:'<p>제휴, 대량 구매 및 그 밖의 문의를 남겨 주시면 확인 후 순서대로 답변드리겠습니다.</p>',
     a:[['AI에게 바로 물어보기','ai',''],['상담원에게 남기기','chat','']]},
    {k:'agent',t:'상담원과 대화',h:'상담원과 대화',b:'<p>상담원과 직접 대화하실 수 있습니다.</p><p>'+WAIT+'</p>',
     a:[['상담 시작하기','chat','']]}
  ];
  function build(){
    var d=document.createElement('div');d.id='rbHelp';
    var li=ITEMS.map(function(it,i){return '<li><button type="button" data-k="'+it.k+'"><em>0'+(i+1)+'</em><span>'+it.t+'</span><i>→</i></button></li>'}).join('');
    d.innerHTML='<div class="pn" role="dialog" aria-label="ROYAL BLANC 고객센터">'
      +'<div class="hd"><button type="button" class="cls" aria-label="닫기">×</button><b>ROYAL BLANC</b><h3>무엇을 도와드릴까요?</h3><p>'+HOURS+'</p></div>'
      +'<ul>'+li+'</ul><div class="dt"></div>'
      +'<div class="ft">'+FOOT+'</div></div>'
      +'<button type="button" class="fab" aria-label="고객센터 열기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5.5h15v10h-9.5l-5.5 4z"/></svg></button>';
    document.body.appendChild(d);
    var fab=d.querySelector('.fab'),dt=d.querySelector('.dt');d.querySelector('.cls').onclick=function(){fab.click()};
    function resetFab(){fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5.5h15v10h-9.5l-5.5 4z"/></svg>';}
    fab.onclick=function(){if(chOpen){chHide();resetFab();return;}if(aiOn()){try{window.__foChatWidget__.close();}catch(e){}return;}var on=!d.classList.contains('on');d.classList.toggle('on',on);if(!on)d.classList.remove('dt-on');
      fab.innerHTML=on?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5.5h15v10h-9.5l-5.5 4z"/></svg>';};
    /* 배송조회: 회원 / 비회원 주문 조회 방법을 1·2·3 단계로 안내 */
    function shipView(){
      dt.innerHTML='<button type="button" class="bk">‹ 처음으로</button><h4>주문 · 배송 조회</h4>'
        +'<div class="og"><h5>회원 주문 조회</h5><ol><li>로그인합니다.</li><li>마이페이지 › 주문 내역을 엽니다.</li><li>주문을 선택하면 배송 현황을 확인하실 수 있습니다.</li></ol>'
        +'<a class="cta" href="/shop_mypage/?m2=order">로그인하고 조회하기</a></div>'
        +'<div class="og"><h5>비회원 주문 조회</h5><ol><li>주문하신 날 받으신 주문 확인 메일에서 주문번호를 확인합니다.</li><li>아래 \'비회원 주문 조회\'를 누릅니다.</li><li>주문번호와 주문 시 입력하신 연락처를 입력합니다.</li></ol>'
        +'<button type="button" class="cta sub" data-g="1">비회원 주문 조회</button></div>'
        +'<button type="button" class="lk" data-a="1">메일을 받지 못하셨나요? <u>상담하기</u></button>';
      d.classList.add('on','dt-on');
      fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      dt.querySelector('.bk').onclick=function(){d.classList.remove('dt-on')};
      dt.querySelector('[data-g]').onclick=function(){d.classList.remove('on','dt-on');resetFab();
        try{SITE_MEMBER.openGuestLogin(btoa('/shop_mypage/?m2=order'));}catch(e){location.href='/login';}};
      dt.querySelector('[data-a]').onclick=function(){d.classList.remove('on','dt-on');resetFab();ai('배송 문의');};
    }
    var TOPIC={ship:'배송 문의',ret:'취소·반품·교환',prod:'상품·재고 문의',etc:''};
    [].forEach.call(d.querySelectorAll('li button'),function(b){b.onclick=function(){
      var k=b.getAttribute('data-k');d.classList.remove('on','dt-on');resetFab();
      if(k==='agent'){chat('');return;}   /* 상담원과 대화 → 채널톡 */
      if(k==='ship'){shipView();return;}   /* 배송조회 → 회원/비회원 조회 안내 */
      ai(TOPIC[k]);   /* 나머지 → 바로 상담창 */
    }});
    if(0)[].forEach.call(d.querySelectorAll('li button'),function(b){b.onclick=function(){
      var it=ITEMS.filter(function(x){return x.k===b.getAttribute('data-k')})[0];
      dt.innerHTML='<button type="button" class="bk">‹ 처음으로</button><h4>'+it.h+'</h4><div class="tx">'+it.b+'</div>'
        +it.a.map(function(a,i){return a[1]==='link'?'<a class="cta'+(i?' sub':'')+'" href="'+a[2]+'">'+a[0]+'</a>':'<button type="button" class="cta'+(i?' sub':'')+'" data-t="'+a[1]+'" data-m="'+encodeURIComponent(a[2])+'">'+a[0]+'</button>'}).join('');
      d.classList.add('dt-on');
      dt.querySelector('.bk').onclick=function(){d.classList.remove('dt-on')};
      [].forEach.call(dt.querySelectorAll('button.cta'),function(c){c.onclick=function(){d.classList.remove('on','dt-on');resetFab();if(c.getAttribute('data-t')==='ai')ai();else chat(decodeURIComponent(c.getAttribute('data-m')));}});
    }});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')d.classList.remove('on','dt-on')});
    /* 채널톡이 연결되면 기본 버튼은 숨기고 이 버튼으로만 열기 */
    var n=0,t=setInterval(function(){if(window.ChannelIO){try{window.ChannelIO('hideChannelButton')}catch(e){}clearInterval(t)}if(++n>40)clearInterval(t)},500);
    /* AI 상담창이 열려 있으면 버튼을 ×로 표시 (누르면 닫힘) */
    var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',was=false;
    setInterval(function(){var o=aiOn()||chOpen,isX=fab.innerHTML.indexOf('M6 6l12')>-1;if(o){if(o!==was)d.classList.remove('on','dt-on');if(!isX)fab.innerHTML=X;}else if(isX&&!d.classList.contains('on'))resetFab();was=o;},250);
    /* 상담창 '새 대화 시작'(사람이 직접 누른 경우) → 상담창 닫고 처음 메뉴로 */
    window.addEventListener('click',function(e){if(!e.isTrusted)return;var p=e.composedPath?e.composedPath():[];
      for(var i=0;i<p.length&&i<8;i++){var el=p[i];if(el&&el.tagName==='BUTTON'&&/새 대화 시작/.test(el.textContent||'')){
        e.preventDefault();e.stopImmediatePropagation();try{window.__foChatWidget__.close();}catch(x){}
        setTimeout(function(){d.classList.add('on');d.classList.remove('dt-on');fab.innerHTML=X;},150);return;}}},true);
    /* 채널톡 열림/닫힘 감지 */
    var cn=0,ct=setInterval(function(){if(window.ChannelIO){clearInterval(ct);try{window.ChannelIO('onShowMessenger',function(){chOpen=true;try{if(aiOn())window.__foChatWidget__.close();}catch(e){}});window.ChannelIO('onHideMessenger',function(){chOpen=false;});}catch(e){}}if(++cn>60)clearInterval(ct);},300);
    /* 상담창의 '카카오톡' 연결 안내 → '상담원' 문구로 바꾸고, 누르면 같은 화면에서 채널톡 열기 */
    var TXT=[['카카오톡 상담으로 이어드릴게요','상담원과 연결해 드릴게요'],['카카오톡으로 문의하기','상담원과 대화하기'],['카카오톡','상담원']];
    function fixHandoff(){(function walk(r){
      var tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n;while(n=tw.nextNode()){var v=n.nodeValue;if(v&&v.indexOf('카카오톡')>-1){TXT.forEach(function(p){v=v.split(p[0]).join(p[1]);});n.nodeValue=v;}}
      r.querySelectorAll('a[href*="rb_agent=1"],button').forEach(function(a){if(a.dataset&&a.dataset.rbAg)return;var href=a.getAttribute&&a.getAttribute('href')||'';
        if(href.indexOf('rb_agent=1')>-1||/상담원과 대화하기/.test(a.textContent)){a.dataset.rbAg='1';var ic=a.querySelector('svg');if(ic)ic.style.display='none';
          a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();chat('');},true);}});
      r.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)walk(e.shadowRoot);});})(document.querySelector('fo-chat-portal')||document.body);
      var fc=document.querySelector('fo-chat');if(fc&&fc.shadowRoot)(function walk2(r){var tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n;while(n=tw.nextNode()){var v=n.nodeValue;if(v&&v.indexOf('카카오톡')>-1){TXT.forEach(function(p){v=v.split(p[0]).join(p[1]);});n.nodeValue=v;}}
        r.querySelectorAll('a[href*="rb_agent=1"],button').forEach(function(a){if(a.dataset.rbAg)return;if(a.tagName==='BUTTON'&&!/상담원과 대화하기/.test(a.textContent))return;a.dataset.rbAg='1';var ic=a.querySelector('svg');if(ic)ic.style.display='none';a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();chat('');},true);});
        r.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)walk2(e.shadowRoot);});})(fc.shadowRoot);}
    setInterval(function(){if(aiOn())fixHandoff();},400);
    /* 상담창이 상담원 연결 주소를 새 창으로 열려고 하면 → 새 창 대신 이 화면에서 채널톡 열기 */
    var _wo=window.open;window.open=function(u){if(u&&String(u).indexOf('rb_agent=1')>-1){chat('');return null;}return _wo.apply(window,arguments);};
    /* 아임웹 AI 상담 기본 버튼 숨김 (이 버튼 하나로만 열기) */
    var m=0,t2=setInterval(function(){hideAiLauncher();if(++m>60)clearInterval(t2)},500);
    /* AI 상담 → 상담원 연결: 아임웹 '상담 이관 목적지'를 https://royalblanc.store/?rb_agent=1 로 설정 → 채널톡 열기 */
    if(/[?&]rb_agent=1/.test(location.search)){try{history.replaceState(null,'',location.pathname+location.search.replace(/[?&]rb_agent=1/,'').replace(/^&/,'?')+location.hash);}catch(e){}
      var k=0,t3=setInterval(function(){if(window.ChannelIO&&window.ChannelIOInitialized!==false){clearInterval(t3);chat('');}if(++k>40)clearInterval(t3)},400);}
  }
  if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();

}catch(e){try{console.error("[rb-footer 7]",e)}catch(_){}}

/* [8] RB 첫 화면 영상 엔딩: 영상이 끝나면 화면이 하얗게 가라앉고 ROYAL BLANC 워드마크가 천천히 나타나 그대로 유지 (2026-12-11) */
try{

(function(){
  var n=0,t=setInterval(function(){
    var v=document.getElementById('axhV'),hero=v&&v.closest('.sn.hero');
    var logo=[].filter.call(document.querySelectorAll('img.normal_logo'),function(i){return i.width>0&&i.src;})[0]||document.querySelector('img.normal_logo');
    if(!(v&&hero&&logo)){if(++n>60)clearInterval(t);return;}
    clearInterval(t);
    if(hero.querySelector('.rbEnd'))return;
    v.loop=false;v.removeAttribute('loop');
    var d=document.createElement('div');d.className='rbEnd';d.setAttribute('aria-hidden','true');
    var im=document.createElement('img');im.src=logo.src;im.alt='';d.appendChild(im);
    d.appendChild(document.createElement('i'));
    var vl=document.createElement('div');vl.className='rbVeil';hero.insertBefore(vl,hero.querySelector('.cap'));
    hero.appendChild(d);
    function on(){hero.classList.add('rbEndOn');}
    v.addEventListener('ended',on);
    if(v.ended)on();
  },150);
})();

}catch(e){try{console.error("[rb-footer 8]",e)}catch(_){}}

/* [9] RB 배송·교환·환불 정책 페이지: 하단 '배송 정책' 링크(#policy-ship / #policy-return / #policy-refund)를 누르면 전체  */
try{

(function(){
  if(window.__rbPol)return;window.__rbPol=1;
  if(/^\/admin/.test(location.pathname))return;
  /* ===== 정책 내용 — 바뀌면 여기만 고치면 됨 ===== */
  var P={
    ship:['배송 안내',[
      ['택배사','CJ대한통운'],
      ['배송비','전 상품 무료배송'],
      ['출고 기간','결제 완료 후 2~3영업일 이내 출고 (주말·공휴일 제외)'],
      ['배송 조회','마이페이지 › 주문 내역에서 확인하실 수 있습니다.']
    ],['택배사 사정이나 천재지변 등으로 배송이 지연될 경우 개별 안내드립니다.']],
    'return':['교환·반품 안내',[
      ['신청 기간','상품 수령 후 7일 이내'],
      ['신청 방법','화면 우측 하단 문의 버튼 › 반품 접수, 또는 고객 문의 게시판'],
      ['배송비','단순 변심: 반품 왕복 10,000원 · 교환 5,000원 (고객 부담)<br>상품 불량·오배송: 당사 부담'],
      ['보내실 곳','경상남도 김해시 가락로 301 가동 509호 (구산동, 유신주택)']
    ],['상품을 사용했거나 훼손한 경우, 포장 훼손으로 상품 가치가 현저히 감소한 경우, 시간이 지나 재판매가 어려운 경우에는 교환·반품이 제한될 수 있습니다.','상품이 표시·광고 내용과 다르거나 계약 내용과 다르게 이행된 경우, 수령 후 3개월 이내, 그 사실을 안 날 또는 알 수 있었던 날부터 30일 이내에 교환·반품하실 수 있습니다.']],
    refund:['환불 안내',[
      ['환불 시점','반품 상품 회수 확인 후 3영업일 이내'],
      ['환불 방법','결제하신 수단으로 환불'],
      ['카드 결제','카드사 사정에 따라 승인 취소 반영까지 3~7영업일이 걸릴 수 있습니다.']
    ],['단순 변심 반품의 경우 반품 배송비를 제외한 금액이 환불됩니다.']]
  };
  var ORDER=['ship','return','refund'];
  var el,logo;
  function build(){
    if(el)return el;
    var lg=[].filter.call(document.querySelectorAll('img.normal_logo'),function(i){return i.width>0&&i.src;})[0]||document.querySelector('img.normal_logo');
    el=document.createElement('div');el.id='rbPol';el.setAttribute('role','dialog');el.setAttribute('aria-label','배송·교환·환불 정책');
    var h='<div class="bar">'+(lg?'<img src="'+lg.src+'" alt="ROYAL BLANC">':'<b>ROYAL BLANC</b>')
      +'<button type="button" aria-label="닫기"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>'
      +'<div class="wrap"><p class="eb">Policy</p><h1>배송·교환·환불 정책</h1>'
      +'<p class="lead">ROYAL BLANC의 모든 주문은 아래 기준에 따라 배송되며, 교환·반품·환불이 진행됩니다.</p>'
      +'<nav>'+ORDER.map(function(k){return '<a href="#policy-'+k+'" data-k="'+k+'">'+P[k][0].replace(' 안내','')+'</a>';}).join('')+'</nav>'
      +ORDER.map(function(k){var s=P[k];return '<section id="rbPol-'+k+'"><h2>'+s[0]+'</h2><dl>'
        +s[1].map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>';}).join('')+'</dl>'
        +(s[2]&&s[2].length?'<ul class="nt">'+s[2].map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul>':'')+'</section>';}).join('')
      +'<div class="ft">자세한 내용은 <a data-act="terms">이용약관</a> 제16조(재화 등의 공급)·제18조(환급)·제19조(청약 철회 등)를 따릅니다.<br>문의: 화면 우측 하단 문의 버튼 · 평일 10:00 - 17:00</div></div>';
    el.innerHTML=h;document.body.appendChild(el);
    el.querySelector('.bar button').onclick=close;
    el.querySelector('[data-act="terms"]').onclick=function(){close();setTimeout(function(){try{SITE.openPolicy();}catch(e){location.href='/?mode=policy';}},260);};
    [].forEach.call(el.querySelectorAll('nav a'),function(a){a.onclick=function(e){e.preventDefault();go(a.getAttribute('data-k'),true);history.replaceState(null,'','#policy-'+a.getAttribute('data-k'));};});
    el.addEventListener('scroll',spy,{passive:true});
    return el;
  }
  function spy(){var cur=ORDER[0];ORDER.forEach(function(k){var s=document.getElementById('rbPol-'+k);if(s&&s.getBoundingClientRect().top<140)cur=k;});
    [].forEach.call(el.querySelectorAll('nav a'),function(a){a.classList.toggle('cur',a.getAttribute('data-k')===cur);});}
  function go(k,smooth){var s=document.getElementById('rbPol-'+k);if(!s)return;
    if(k===ORDER[0])el.scrollTo({top:0,behavior:smooth?'smooth':'auto'});else el.scrollTo({top:s.offsetTop-64,behavior:smooth?'smooth':'auto'});spy();}
  var opened=false;
  function open(k){build();el.classList.add('on');document.documentElement.classList.add('rbPolOpen');opened=true;
    requestAnimationFrame(function(){go(k||'ship',false);});}
  function close(){if(!el)return;el.classList.remove('on');document.documentElement.classList.remove('rbPolOpen');opened=false;
    if(/^#policy-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);}
  function route(){var m=location.hash.match(/^#policy-(ship|return|refund)$/);if(m)open(m[1]);else if(opened)close();}
  window.addEventListener('hashchange',route);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&opened)close();});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="#policy-"]');if(!a||(el&&el.contains(a)))return;
    var m=a.getAttribute('href').match(/#policy-(ship|return|refund)$/);if(!m)return;e.preventDefault();
    history.pushState(null,'',location.pathname+location.search+'#policy-'+m[1]);open(m[1]);},true);
  window.addEventListener('popstate',route);
  if(document.readyState!=='loading')route();else document.addEventListener('DOMContentLoaded',route);
})();

}catch(e){try{console.error("[rb-footer 9]",e)}catch(_){}}

/* [10] RB 문의 버튼 자동 반전: 버튼 뒤 배경이 어두우면 밝은 버튼(아이보리)으로, 밝으면 검은 버튼으로 바뀜 (2026-12-11) */
try{

(function(){
  if(window.__rbFabAd)return;window.__rbFabAd=1;
  if(/^\/admin/.test(location.pathname))return;
  /* 사진 위라서 색을 자동으로 못 읽는 어두운 영역 — 필요하면 여기에 추가 */
  var DARK='#pxFoot .os,[data-rb-tone="dark"]';
  function rgb(s){var m=s&&s.match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(',').map(parseFloat);if(p.length>3&&p[3]<.5)return null;return p;}
  function dark(p){return (0.2126*p[0]+0.7152*p[1]+0.0722*p[2])/255<0.4;}
  function bgAt(x,y,fab){
    var els=document.elementsFromPoint(x,y);
    for(var i=0;i<els.length;i++){var e=els[i];
      if(fab.contains(e)||e.closest('#rbHelp'))continue;
      if(e.closest(DARK))return true;
      if(e.tagName==='VIDEO'||e.tagName==='IMG'||e.tagName==='CANVAS'){return e.getAttribute('data-rb-tone')==='dark';}
      var c=rgb(getComputedStyle(e).backgroundColor);if(c)return dark(c);
    }
    return false;
  }
  var fab,ticking=false;
  function check(){ticking=false;fab=fab||document.querySelector('#rbHelp .fab');if(!fab)return;
    var r=fab.getBoundingClientRect();if(!r.width)return;
    var pts=[[r.left+r.width/2,r.top-2],[r.left-2,r.top+r.height/2],[r.left+r.width/2,r.bottom+2]];
    var d=0;pts.forEach(function(p){if(p[1]>=0&&p[1]<innerHeight&&bgAt(p[0],p[1],fab))d++;});
    fab.classList.toggle('lt',d>=2);}
  function req(){if(!ticking){ticking=true;requestAnimationFrame(check);}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
  document.addEventListener('scroll',req,{passive:true,capture:true});
  var n=0,t=setInterval(function(){req();if(++n>20)clearInterval(t);},300);
})();

}catch(e){try{console.error("[rb-footer 10]",e)}catch(_){}}

/* [11] RB 반품 완료 감사 페이지: royalblanc.store/#return-complete 로 열면 전체 화면으로 표시 (채널톡으로 링크 발송용, 2026-12- */
try{

(function(){
  if(window.__rbTy)return;window.__rbTy=1;
  if(/^\/admin/.test(location.pathname))return;
  var HASH='#return-complete',el;
  function build(){
    if(el)return el;
    var lg=[].filter.call(document.querySelectorAll('img.normal_logo'),function(i){return i.width>0&&i.src;})[0]||document.querySelector('img.normal_logo');
    el=document.createElement('div');el.id='rbTy';el.setAttribute('role','dialog');el.setAttribute('aria-label','반품 완료 안내');
    el.innerHTML='<div class="hero"><button type="button" class="x" aria-label="닫기"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>'
      +(lg?'<img src="'+lg.src+'" alt="ROYAL BLANC">':'')+'</div>'
      +'<div class="card"><p class="eb">Return Complete</p>'
      +'<h1>요청하신 반품이<br>정상적으로 완료되었습니다.</h1><div class="ln"></div>'
      +'<p class="msg">보내 주신 상품을 확인하고 반품 처리를 마쳤습니다.<br>번거로우셨을 과정에 함께해 주셔서 진심으로 감사드립니다.</p>'
      +'<dl><dt>환불</dt><dd>결제하신 수단으로 3영업일 이내 진행됩니다.</dd>'
      +'<dt>카드 결제</dt><dd>카드사 사정에 따라 승인 취소 반영까지 3~7영업일이 걸릴 수 있습니다.</dd>'
      +'<dt>안내 메일</dt><dd>반품 내역은 주문 시 입력하신 이메일로도 보내 드렸습니다.</dd></dl>'
      +'<p class="sig">언제나 ROYAL BLANC에 관심 가져 주셔서 감사합니다.<br>더 나은 모습으로 다시 찾아뵙겠습니다.<b>ROYAL BLANC</b></p>'
      +'<div class="act"><a class="p" href="/32">컬렉션 둘러보기</a><button type="button" class="s" data-q="1">문의하기</button></div></div>'
      +'<p class="foot">ITALIAN ALCANTARA</p>';
    document.body.appendChild(el);
    el.querySelector('.x').onclick=close;
    el.querySelector('.act a').addEventListener('click',function(){close();});
    el.querySelector('[data-q]').onclick=function(){close();setTimeout(function(){var f=document.querySelector('#rbHelp .fab');if(f)f.click();},250);};
    return el;
  }
  function open(){build();el.scrollTop=0;el.classList.add('on');document.documentElement.classList.add('rbTyOpen');}
  function close(){if(!el)return;el.classList.remove('on');document.documentElement.classList.remove('rbTyOpen');
    if(location.hash===HASH)history.replaceState(null,'',location.pathname+location.search);}
  function route(){if(location.hash===HASH)open();else close();}
  window.addEventListener('hashchange',route);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  if(document.readyState!=='loading')route();else document.addEventListener('DOMContentLoaded',route);
})();

}catch(e){try{console.error("[rb-footer 11]",e)}catch(_){}}

/* [12] RB 정가 표시 (할인 전 가격 취소선) */
try{

(function(){
  /* 정가: 상품번호 → 정가 (iPhone 18·17 = 149,000 / Duo = 192,000) ※ 아임웹 정가를 바꾸면 여기도 같이 바꾸기 */
  var REG={},i;
  function set(a,b,v){for(i=a;i<=b;i++)REG[i]=v;}
  /* 2026-12-14 대표 가격표: 아이폰 케이스(Duo 포함) 106,000원 단품, 정가 취소선 없음 → 표시 대상 없음. 세트 할인은 rbBundle 블록. 예전 정가: 18·17 149000, Duo 192000 */
  var MODEL={};
  function won(v){return '₩'+v.toLocaleString('ko-KR');}
  function idx(a){var m=a&&/idx=(\d+)/.exec(a.getAttribute('href')||'');return m?+m[1]:0;}
  function add(el,v){if(!el||!v||el.querySelector('.rbReg'))return;var s=document.createElement('s');s.className='rbReg';s.textContent=won(v);el.appendChild(s);}
  function run(){
    /* 상품 상세: 할인율 표시 */
    var sp=document.querySelector('body.plx-phone .sale_price');
    if(sp&&!document.querySelector('.rbPct')){var r=+sp.textContent.replace(/[^\d]/g,''),pv=sp.previousElementSibling,p=pv?+pv.textContent.replace(/[^\d]/g,''):0;
      if(r>p&&p>0){var b=document.createElement('span');b.className='rbPct';b.textContent=Math.round((1-p/r)*100)+'%';sp.parentNode.insertBefore(b,sp.nextSibling);}}
    /* 컬렉션(/32) 카드 */
    [].forEach.call(document.querySelectorAll('#axsList a.p'),function(a){add(a.querySelector('.pr'),REG[idx(a)]);});
    /* 모델 페이지 색상별 가격 */
    [].forEach.call(document.querySelectorAll('.pm-m'),function(m){add(m.querySelector('.pm-pr'),REG[idx(m.querySelector('a[href*="idx="]'))]);});
    /* 모델 페이지 제목 옆 가격 */
    var mm=/[?&]model=([^&]+)/.exec(location.search);if(mm&&MODEL[mm[1]])[].forEach.call(document.querySelectorAll('.pm-hn'),function(h){add(h,MODEL[mm[1]]);});
    /* 추천 상품 */
    [].forEach.call(document.querySelectorAll('.plx-rec a[href*="idx="]'),function(a){add(a.querySelector('.rx-p'),REG[idx(a)]);});
  }
  var n=0,t=setInterval(function(){run();if(++n>20)clearInterval(t);},300);
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();

}catch(e){try{console.error("[rb-footer 12]",e)}catch(_){}}

/* [13] (function(){ if(/^\/admin/.test(location.pathname))return; */
try{

(function(){
  if(/^\/admin/.test(location.pathname))return;
  var TABS=['케이스','가방 · 지갑'];
  var BAG=['지갑','가방 · 파우치','자동차'];   /* '가방 · 지갑' 탭에 들어갈 메뉴 */
  function txt(n){return (n.textContent||'').replace(/\s+/g,' ').trim();}
  var tries=0;
  function init(){
    if(window.RB_MODE)return;                                /* 개편 모드에선 실행 안 함 */
    var el=document.getElementById('pxMenu'),views=el&&el.querySelector('.views');
    if(!views||!views.dataset.v2){if(++tries<80)setTimeout(init,60);return;}
    if(el.classList.contains('rbt'))return;
    var pan=el.querySelector('.pan'),main=views.querySelector('.view.main'),rows=[].slice.call(main.querySelectorAll(':scope > .rw'));
    if(!rows.length)return;
    var t0=document.createElement('div'),t1=document.createElement('div');
    t0.className=t1.className='tb';t0.dataset.t='0';t1.dataset.t='1';
    main.insertBefore(t0,rows[0]);main.insertBefore(t1,rows[0]);
    rows.forEach(function(r){var nm=r.querySelector('.nm');(BAG.indexOf(nm?txt(nm):'')>=0?t1:t0).appendChild(r);});  /* 이동만 함 → 누르는 기능 그대로 */
    var g=document.createElement('div');g.className='rbtg';g.setAttribute('role','tablist');
    g.innerHTML='<i></i>'+TABS.map(function(n,k){return '<button type="button" role="tab" data-t="'+k+'">'+n+'</button>';}).join('');
    pan.appendChild(g);
    function setT(k){pan.dataset.t=k;main.scrollTop=0;
      [].forEach.call(g.querySelectorAll('button'),function(b){b.setAttribute('aria-selected',+b.dataset.t===k?'true':'false');});
      try{sessionStorage.setItem('rbTab',k);}catch(e){}}
    [].forEach.call(g.querySelectorAll('button'),function(b){b.onclick=function(){
      /* 하위 목록이 열려 있으면 첫 화면으로 모두 되돌린 뒤 전환 */
      var bk;while((bk=views.querySelector('.view.sub.on .hd2 button'))){bk.click();bk.closest('.view').classList.remove('on');}
      [].forEach.call(views.querySelectorAll('.view.sub'),function(s){s.remove();});main.classList.remove('away');
      setT(+b.dataset.t);};});
    var s=0;try{s=+(sessionStorage.getItem('rbTab')||0);}catch(e){}
    if(/^\/bags\/?$/.test(location.pathname)||/model=(card-wallet|pouch|backpack|duffle-bag|laptop-bag|washbag|keychain|head-rest|lumbar)\b/.test(location.search))s=1;
    setT(s===1?1:0);
    el.classList.add('rbt');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

}catch(e){try{console.error("[rb-footer 13]",e)}catch(_){}}

/* [14] (function(){ if(/^\/admin/.test(location.pathname))return; */
try{

(function(){
  if(/^\/admin/.test(location.pathname))return;
  /* 사진 ID: 0 = 테두리에서 이어진 배경만 / 1 = 안쪽에 갇힌 흰 공간(에어팟 맥스 머리띠 안)도 함께 */
  var T={'eaa63ff01d934668':0,'0daa2416141540ce':0,'91607d5eeb7c4771':0,'edb3f932a0724c83':0,'65ff5a825adc453a':0,'331902c4b8d5434a':0,
         'e2a92d9c60f84688':0,'9b4bf29ee63c4d30':0,'32976c36013ed':0,          /* 파우치 9색 */
         'ad8523913e4f6':1,'dd0ac3bf5ca62':1,'4e3f5cd3c8964892':1,'de5c21c57524b':1};   /* 에어팟 맥스 (모든 제품·액세서리·추천·메뉴) */
  var RE=new RegExp(Object.keys(T).join('|')),done={},HI=630,LO=560;   /* 밝기 합(0~765): HI 이상 = 배경, LO~HI = 경계 부드럽게 */
  function cut(u,holes){
    if(done[u])return done[u];
    return done[u]=fetch(u,{mode:'cors'}).then(function(r){return r.blob();}).then(createImageBitmap).then(function(bm){
      var W=bm.width,H=bm.height,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.drawImage(bm,0,0);
      var im=x.getImageData(0,0,W,H),d=im.data,N=W*H,seen=new Uint8Array(N),st=[],i,p,k;
      function s(k){return d[k*4+3]<10?765:d[k*4]+d[k*4+1]+d[k*4+2];}   /* 이미 투명한 곳은 배경으로 취급 */
      function fill(seed){var reg=[],q=[seed];
        while(q.length){p=q.pop();if(seen[p])continue;var v=s(p);if(v<LO)continue;seen[p]=v>=HI?1:2;reg.push(p);
          if(v<HI)continue;var px=p%W,py=(p/W)|0;
          if(px>0)q.push(p-1);if(px<W-1)q.push(p+1);if(py>0)q.push(p-W);if(py<H-1)q.push(p+W);}
        return reg;}
      for(i=0;i<W;i++){fill(i);fill((H-1)*W+i);}for(i=0;i<H;i++){fill(i*W);fill(i*W+W-1);}
      if(holes){for(k=0;k<N;k++){if(!seen[k]&&s(k)>=HI){var reg=fill(k);   /* 작은 반사광은 그대로 두고 큰 흰 공간만 */
        if(reg.length<N*0.004)reg.forEach(function(r){seen[r]=3;});}}}
      for(i=0;i<N;i++){if(seen[i]===1)d[i*4+3]=0;else if(seen[i]===2)d[i*4+3]=Math.min(d[i*4+3],Math.round(255*(HI-s(i))/(HI-LO)));}
      x.putImageData(im,0,0);
      return new Promise(function(res){c.toBlob(function(b){res(URL.createObjectURL(b));},'image/png');});
    });
  }
  function scan(root){[].forEach.call((root||document).querySelectorAll('img'),function(img){
    var u=img.getAttribute('src')||'',m=u.match(RE);if(img.dataset.rbpc||!m)return;img.dataset.rbpc='1';
    cut(u.split('?')[0],T[m[0]]).then(function(b){img.src=b;}).catch(function(){});});}
  var W8={pxMenu:0,'pl-m':0,pxPD:0};   /* 메뉴·모델 목록·상세 추천 칸만 지켜봄 (사이트 전체 감시 안 함) */
  function watch(){Object.keys(W8).forEach(function(id){var el=document.getElementById(id);if(W8[id]||!el)return;W8[id]=1;scan(el);
    new MutationObserver(function(){scan(el);}).observe(el,{childList:true,subtree:true});});}
  function init(){var n=0;(function w(){scan();watch();if(++n<40)setTimeout(w,150);})();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  addEventListener('load',function(){scan();});
})();

}catch(e){try{console.error("[rb-footer 14]",e)}catch(_){}}

/* [15] (function(){ if(window.__rbSpecs)return; window.__rbSpecs= */
try{

(function(){
  if(window.__rbSpecs)return; window.__rbSpecs=1;
  /* 상품 상세는 /shop_view/?idx= 와 /shop/?idx= 두 주소로 열림 — 경로 대신 .goods_summary 유무로 판별 (2026-12-14 수정) */
  var idx=+(new URLSearchParams(location.search).get('idx')||0); if(!idx)return;
  /* [첫 idx, 끝 idx, 고객 화면 이름, 그룹, 무게 문자열(null=숨김), 추정값은 실측 후 교체 — 목록은 spec-table.md] — 색상 수 = 끝-첫+1 */
  var CASE='22';
  var R=[
    [1,9,'iPhone 18 Pro Max 케이스','ip',CASE],[341,349,'iPhone 18 Pro 케이스','ip',CASE],[381,389,'iPhone Duo 케이스','ip',CASE],
    [74,82,'iPhone 17 Pro Max 케이스','ip',CASE],[65,73,'iPhone 17 Pro 케이스','ip',CASE],[56,64,'iPhone Air 케이스','ip',CASE],[47,55,'iPhone 17 케이스','ip',CASE],
    [110,118,'iPhone 16 Pro Max 케이스','ip',CASE],[101,109,'iPhone 16 Pro 케이스','ip',CASE],[92,100,'iPhone 16 Plus 케이스','ip',CASE],[83,91,'iPhone 16 케이스','ip',CASE],
    [429,437,'iPhone 15 Pro Max 케이스','ip',CASE],[420,428,'iPhone 15 Pro 케이스','ip',CASE],[411,419,'iPhone 15 Plus 케이스','ip',CASE],[402,410,'iPhone 15 케이스','ip',CASE],
        [174,182,'AirPods Pro 3 케이스','ap','5'],[165,173,'AirPods Pro 2 케이스','ap','5'],[156,164,'AirPods Pro 1 케이스','ap','5'],[183,191,'AirPods 3 케이스','ap','5'],
    [193,193,'AirPods Max 2 케이스','am','50'],[192,192,'AirPods Max 1 케이스','am','50'],
    [371,375,'Apple Watch 밴드','wt','10'],[376,380,'Apple Watch 밴드','wt','10'],
    [147,155,'맥세이프 카드지갑','mw','25'],[360,367,'카드지갑','cw','15'],[332,340,'파우치','po','125'],
    [194,200,'MacBook Neo 케이스','mb','250'],[211,215,'MacBook Pro 16 케이스','mb','350'],[206,210,'MacBook Pro 14 케이스','mb','290'],[201,205,'MacBook Pro 13 케이스','mb','260'],
    [226,230,'MacBook Air 15 케이스','mb','310'],[221,225,'MacBook Air 13.6 케이스','mb','250'],
    [279,286,'iPad Pro 13인치 케이스','pd','320'],[271,278,'iPad Pro 11인치 케이스','pd','240'],[295,302,'iPad Air 13인치 케이스','pd','320'],[287,294,'iPad Air 11인치 케이스','pd','240'],[303,310,'iPad A16 11인치 케이스','pd','240'],
    [351,351,'백팩','bg','990'],[368,368,'노트북 핸드백','bg','1,190'],[352,352,'더플백','bg','1,390'],[350,350,'워시백','bg','190'],
    [353,359,'키 커버','kc','5'],[369,369,'헤드레스트','car','340'],[370,370,'럼버 쿠션','car','690']
  ];
  var P2={
    ip:'MagSafe 충전과 무선 충전은 그대로 두고, 가장자리는 화면과 카메라를 한 겹 더 감쌉니다. 매일 손에 쥐는 물건일수록 감촉이 품격을 결정합니다.',
    gx:'군더더기 없는 실루엣 위에 알칸타라®의 결만 남겼습니다. 매일 손에 쥐는 물건일수록 감촉이 품격을 결정합니다.',
    ap:'작은 물건일수록 취향이 먼저 드러납니다. 손바닥 안의 작은 케이스에도 같은 기준을 적용했습니다.',
    am:'헤드폰을 드는 순간 가장 먼저 닿는 것은 손끝의 감촉입니다. 대담한 실루엣 위에 알칸타라®의 차분한 결을 더했습니다.',
    wt:'손목은 시선이 가장 자주 머무는 자리입니다. 하루 종일 피부에 닿는 시간을 생각해 부드러운 결과 단정한 버클로 마무리했습니다.',
    mw:'꼭 필요한 카드만 담아 MagSafe로 iPhone 뒷면에 더합니다. 꺼낼 때마다 손끝에 남는 감촉으로 기억됩니다.',
    cw:'꼭 필요한 카드만 담는 얇은 지갑입니다. 꺼낼 때마다 손끝에 남는 감촉으로 기억됩니다.',
    po:'흩어지기 쉬운 소지품을 한곳에 정돈합니다. 가방 안에서도 알칸타라®의 결이 단정함을 지킵니다.',
    mb:'얇은 실루엣을 해치지 않도록 덜어낼 것은 모두 덜어냈습니다. 책상 위에 놓이는 순간, 공간의 분위기가 달라집니다.',
    pd:'펼칠 때도, 덮을 때도 손끝에 같은 결이 닿습니다. 작업하는 시간까지 한결 단정해집니다.',
    bg:'스포츠카 실내에 쓰이는 소재의 감각을 하루의 이동을 함께하는 가방으로 옮겼습니다. 오래 들수록 손에 익는 차분한 결을 느껴 보세요.',
    kc:'차 키를 꺼내는 짧은 순간에도 차 안의 분위기가 이어지도록 만들었습니다.',
    car:'운전석의 감각을 그대로 이어, 차 안의 분위기를 한 톤 더 깊게 만듭니다.'
  };
  var r=null; for(var i=0;i<R.length;i++){if(idx>=R[i][0]&&idx<=R[i][1]){r=R[i];break;}} if(!r&&window.RBGX&&RBGX.cur)r=[1,4,RBGX.cur.m[0]+' 케이스','gx',null]; if(!r)return;
  var n=r[2], cnt=r[1]-r[0]+1, w=r[4];
  var I={
    m:'<svg viewBox="0 0 52 52"><rect x="9" y="9" width="34" height="34" rx="3"/><path d="M9 19l10-10M9 29l20-20M9 39l30-30M17 43l26-26M27 43l16-16M37 43l6-6"/></svg>',
    c:'<svg viewBox="0 0 52 52"><circle cx="20" cy="21" r="11"/><circle cx="32" cy="21" r="11"/><circle cx="26" cy="31" r="11"/></svg>',
    w:'<svg viewBox="0 0 52 52"><circle cx="26" cy="13" r="4.5"/><path d="M16 19h20l5 24H11z"/></svg>'
  };
  function row(ic,lb,vl){return '<div class="rw"><span class="ic">'+ic+'</span><span><span class="lb">'+lb+'</span>'+vl+'</span></div>';}
  var sp='<div class="rbsp" aria-label="제품 특징">'
    +row(I.m,'소재','<span class="vl tx">이탈리아 알칸타라®</span><span class="sub">프리미엄 알칸타라</span>')
    +row(I.c,'색상',cnt>1?'<span class="vl">'+cnt+'<small>가지 색상</small></span>':'<span class="vl tx">처음 느껴보는 감촉</span>')
    +(w?row(I.w,'무게','<span class="vl">'+w+'<small>g</small></span>'):'')
    +'</div>';
  var style=(document.title||'').split(' : ')[0].replace(/\s*-\s*[^-]+$/,'');
  var ds='<div class="rbds"><h3>제품 설명</h3><p class="st">'+style+'</p><div class="tx">'
    +'<p>로얄 블랑은 스포츠카의 실내에서 영감을 받았습니다. '+n+'에 맞는 알칸타라®의 결과 두께, 마감을 수없이 연구한 끝에, 손끝에 닿는 순간 처음 느껴보는 고급스러운 분위기를 완성했습니다.</p>'
    +'<p>'+P2[r[3]]+'</p><p>지금 세대와 다음 세대가 함께 누릴 미적 감각. ROYAL BLANC.</p></div>'
    +'<button type="button" aria-expanded="false"><i>+</i><span>더 읽어보기</span></button></div>';
  function put(){
    var g=document.querySelector('.goods_summary .fr-view'); if(!g)return false;
    if(g.querySelector('.rbsp'))return true;
    var root=g.firstElementChild&&g.children.length===1?g.firstElementChild:g;
    var box=document.createElement('div'); box.innerHTML=sp+ds;
    var anchor=root.querySelector('.px-mdd')||root.querySelector('details.px-mdl-src');
    if(anchor&&anchor.parentNode===root){root.insertBefore(box,anchor.nextSibling);}else{root.appendChild(box);}
    var d=box.querySelector('.rbds'), b=d.querySelector('button');
    b.onclick=function(){var o=d.classList.toggle('op');b.setAttribute('aria-expanded',o);b.querySelector('i').textContent=o?'−':'+';b.querySelector('span').textContent=o?'접기':'더 읽어보기';};
    /* 체크(✓) 목록 맨 위에 '국내 최초 알칸타라 소재' 한 줄 (2026-12-14 대표 요청) */
    if(!root.querySelector('[data-rb1st]')){var ps=root.querySelectorAll('p'),fp=null;for(var k=0;k<ps.length;k++){var s=ps[k].firstElementChild;if(s&&s.tagName==='SPAN'&&(/✓/.test(s.textContent)||s.classList.contains('px-ck'))){fp=ps[k];break;}}
      if(fp){var c=fp.cloneNode(true);c.setAttribute('data-rb1st','1');while(c.lastChild&&c.lastChild!==c.firstElementChild)c.removeChild(c.lastChild);c.appendChild(document.createTextNode('이탈리아 알칸타라® 소재'));fp.parentNode.insertBefore(c,fp);}}
    /* 휴대폰 케이스(iPhone·Galaxy, Galaxy는 3번이 무선 충전): 기존 요약(리드문+✓목록)을 아이콘형 5개 특징으로 교체 (2026-12-15) */
    if((r[3]==='ip'||r[3]==='gx')&&!root.querySelector('.rbft')){
      var ps2=root.querySelectorAll('p'),ck=null;for(var q=0;q<ps2.length;q++){var s2=ps2[q].firstElementChild;if(s2&&s2.tagName==='SPAN'&&(/✓/.test(s2.textContent)||s2.classList.contains('px-ck'))){ck=ps2[q];break;}}
      if(ck){var lst=ck.parentNode,ld=root.querySelector('.px-ld');
        var FI={
          up:'<path d="M2.5 13.5l7.5-7 7.5 7M5.5 14.5l4.5-4.2 4.5 4.2"/>',
          tc:'<path d="M3 16c2-2 4-2 6 0s4 2 6 0 3-1 3-1M6 11l4-5 4 5"/>',
          ms:'<circle cx="10" cy="8" r="5"/><circle cx="10" cy="8" r="1.6"/><path d="M10 13v5"/>',
          ed:'<rect x="3" y="3" width="14" height="14" rx="3.5"/><path d="M7 10.2l2.1 2.1L13.2 8"/>',
          cl:'<path d="M3 13.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0M3 17c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0M7.5 4.2c-.9 1.3-1.5 2.2-1.5 3a1.5 1.5 0 003 0c0-.8-.6-1.7-1.5-3zM12.5 4.2c-.9 1.3-1.5 2.2-1.5 3a1.5 1.5 0 003 0c0-.8-.6-1.7-1.5-3z"/>'
        };
        var FT=[['up','이탈리아 Alcantara®','고급 자동차 인테리어에 쓰이는 이탈리아산 소재로 감쌌습니다.'],
          ['tc','손끝에서 느껴지는 독보적인 부드러움','스웨이드처럼 부드럽고 따뜻하면서, 손에서 미끄러지지 않습니다.'],
          (r[3]==='gx'?['ms','기종 전용 설계','카메라 배열과 버튼 위치를 기종에 맞춰 재단했습니다.']:['ms','MagSafe 및 무선 충전 완벽 호환','케이스를 벗기지 않고 충전기와 카드지갑을 그대로 씁니다.']),
          ['ed','높게 설계된 엣지로 화면과 카메라 보호','렌즈와 화면보다 테두리가 먼저 바닥에 닿습니다.'],
          ['cl','오염에 강하고 간편한 세척 및 관리','얼룩이 잘 묻지 않고, 살짝 적신 천으로 가볍게 닦아냅니다.']];
        var fb=document.createElement('div');fb.className='rbft';
        fb.innerHTML='<p class="rbFirst" style="margin:0 0 8px;font-size:14px;font-weight:600;line-height:1.4;color:#141414;letter-spacing:-0.01em">\uD83E\uDD47 국내 최초 프리미엄 알칸타라</p><h3>스포츠카의 실내를, 손 안으로</h3>'+FT.map(function(f){return '<div class="fi"><svg viewBox="0 0 20 20">'+FI[f[0]]+'</svg><div><b>'+f[1]+'</b><span>'+f[2]+'</span></div></div>';}).join('');
        lst.parentNode.insertBefore(fb,lst);lst.style.display='none';if(ld)ld.style.display='none';}
    }
    return true;
  }
  if(!put()){var t=0,iv=setInterval(function(){if(put()||++t>40)clearInterval(iv);},150);}
})();

}catch(e){try{console.error("[rb-footer 15]",e)}catch(_){}}

/* [16] (function(){ if(window.__rbBag) return; window.__rbBag=1; */
try{

(function(){
  if(window.__rbBag) return; window.__rbBag=1;
  var B=document.body, P=location.pathname;
  var X='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#141414" stroke-width="1.2"><path d="M4 4l12 12M16 4L4 16"/></svg>';
  var ARR='<svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="#141414" stroke-width="1.2"><path d="M1 1l6 6-6 6"/></svg>';
  /* 아임웹 저장 시 HTML 엔티티가 풀리므로 엔티티 문자열을 직접 쓰지 않음 */
  function esc(s){var A='&';return String(s||'').replace(/[&<>"]/g,function(c){return A+({'&':'amp','<':'lt','>':'gt','"':'quot'}[c])+';'})}
  function sheet(id,html){
    var w=document.getElementById(id);
    if(!w){w=document.createElement('div');w.id=id;document.body.appendChild(w)}
    w.className='';
    w.innerHTML='<div class="dim"></div><div class="sh" role="dialog" aria-modal="true">'+html+'</div>';
    return w;
  }
  function open(w){w.classList.add('on');requestAnimationFrame(function(){requestAnimationFrame(function(){w.classList.add('show')})});document.documentElement.style.overflow='hidden'}
  function close(w){w.classList.remove('show');document.documentElement.style.overflow='';setTimeout(function(){w.classList.remove('on')},200)}

  /* ===== 1) 상품 상세 ===== */
  if((B.classList.contains('shop_view')||/^\/shop_view/.test(P)) && window.SITE_SHOP_DETAIL){
    /* 상품 주소가 /shop_view/, /shop/, /메뉴/?idx= 등 여러 형태라 body 클래스 shop_view로 판별 */
    B.classList.add('rb-bag');
    var SOLD=!!document.querySelector('.btn-soldout');
    if(SOLD) B.classList.add('rb-soldout');
    var LBL=SOLD?'품절':'구매하기'; /* 2026-12-16: rbBuyNp와 같은 글자로(글자 바뀜 깜빡임 제거) */
    function relabel(){
      document.querySelectorAll('.buy_btns.pc ._btn_buy, .pay-box .btn.defualt.buy, .pay-box .btn.opt.cart').forEach(function(a){ if(a.textContent.trim()!==LBL) a.textContent=LBL; });
    }
    relabel(); setTimeout(relabel,600);
    /* 모바일 하단 구매 바와 우측 하단 상담 버튼(#rbHelp)이 겹치지 않게 상담 버튼을 바 위로 올림 */
    function lift(){var h=document.getElementById('rbHelp');if(!h)return;var w=document.querySelector('.buy_btns.mobile .cart_btn');if(w&&w.offsetHeight&&getComputedStyle(w).position==='fixed'&&getComputedStyle(w).display!=='none'){h.style.setProperty('bottom',(w.offsetHeight+12)+'px','important')}else{h.style.removeProperty('bottom')}}
    lift(); setTimeout(lift,800); setTimeout(lift,2500); addEventListener('resize',lift);
    function hasOpts(){ return !!document.querySelector('.opt_block:not(.order_quantity_area):not(.total) select, .opt_block:not(.order_quantity_area):not(.total) ._option_select, .opt_block:not(.order_quantity_area):not(.total) .dropdown'); }
    function add(){ B.classList.add('rb-adding'); setTimeout(function(){B.classList.remove('rb-adding')},3000); SITE_SHOP_DETAIL.addCart(); }
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('.buy_btns.pc ._btn_buy, .pay-box .btn.defualt.buy');
      if(!a||SOLD) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if(a.classList.contains('defualt') && hasOpts()){ SITE_SHOP_DETAIL.showMobileOptions('buy'); return; }
      add();
    },true);
    var al=document.getElementById('shop_detail_add_cart_alarm');
    if(al){
      new MutationObserver(function(){
        if(getComputedStyle(al).display!=='none' && !al.__rb){
          al.__rb=1; try{SITE_SHOP_DETAIL.hideAddCartAlarm()}catch(_){}
          setTimeout(function(){al.__rb=0},400);
          showAdded();
        }
      }).observe(al,{attributes:true,attributeFilter:['style','class']});
    }
    function showAdded(){
      var rec=document.getElementById('shop_detail_add_cart_alarm_with_product_recommendation')||{dataset:{}};
      var full=rec.dataset.prodName||(document.querySelector('meta[property="og:title"]')||{}).content||'';
      var parts=full.split(' - '), color=parts.length>2?parts.pop():'', name=parts.join(' - ');
      var img=rec.dataset.prodImage||(document.querySelector('meta[property="og:image"]')||{}).content||'';
      var pr=(document.querySelector('.pay_detail .real_price, .real_price')||{}).textContent||'';
      var w=sheet('rbBag',
        '<div class="hd"><p>쇼핑백에 추가되었습니다.</p><button class="x" aria-label="닫기">'+X+'</button></div>'+
        '<div class="it"><div class="im">'+(img?'<img src="'+esc(img)+'" alt="">':'')+'</div>'+
        '<div class="tx"><div class="nm">'+esc(name)+'</div>'+(color?'<div class="sub">색상: '+esc(color)+'</div>':'')+'<div class="pr">'+esc(pr.trim())+'</div></div></div>'+
        '<a class="bt pri" href="/shop_cart?rbgo=1">결제</a>'+
        '<a class="bt sec" href="/shop_cart">쇼핑백 보기</a>'+
        '<button class="more" type="button">쇼핑 계속하기</button>');
      w.querySelector('.x').onclick=w.querySelector('.more').onclick=w.querySelector('.dim').onclick=function(){close(w)};
      open(w);
    }
  }

  /* ===== 2) 쇼핑백 페이지 ===== */
  if(B.classList.contains('shop_cart')||/^\/shop_cart/.test(P)){
    var go=/[?&]rbgo=1/.test(location.search);
    if(go){var ov=document.createElement('div');ov.id='rbGo';ov.textContent='결제 페이지로 이동합니다';B.appendChild(ov);setTimeout(function(){var o=document.getElementById('rbGo');o&&o.remove()},8000);}
    var MAP={'장바구니':'쇼핑백','장바구니에 담긴 상품이 없어요':'쇼핑백이 비어 있습니다','원하는 상품을 담아보세요!':'마음에 드는 제품을 담아 보세요.','주문하기':'결제하기','상품 둘러보기':'쇼핑 계속하기'};
    function fix(){
      var host=document.querySelector('._cart_list_wrap'); if(!host) return;
      host.querySelectorAll('h1,h2,h3,p,span,div,button').forEach(function(e){
        if(e.children.length===0){ var t=e.textContent.trim(); if(MAP[t]&&t!==MAP[t]) e.textContent=MAP[t]; if(t==='품절 삭제') e.classList.add('rb-hide'); }
        if(e.tagName==='BUTTON') e.childNodes.forEach(function(c){ if(c.nodeType===3 && MAP[c.textContent.trim()]) c.textContent=MAP[c.textContent.trim()]; });
      });
      host.querySelectorAll('div').forEach(function(d){ var t=d.textContent; if(/배송 방식/.test(t)&&/상품금액/.test(t)&&!/주문금액/.test(t)&&d.parentElement&&/주문금액/.test(d.parentElement.textContent)){ d.classList.add('rb-hide'); var pv=d.previousElementSibling; if(pv&&pv.textContent.trim()==='') pv.classList.add('rb-hide'); } });
      var hasHd=[].some.call(host.querySelectorAll('h1,h2,h3,span,div'),function(e){return e.children.length===0&&e.textContent.trim()==='쇼핑백'&&e.offsetParent});
      var tt=document.querySelector('.rb-bag-title');
      if(!tt){ tt=document.createElement('div');tt.className='rb-bag-title';tt.innerHTML='쇼핑백<small>결제 후 2~3영업일 내 출고됩니다.</small>';host.parentNode.insertBefore(tt,host); }
      tt.classList.toggle('rb-hide',hasHd);
      var ob=document.querySelector('button.cart-order-button--primary');
      if(ob && !document.querySelector('.rb-cont')){ var lk=document.createElement('a'); lk.className='rb-cont'; lk.href='/all-products'; lk.textContent='쇼핑 계속하기'; ob.parentElement.appendChild(lk); }
      if(go && ob && !ob.disabled){ go=false; history.replaceState(null,'','/shop_cart'); ob.click(); }
    }
    var tm, w8=0;
    (function boot(){
      var host=document.querySelector('._cart_list_wrap');
      if(!host){ if(++w8<80) setTimeout(boot,100); return; }
      new MutationObserver(function(){ clearTimeout(tm); tm=setTimeout(fix,40); }).observe(host,{childList:true,subtree:true,characterData:true});
      fix();
    })();
  }

  /* ===== 3) 결제 페이지 '선물 및 포장' 카드 =====
     관리자 > 쇼핑 설정 > 주문 > '주문 추가 정보'의 여러 줄 텍스트 항목 '선물 메시지'(필수 아님)를 카드로 바꿔 보여 줌.
     메시지는 그 항목에 그대로 저장(관리자 주문 상세에 기록). 비어 있으면 일반 주문. */
  if(B.classList.contains('shop_payment')||/^\/shop_payment/.test(P)){
    var MSG_LABEL='선물 메시지', MAXL=6, MAXC=150;
    /* 모바일 결제 하단 고정 바와 상담 버튼(#rbHelp)이 겹치지 않게 */
    function liftP(){var h=document.getElementById('rbHelp');if(!h)return;var bar=null;[].forEach.call(document.querySelectorAll('button'),function(b){if(bar||b.textContent.trim()!=='결제하기')return;var e=b;while(e&&e!==B&&getComputedStyle(e).position!=='fixed')e=e.parentElement;if(e&&e!==B&&e.offsetHeight&&e.getBoundingClientRect().bottom>=innerHeight-2)bar=e});if(bar){h.style.setProperty('bottom',(bar.offsetHeight+12)+'px','important')}else{h.style.removeProperty('bottom')}}
    [300,1200,3000,6000].forEach(function(t){setTimeout(liftP,t)}); addEventListener('resize',liftP);
    var GIMG='<div class="gimg"><svg viewBox="0 0 160 90" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g transform="rotate(-4 100 45)"><rect x="70" y="14" width="66" height="58" fill="#c7d3e8"/></g><g transform="rotate(3 80 40)"><rect x="52" y="20" width="64" height="38" fill="#ffffff" stroke="#e6e3dc" stroke-width=".6"/></g><g transform="rotate(-6 70 55)"><rect x="34" y="38" width="70" height="38" fill="#1f3c88"/><path d="M34 38 L69 58 L104 38" fill="none" stroke="#17306e" stroke-width="1"/><text x="69" y="70" text-anchor="middle" font-family="Didot,Bodoni 72,serif" font-size="4.2" letter-spacing="1" fill="#e9edf7">ROYAL BLANC</text></g></svg></div>';
    function findField(label){
      var els=document.querySelectorAll('main label, main p, main span, main div, main h4, main strong');
      for(var i=0;i<els.length;i++){ var e=els[i]; if(e.children.length===0 && e.textContent.trim().replace(/\s*\*$/,'')===label){
        var box=e; for(var k=0;k<6 && box;k++){ if(box.querySelector('textarea,input')) return box; box=box.parentElement; } } }
      return null;
    }
    function setNative(el,v){ var p=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(p,'value').set.call(el,v); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true})); }
    var tries=0;
    (function wait(){
      var mBox=findField(MSG_LABEL);
      if(!mBox){ if(++tries<60) setTimeout(wait,200); return; }
      if(document.getElementById('rbGift')) return;
      var ta=mBox.querySelector('textarea,input');
      var form=ta.closest('form')||mBox, box=form.parentElement;
      var hd=box.querySelector('header'); if(hd){ var lf=[].filter.call(hd.querySelectorAll('*'),function(e){return e.children.length===0&&e.textContent.trim()})[0]||hd; lf.textContent='선물 및 포장'; }
      var card=document.createElement('div'); card.id='rbGift';
      form.style.display='none'; box.insertBefore(card,form.nextSibling);
      function render(){
        var m=(ta&&ta.value)||'';
        card.innerHTML='<div class="card">'+GIMG.replace('gimg','gimg sm').replace('0 0 160 90','30 8 110 76')+'<div class="gt"><div class="t1">선물하기</div>'+
          (m?'<div class="msgprev">'+esc(m)+'</div>':'<div class="t2">선물에 특별한 메시지를 추가해 보세요</div>')+
          '</div><span class="arr">'+ARR+'</span></div>';
        card.querySelector('.card').onclick=edit;
      }
      function edit(){
        var w=sheet('rbBag',
          '<div class="hd"><p>선물하기</p><button class="x" aria-label="닫기">'+X+'</button></div>'+
          '<div id="rbGiftSheet">'+GIMG+'<div class="lb">메시지를 작성하세요</div>'+
          '<textarea class="ta" placeholder="여기에 작성하세요" maxlength="'+MAXC+'"></textarea>'+
          '<div class="meta"><span class="left"></span><button type="button" class="del">메시지 삭제하기</button></div>'+
          '<button type="button" class="bt pri done">완료하기</button></div>');
        var t=w.querySelector('.ta'); t.value=(ta&&ta.value)||'';
        var left=w.querySelector('.left');
        function cnt(){ var lines=t.value.split('\n'); if(lines.length>MAXL){t.value=lines.slice(0,MAXL).join('\n')} left.textContent=(MAXL-t.value.split('\n').length+(t.value?0:1))+'줄 남음'; }
        t.oninput=cnt; cnt();
        w.querySelector('.del').onclick=function(){t.value='';cnt();t.focus()};
        w.querySelector('.x').onclick=w.querySelector('.dim').onclick=function(){close(w)};
        w.querySelector('.done').onclick=function(){ if(ta) setNative(ta,t.value.trim()); close(w); render(); };
        open(w);
      }
      render();
    })();
  }
  /* ===== 4) 쇼핑백 '옵션 변경' 창: 색상 변경 =====
     색상마다 별도 상품(idx)이라, 다른 색을 고르고 [변경]을 누르면 새 색을 같은 수량으로 담은 뒤 기존 항목을 지우고 새로고침.
     색상 목록 = /model 페이지 코드 위젯의 var D(모델·색상·idx·사진), 하루 동안 브라우저에 보관. */
  if(B.classList.contains('shop_cart')||/^\/shop_cart/.test(P)){
    var CC={'Deep Black':'#1c1c1c','Space Gray':'#4a494e','Wine Red':'#5e2733','Navy Blue':'#1f2c3d','Ocean Blue':'#355078','Nardo Gray':'#6a6d74','Orange':'#cf6a32','Midnight Green':'#3f5649','Chocolate Brown':'#3b2a22'};
    var cur={item:null,idx:null,model:null,pick:null};
    function models(){
      try{var c=JSON.parse(localStorage.getItem('rbModelD')||'null');if(c&&Date.now()-c.t<864e5)return Promise.resolve(c.d)}catch(e){}
      return fetch('/model',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){
        var i=h.indexOf('var D=');if(i<0)return [];var j=h.indexOf('];',i);var d=JSON.parse(h.slice(i+6,j+1));
        try{localStorage.setItem('rbModelD',JSON.stringify({t:Date.now(),d:d}))}catch(e){}return d;
      }).catch(function(){return []});
    }
    function findModel(d,idx){for(var i=0;i<d.length;i++){var c=d[i].c||[];for(var k=0;k<c.length;k++){if(+c[k][1]===+idx)return {m:d[i],k:k}}}return null}
    function render(){
      var L=document.getElementById('shop_cart_change_layer');if(!L||!cur.model)return;
      var box=L.querySelector('#prod_selected_options');if(!box||L.querySelector('#rbColor'))return;
      var m=cur.model.m,cs=m.c;if(!cs||cs.length<2)return;
      var w=document.createElement('div');w.id='rbColor';
      var h='<div class="hd"><span>색상</span><b></b></div><div class="sw">';
      cs.forEach(function(c){h+='<button type="button" data-idx="'+c[1]+'" data-n="'+c[0]+'" data-img="'+(c[2]||'')+'" aria-label="'+c[0]+'" style="--c:'+(CC[c[0]]||'#8a8780')+'"><i></i></button>'});
      w.innerHTML=h+'</div>';box.parentNode.insertBefore(w,box);
      function sel(btn){
        [].forEach.call(w.querySelectorAll('button'),function(b){b.classList.toggle('on',b===btn)});
        w.querySelector('.hd b').textContent=btn.getAttribute('data-n');cur.pick=+btn.getAttribute('data-idx');
        var nm=L.querySelector('.item-opt .name');if(nm){if(!nm.getAttribute('data-o'))nm.setAttribute('data-o',nm.textContent.replace(/\u00a0/g,' '));nm.textContent=nm.getAttribute('data-o').replace(/ - [^-]+$/,'')+' - '+btn.getAttribute('data-n')}
        var im=L.querySelector('.item-opt img'),src=btn.getAttribute('data-img');if(im&&src){if(!im.getAttribute('data-o'))im.setAttribute('data-o',im.src);im.src=+cur.pick===+cur.idx?im.getAttribute('data-o'):'https://cdn.imweb.me/thumbnail/'+src}
      }
      w.addEventListener('click',function(e){var b=e.target.closest('button');if(b)sel(b)});
      sel(w.querySelector('button[data-idx="'+cur.idx+'"]')||w.querySelector('button'));
    }
    function tryRender(n){render();if(!document.querySelector('#rbColor')&&n>0)setTimeout(function(){tryRender(n-1)},250)}
    function hook(){
      var S=window.SITE_SHOP_CART,D=window.SITE_SHOP_DETAIL;if(!S||!D||S.__rbc)return;S.__rbc=1;
      var o1=S.showChangeCartItem;S.showChangeCartItem=function(a){cur.item=a;cur.idx=null;cur.model=null;cur.pick=null;var x=document.getElementById('rbColor');if(x)x.remove();return o1.apply(this,arguments)};
      var o2=D.loadOption;D.loadOption=function(t,i){if(t==='cart'){cur.idx=+i;models().then(function(d){cur.model=findModel(d,i);tryRender(20)})}return o2.apply(this,arguments)};
    }
    hook();setTimeout(hook,800);setTimeout(hook,2500);
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('#shop_cart_change_layer .to-order');
      if(!a||!cur.pick||!cur.idx||cur.pick===cur.idx||!cur.item)return;
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      if(a.classList.contains('rb-busy'))return;a.classList.add('rb-busy');a.textContent='변경 중';
      var L=document.getElementById('shop_cart_change_layer');var inp=L&&[].filter.call(L.querySelectorAll('input.form-control'),function(x){return x.offsetParent})[0];var cnt=Math.max(1,parseInt(inp&&inp.value,10)||1);
      function post(withTpl){var q='prodIdx='+cur.pick+'&orderCount='+cnt+'&deliv_type=parcel&deliv_pay_type=price&deliv_country=KR'+(withTpl?'&shipping_template_code=T20261007a6d4aaff654f6':'');
        return fetch('/shop/add_cart.cm',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest'},body:q}).then(function(r){return r.json()})}
      post(true).then(function(j){return j&&j.msg==='SUCCESS'?j:post(false)}).then(function(j){
        if(!j||j.msg!=='SUCCESS')throw j;
        return Promise.resolve(window.SITE_SHOP_CART.removeCartItem(cur.item));
      }).then(function(){setTimeout(function(){location.reload()},600)}).catch(function(){a.classList.remove('rb-busy');a.textContent='다시 시도해 주세요'});
    },true);
  }
})();

}catch(e){try{console.error("[rb-footer 16]",e)}catch(_){}}

/* [17] id="rbStatHide" 상세 상단 요약 박스(9색·출고·무료배송) 숨김 (2026-12-14 대표 요청) */
try{

(function(){
  /* 상품 상세(/shop_view, /shop 모두): 본문 위 요약 박스 숨김. 본문이 스크롤 시 늦게 로드되므로 관찰 */
  function on(){return document.body&&(document.body.classList.contains('shop_view')||/^\/shop(_view)?\/?$/.test(location.pathname)&&/idx=/.test(location.search));}
  function h(){document.querySelectorAll('[id="prod_detail_body"]>*').forEach(function(c){if(c.style.display==='none')return;var t=c.textContent;if(!/plx-acc|plx-rec/.test(c.className)&&t.indexOf('결제 후 출고')>-1&&t.length<200){c.style.display='none';}});}
  function start(){if(!on())return;h();var q=0,mo=new MutationObserver(function(){if(q)return;q=1;requestAnimationFrame(function(){q=0;h();});});
    document.querySelectorAll('[id="prod_detail_body"]').forEach(function(b){mo.observe(b.parentNode||b,{childList:true,subtree:true});});
    var k=0,iv=setInterval(function(){h();if(++k>600)clearInterval(iv);},500);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){try{console.error("[rb-footer 17]",e)}catch(_){}}

/* [18] id="rbHeroMarkJs" /* 홈 첫 화면 영상 다운로드 중단 (RB 모노그램으로 대체, 2026-12-14) *_/ (function */
try{

/* 홈 첫 화면 영상 다운로드 중단 (RB 모노그램으로 대체, 2026-12-14) */
(function(){var n=0,t=setInterval(function(){var v=document.getElementById('axhV'),p=document.getElementById('axhPoster');
if(v&&(v.getAttribute('src')||v.networkState!==0)){try{v.pause();v.removeAttribute('src');v.removeAttribute('poster');v.preload='none';v.load();}catch(e){}}
if(p&&p.getAttribute('src'))p.removeAttribute('src');
if(++n>30)clearInterval(t);},100);})();

}catch(e){try{console.error("[rb-footer 18]",e)}catch(_){}}

/* [19] id="rbHeroCopy" /* 홈 첫 화면 로고 네임 + 문구 (2026-12-14 대표 결정) *_/ (function(){var h */
try{

/* 홈 첫 화면 로고 네임 + 문구 (2026-12-14 대표 결정) */
(function(){var hero=document.querySelector('.axh .hero');if(!hero)return;
var h=hero.querySelector('h1');if(h)h.innerHTML='이탈리아 알칸타라<br> 프리미엄 소재';
if(hero.querySelector('.rbWm'))return;
var logo=[].filter.call(document.querySelectorAll('img.normal_logo'),function(i){return i.getAttribute('src')})[0];if(!logo)return;
var w=document.createElement('div');w.className='rbWm';w.setAttribute('aria-hidden','true');var im=document.createElement('img');im.alt='';im.src=logo.getAttribute('src');w.appendChild(im);hero.appendChild(w);})();

}catch(e){try{console.error("[rb-footer 19]",e)}catch(_){}}

/* [20] (function(){ if(!/^\/model/.test(location.pathname))return; */
try{

(function(){
if(!/^\/model/.test(location.pathname))return;
var HEX={'Deep Black':'#1c1c1e','Black':'#1c1c1e','Space Gray':'#56585d','Charcoal':'#3b3d41','Wine Red':'#6b1f33','Burgundy':'#6b1f33','Navy Blue':'#262f4d','Navy':'#262f4d','Deep Navy':'#262f4d','Ocean Blue':'#3e6b8f','Deep Blue':'#1f3b66','Blue':'#3e6b8f','Nardo Gray':'#9b9b9d','Grey':'#7b7d82','Orange':'#c4662c','Midnight Green':'#2b483e','Deep Green':'#2b483e','Forest Green':'#2b483e','Green':'#2b483e','Chocolate Brown':'#54382a','Dark Brown':'#54382a'};
var D=null;
function data(){if(D)return D;var K='var D'+'=[{';var t=[].map.call(document.scripts,function(x){return x.textContent}).filter(function(x){return x.indexOf(K)>-1&&x.indexOf('pm-rec')>-1})[0];if(!t)return null;var p=t.indexOf(K);p+=6;try{D=JSON.parse(t.slice(p,t.indexOf('];',p)+1))}catch(e){D=null}return D}
function rep(m){for(var i=0;i<m.c.length;i++){if(/Gray|Grey|Charcoal/.test(m.c[i][0]))return m.c[i]}return m.c[0]}
function run(){
 var cs=document.querySelectorAll('.pm-rec .pm-c');if(!cs.length)return false;
 var d=data();if(!d)return false;
 cs.forEach(function(c){
  if(c.querySelector('.rbCl'))return;
  var img=c.querySelector('.pm-ph img'),src=img?img.getAttribute('src')||'':'',hr=(c.querySelector('.pm-ph')||{}).getAttribute?c.querySelector('.pm-ph').getAttribute('href')||'':'';
  var col=null;
  d.forEach(function(m){if(col)return;var r=m.c&&m.c.length?rep(m):null;if(!r||!r[0])return;
   if((r[2]&&src.indexOf(r[2])>-1)||hr==='/model?model='+m.s||(m.u&&hr===m.u))col=r[0]});
  if(!col)return;
  var s=document.createElement('span');s.className='rbCl';var i=document.createElement('i');i.style.setProperty('--c',HEX[col]||'#8a8780');s.appendChild(i);s.appendChild(document.createTextNode(col));
  var n=c.querySelector('.pm-n');if(n&&n.parentNode)n.parentNode.insertBefore(s,n.nextSibling);
 });
 return true;
}
if(!run()){var t=0,iv=setInterval(function(){if(run()||++t>80)clearInterval(iv)},100)}
})();

}catch(e){try{console.error("[rb-footer 20]",e)}catch(_){}}

/* [21] id="rbBundleJs" (function(){ /* 아이폰 케이스 idx 범위 (갤럭시 제외). 케이스 판매가는 페이지에서 읽음 */
try{

(function(){
  /* 아이폰 케이스 idx 범위 (갤럭시 제외). 케이스 판매가는 페이지에서 읽음 */
  var CASE=[[1,9],[341,349],[381,389],[47,118]];
  /* 색상 9종: 이름, 표시색 */
  var C=[["Deep Black","#1c1c1c"],["Space Gray","#5b5c60"],["Wine Red","#5a2329"],["Navy Blue","#1f2a3c"],["Ocean Blue","#2f5a8f"],["Nardo Gray","#7d7f82"],["Orange","#c8692e"],["Midnight Green","#2f4a3a"],["Chocolate Brown","#3a2a22"]];
  /* 맥세이프 카드지갑: idx 147~155, 사진 id */
  var WI=["4c4d1e1b124c0","a40793396bb32","a0f77db4be7d3","3850057d119a0","ce3818cd6c508","a7993fe8c3463","86422409f8246","07d69083c9a4f","2532ea9ad131d"];
  /* 에어팟 케이스: 모델명, 첫 idx(색 순서대로 +0~8), 사진 id(20261015/) */
  var A=[
   ["AirPods Pro 3",174,["72cbdfa132cc43cd","fac2e1ba8cc24a0c","8be751b7a2af4998","1b9a4f3833da46e6","909fff0be31e472e","6798c56524ad4e58","5b9b9667b0234a7f","f53cf8ba6c0e48aa","f1e72a9a3d9b4d47"]],
   ["AirPods Pro 2",165,["b20b4c955c21463e","be108e6fbede4267","c8855806b5104823","fae5a910badc44ea","e665379d924c4ccb","eaa01aef54894903","a7b405f0e7864cf5","003d27b19c384d23","2fcff521538b4068"]],
   ["AirPods Pro 1",156,["51bda1d2b3d24a96","928da675de494608","b6c180bd7a1348aa","f914db1f3fcd4fbf","83fc82fad5d24c24","309531e3bc2d4a2e","bc6ff036de6443ad","fdc39bf49ab64d77","704c9011334d4bd4"]],
   ["AirPods 3",183,["ae2f748414cf4d91","f5760e488adc4cf7","80560d873b8f4748","cf7a7bd94bad4cb7","5568a972776740d9","9172101b95ed4f7c","4d5faf19d42849bd","0c3c8dbe84384127","eeca82c165c24cf1"]]];
  /* 가격 (아임웹 혜택 3종과 같아야 함) : 단품가 / 세트 안 가격 */
  var WL=87000, WP=77000, WB=37900, AP=71000, AB=27900, CB=119000; /* 2026-12-19 +2만원 인상, 세트 39% 유지 */ /* WL=지갑 정가, WP=지갑 판매가 */
  /* 크리스마스 배너: 제목·마감 (마감 지나면 배너 자동 숨김) 2026-12-25 대표 요청으로 26일까지 연장, 2026-12-26 대표 요청으로 연말 이벤트(12/31까지)로 전환 */
  var XT="연말 역대 할인 이벤트", XEND=new Date("2026-12-31T23:59:59+09:00");
  var IMG="https://cdn-optimized.imweb.me/upload/S20261007f588fffea0abb/", AIMG="https://cdn.imweb.me/thumbnail/20261015/";
  function idx(){var m=location.search.match(/[?&]idx=(\d+)/);return m?+m[1]:0}
  function isCase(i){return CASE.some(function(r){return i>=r[0]&&i<=r[1]})}
  function num(t){return +(String(t||'').replace(/[^0-9]/g,''))||0}
  function won(n){return n.toLocaleString('ko-KR')+'원'}
  function build(){
    if(!document.body.classList.contains('shop_view')&&!document.querySelector('.goods_summary'))return;
    var i=idx(); if(!isCase(i)||document.querySelector('.rbB'))return;
    var gs=document.querySelector('.goods_summary'); if(!gs)return;
    var rp=document.querySelector('.pay_detail .real_price');
    var cp=num(rp&&rp.textContent); if(!cp)return;
    var cb=(i>=381&&i<=389)?129000:CB; /* 2026-12-26 대표: iPhone Duo는 세트 안에서도 단품가 129,000원 (아임웹 케이스 혜택에서 Duo 제외) */
    var sp=document.querySelector('.pay_detail .sale_price'); var co=Math.max(cp,num(sp&&sp.textContent)); /* 케이스 정가 */
    var name=(document.querySelector('.goods_summary .view_tit, .view_tit')||{}).textContent||'';
    var model=(name.split(' - ')[0]||'').trim();
    var og=document.querySelector('meta[property="og:image"]'); var cimg=og?og.content:'';
    /* 케이스 색 = 상품명 마지막 ' - ' 뒤 (Grey→Gray). 액세서리는 같은 색으로 구성 */
    var cn=(name.split(' - ').pop()||'').trim().toLowerCase().replace(/grey/g,'gray'); var ci=1;
    C.forEach(function(c,n){if(cn.indexOf(c[0].toLowerCase())===0)ci=n});
    var st={w:ci,a:0,ac:ci}; /* 처음 열 때 맥세이프 세트 선택(대표 결정). 지갑·에어팟 색 = 케이스 색 */
    function item(cls,img,t,p,o){return '<div class="rbB-i"><img class="'+cls+'" src="'+img+'" alt=""><i class="'+cls+'-t">'+t+'</i><em>'+won(p)+'<s>'+won(o)+'</s></em></div>'}
    var plus='<div class="rbB-plus">+</div>';
    var cItem=item('rbB-ci',cimg,model+' Case',cb,co);
    function wItem(){return item('rbB-wi','','MagSafe Card Wallet',WB,WL)}
    function aItem(){return item('rbB-ai','','AirPods Case',AB,AP)}
    var wPick='';
    var aPick='<p class="rbB-wl">AIRPODS MODEL</p><div class="rbB-md">'+A.map(function(a,n){return '<button type="button" data-a="'+n+'">'+a[0].replace('AirPods ','')+'</button>'}).join('')+'</div>';
    var note='<p class="rbB-note">세트 할인은 쇼핑백과 결제 단계에서 자동 적용됩니다.</p>';
    function pts(a){return '<ul class="rbB-ck">'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
    var colTxt='케이스와 같은 <span class="rbB-cn"></span> 컬러로 구성';
    function card(k,ko,en,setP,listP,photos,pick,ck){
      var pc=Math.ceil(Math.round((1-setP/listP)*10000)/100); /* 할인율 올림(대표 결정) */
      return '<div class="rbB-c'+(k==='mag'?' on best':'')+'" data-k="'+k+'">'+(k==='mag'?'<span class="rbB-rib">가장 인기 있는 상품</span>':'')+'<div class="rbB-r"><span class="rbB-dot"></span><div class="rbB-t"><div class="rbB-n">'+ko+(pc>0?' <span class="rbB-pc">'+pc+'%</span>':'')+'</div><div class="rbB-s">'+en+'</div></div><div class="rbB-p">'+(listP>setP?'<s>'+won(listP)+'</s>':'')+'<b>'+won(setP)+'</b></div></div>'+
        (ck||'')+(photos?'<div class="rbB-x"><div class="rbB-g">'+photos+'</div>'+pick+note+'</div>':'')+'</div>';
    }
    var mP=cb+WB, mL=co+WL, aSP=cb+AB, aL=co+AP, fP=cb+WB+AB, fL=co+WL+AP;
    var el=document.createElement('div'); el.className='rbB';
    var now=new Date(), xmas=now<XEND; function kd(d){var x=new Date(d.toLocaleString('en-US',{timeZone:'Asia/Seoul'}));x.setHours(0,0,0,0);return x} var dd=Math.round((kd(XEND)-kd(now))/864e5); /* 한국 날짜 기준 D-day */
    function flakes(){var h='';for(var q=0;q<16;q++){var z=2+Math.random()*3;h+='<i class="rbB-sn" style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;opacity:'+(.45+Math.random()*.45).toFixed(2)+';animation-duration:'+(3.5+Math.random()*4).toFixed(1)+'s;animation-delay:-'+(Math.random()*7).toFixed(1)+'s"></i>'}return h}
    var snow='<svg class="rbB-sf" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2" stroke="currentColor" stroke-width="1" fill="none" stroke-linecap="round"/></svg>';
    var ban=xmas?'<div class="rbB-xm"><div class="rbB-fl">'+flakes()+'<i class="rbB-gl"></i></div><p class="rbB-xl">YEAR-END EDITION</p><p class="rbB-xt">'+XT+'</p><p class="rbB-xd">'+(XEND.getMonth()+1)+'월 '+XEND.getDate()+'일까지'+(dd>0?' · D-'+dd:'')+'</p></div>':'';
    var mn=model+' 케이스';
    el.innerHTML=ban+'<p class="rbB-h"><span>옵션 선택</span></p>'+
      card('one','케이스 단품','Case Only · '+won(co-cp)+' 할인',cp,co,'','')+
      card('mag','맥세이프 세트','MagSafe Set · '+won(mL-mP)+' 할인',mP,mL,cItem+plus+wItem(),wPick,pts([mn+' + 맥세이프 카드지갑',colTxt]))+
      card('air','에어팟 세트','AirPods Set · '+won(aL-aSP)+' 할인',aSP,aL,cItem+plus+aItem(),aPick,pts([mn+' + 에어팟 케이스',colTxt]));
    function paint(){
      [].forEach.call(el.querySelectorAll('.rbB-wi'),function(x){x.src=IMG+WI[st.w]+'.jpg'});
      [].forEach.call(el.querySelectorAll('.rbB-ai'),function(x){x.src=AIMG+A[st.a][2][st.ac]+'.jpg'});
      [].forEach.call(el.querySelectorAll('.rbB-ai-t'),function(x){x.textContent=A[st.a][0]+' Case'});
      [].forEach.call(el.querySelectorAll('.rbB-cn'),function(x){x.textContent=C[ci][0]});
      [].forEach.call(el.querySelectorAll('.rbB-md button'),function(b){b.classList.toggle('on',+b.dataset.a===st.a)});
    }
    paint();
    el.addEventListener('click',function(e){
      var m=e.target.closest('.rbB-md button'); if(m){e.stopPropagation();st.a=+m.dataset.a;paint();return}
      var c=e.target.closest('.rbB-c'); if(!c)return;
      [].forEach.call(el.querySelectorAll('.rbB-c'),function(x){x.classList.toggle('on',x===c)});
    });
    var anchor=gs.querySelector('.px-mdd'); if(anchor)anchor.after(el); else gs.appendChild(el);
    /* 선택한 세트에 함께 담을 상품 idx 목록 */
    window.__rbBundleSel=function(){var on=el.querySelector('.rbB-c.on');var k=on&&on.dataset.k,r=[];
      if(k==='mag'||k==='full')r.push(147+st.w);
      if(k==='air'||k==='full')r.push(A[st.a][1]+st.ac);
      return r};
  }
  /* 세트 선택 상태에서 쇼핑백에 담으면 액세서리도 함께 담기 */
  function addOne(p){
    function post(tpl){var q='prodIdx='+p+'&orderCount=1&deliv_type=parcel&deliv_pay_type=price&deliv_country=KR'+(tpl?'&shipping_template_code=T20261007a6d4aaff654f6':'');
      return fetch('/shop/add_cart.cm',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest'},body:q}).then(function(r){return r.json()})}
    return post(true).then(function(j){return j&&j.msg==='SUCCESS'?j:post(false)}).catch(function(){return null});
  }
  function hook(){
    var D=window.SITE_SHOP_DETAIL;if(!D||!D.addCart||D.__rbB)return;D.__rbB=1;
    var o=D.addCart;
    D.addCart=function(){var self=this,args=arguments,l=(window.__rbBundleSel&&window.__rbBundleSel())||[];
      if(!l.length)return o.apply(self,args);
      l.reduce(function(pr,p){return pr.then(function(){return addOne(p)})},Promise.resolve()).then(function(){o.apply(self,args)});
    };
  }
  var n=0,t=setInterval(function(){build();hook();if((document.querySelector('.rbB')&&window.SITE_SHOP_DETAIL&&SITE_SHOP_DETAIL.__rbB)||++n>40)clearInterval(t)},250);
})();

}catch(e){try{console.error("[rb-footer 21]",e)}catch(_){}}

/* [22] (function(){ var H={'Deep Black':'#1c1c1e','Black':'#1c1c1e' */
try{

(function(){
var H={'Deep Black':'#1c1c1e','Black':'#1c1c1e','Space Gray':'#56585d','Charcoal':'#3b3d41','Wine Red':'#6b1f33','Burgundy':'#6b1f33','Navy Blue':'#262f4d','Deep Navy':'#262f4d','Ocean Blue':'#3e6b8f','Blue':'#3e6b8f','Nardo Gray':'#9b9b9d','Grey':'#7b7d82','Orange':'#c4662c','Midnight Green':'#2b483e','Deep Green':'#2b483e','Green':'#2b483e','Chocolate Brown':'#54382a','Dark Brown':'#54382a'};
var N9=['Deep Black','Space Gray','Wine Red','Navy Blue','Ocean Blue','Nardo Gray','Orange','Midnight Green','Chocolate Brown'];
function z(n,ids){return ids.map(function(id,i){return [n[i],id]})}
var G=[
 z(N9,[341,342,343,344,345,346,347,348,349]),
 z(N9,[388,389,386,385,384,387,383,382,381]),
 z(['Deep Black','Space Gray','Nardo Gray','Wine Red'],[442,390,393,443]),
 z(N9,[174,175,176,177,178,179,180,181,182]),
 z(['Charcoal','Blue','Grey','Deep Green','Dark Brown'],[206,208,209,207,210]),
 z(['Black','Charcoal','Wine Red','Deep Navy','Blue','Grey','Green','Dark Brown'],[271,272,273,274,275,276,277,278]),
 z(['Black','Burgundy','Blue','Grey','Midnight Green'],[371,372,373,374,375]),
 z(N9,[147,148,149,150,151,152,153,154,155]),
 z(['Deep Black','Space Gray','Wine Red','Navy Blue','Ocean Blue','Nardo Gray','Midnight Green','Chocolate Brown'],[361,360,362,363,364,365,366,367]),
 z(N9,[332,333,334,335,336,337,338,339,340]),
 z(['Deep Black','Wine Red','Navy Blue','Ocean Blue','Nardo Gray','Midnight Green','Chocolate Brown'],[353,356,358,355,357,354,359])
];
function run(){
 var ps=document.querySelectorAll('#axs a.p');
 if(!ps.length)return false;
 /* 갤럭시 카드: 아이폰 Duo 다음 자리 (2026-12-26 대표 요청) */
 if(window.RBGX&&!document.querySelector('#axs a.p[data-gx]')){var du=[].filter.call(ps,function(a){return /idx=389\b/.test(a.getAttribute('href')||'')})[0];
  if(du){var ga=document.createElement('a');ga.className='p';ga.href='/shop/?idx=390';ga.setAttribute('data-gx','1');
   ga.innerHTML='<div class="im"><img src="'+RBGX.img(RBGX.M[0],RBGX.C[1],'front')+'" alt="갤럭시 S26 Ultra 케이스" loading="lazy"></div><p class="en">Galaxy S26 Ultra</p><p class="ko">갤럭시 S26 Ultra 케이스</p><p class="pr">₩117,000</p>';
   du.parentNode.insertBefore(ga,du.nextSibling);ps=document.querySelectorAll('#axs a.p')}}
 ps.forEach(function(a){
  if(a.querySelector('.rbSw'))return;
  if(/idx=360\b/.test(a.getAttribute('href')||'')&&/magsafe/i.test((a.querySelector('.en')||{}).textContent||'')){a.setAttribute('href','/shop/?idx=148');var mi=a.querySelector('.im img');if(mi){mi.removeAttribute('data-rbpc');mi.src='https://cdn.imweb.me/upload/S20261007f588fffea0abb/7fb53112e4646.png'}}
  var m=/idx=(\d+)/.exec(a.getAttribute('href')||'');var id=m?+m[1]:0;
  var g=null;G.forEach(function(x){x.forEach(function(c){if(c[1]===id)g=x})});
  var sw=document.createElement('div');sw.className='rbSw';
  if(g&&g.length>1)g.forEach(function(c){var s=document.createElement('span');s.title=c[0];s.style.background=H[c[0]]||'#999';if(c[1]===id)s.className='on';
   s.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();location.href='/shop/?idx='+c[1]});sw.appendChild(s)});
  var en=a.querySelector('.en');if(en)a.insertBefore(sw,en);
 });
 return true;
}
function runAll(){
 var its=document.querySelectorAll('.pellis.plp a.pp-it');
 if(!its.length)return false;
 /* 갤럭시 카드: 아이폰 Duo 다음 자리 (2026-12-26) */
 if(window.RBGX&&!document.querySelector('.pellis.plp a.pp-it[data-gx]')){var du=[].filter.call(its,function(a){return /idx=389\b/.test(a.getAttribute('href')||'')})[0];
  if(du){var ga=document.createElement('a');ga.className='pp-it';ga.href='/shop/?idx=390';ga.setAttribute('data-sw','');ga.setAttribute('data-gx','1');ga.setAttribute('data-cat','case');ga.hidden=du.hidden;
   ga.innerHTML='<span class="pp-im"><img src="'+RBGX.img(RBGX.M[0],RBGX.C[1],'front')+'" alt="갤럭시 S26 Ultra 케이스" loading="lazy"></span><span class="pp-mt"><span class="pp-l">GALAXY S26 ULTRA</span><span class="pp-n">갤럭시 S26 Ultra 케이스</span><span class="pp-p">₩117,000</span></span>';
   du.parentNode.insertBefore(ga,du.nextSibling);its=document.querySelectorAll('.pellis.plp a.pp-it');
   var cn=document.querySelector('.pellis.plp .pp-cnt');if(cn)cn.textContent=[].filter.call(its,function(a){return !a.hidden}).length+'개 제품'}}
 its.forEach(function(a){
  if(a.querySelector('.pp-sw'))return;
  var m=/idx=(\d+)/.exec(a.getAttribute('href')||'');var id=m?+m[1]:0;
  var g=null;G.forEach(function(x){x.forEach(function(c){if(c[1]===id)g=x})});
  var mt=a.querySelector('.pp-mt');if(!mt)return;
  var sw=document.createElement('div');sw.className='pp-sw';
  if(g&&g.length>1)g.forEach(function(c){var s=document.createElement('span');s.title=c[0];s.style.setProperty('--c',H[c[0]]||'#999');if(c[1]===id)s.className='on';
   s.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();location.href='/shop/?idx='+c[1]});sw.appendChild(s)});
  mt.insertBefore(sw,mt.firstChild);
 });
 return true;
}
if(!runAll()){var t2=0,iv2=setInterval(function(){if(runAll()||++t2>60)clearInterval(iv2)},100)}
if(!run()){var t=0,iv=setInterval(function(){if(run()||++t>60)clearInterval(iv)},100)}
})();

}catch(e){try{console.error("[rb-footer 22]",e)}catch(_){}}

/* [23] (function(){ if(window.__rbRv)return;window.__rbRv=1; var */
try{

(function(){
 if(window.__rbRv)return;window.__rbRv=1;
 var IMG=[1,2,3].map(function(i){return "https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@f807e7c/reviews/review-"+i+".webp"});
 var HEAD="5만 명 이상이 인증한 알칸타라";
 var TITLE="5만 명 이상이 인증한 알칸타라";
 var R=[
  ["이*민",5,"솔직히 구매하길 잘한거 같습니다 저가 이때까지 많은 케이스 사용해봤는데 이런 느낌은 처음입니다 비주얼도 좋은데 촉감도 다른 케이스랑 비교가 안 되게 좋은거 같습니다"],
  ["강*준",4.9,"케이스 착용하고 가봤는데 다들 어디서 구매했냐고 물어봅니다. 뭔가 이 케이스 끼고 가면 자신감이 올라가는 느낌"],
  ["장*호",5,"진짜 사실데로 말하면 이거 저만 알고싶습니다 촉감이 너무 좋고 색상도 깔끔하게 너무 멋있는 거 같아요"]
 ];
 var T=[["임*혁",5,"배송 빠르네요"],["이*민",4.9,"남편 선물해줬는데 좋아하네요ㅎㅎ"],["구*용",4.7,"친구들이 어디서 샀는지 물어보네요"],["김*준",5,"디자인 좋아요"],["구*혁",4.6,"배송 빨라요"],["고*민",4.9,"처음 느껴보는 재질이네요"],["김*범",5,"배송 빨라요"],["한*준",4.8,"깔끔하고 디자인 좋아요"],["유*민",4.7,"굿굿"],["최*훈",4.8,"배송하고 깔끔합니다 👍"],["이*현",5,"고등학교 입학 선물로 줍니다~"]];
 var ALL=R.concat(T);
 var avg=ALL.reduce(function(a,r){return a+r[1]},0)/ALL.length;
 var AVG=(Math.round(avg*10)/10).toFixed(1);
 function stars(v){return '<span class="st">★★★★★<i style="width:'+(v/5*100)+'%">★★★★★</i></span>'}
 function isCase(){
  var n=document.querySelector('.view_tit,.prod_title,h1');var t=(n&&n.textContent||document.title||'');
  return /^\s*(iPhone|Galaxy)/i.test(t)&&/Case/i.test(t);
 }
 function page(){
  var p=document.getElementById('rbRvPg');if(p)return p;
  p=document.createElement('div');p.id='rbRvPg';p.setAttribute('role','dialog');p.setAttribute('aria-label',TITLE);
  var h='<div class="hd"><span>REVIEWS</span><button class="x" aria-label="닫기">닫기</button></div><div class="in"><p class="ey">CUSTOMER REVIEWS</p><h2>'+TITLE+'</h2><div class="sm"><b>'+AVG+'</b>'+stars(avg)+'<span>리뷰 '+ALL.length+'건</span></div><div class="bar"><span>포토 리뷰</span><button class="more" type="button">리뷰 더 보기</button></div><div class="gr">';
  R.forEach(function(r,i){h+='<div class="cd"><div class="ph" style="background-image:url(\''+IMG[i]+'\')"></div><div class="bd"><span class="bg">실제 구매자</span><div class="mt"><span class="nm">'+r[0]+'님</span><span>'+stars(r[1])+'<span class="sc">'+r[1].toFixed(1)+'</span></span></div><p class="tx">'+r[2]+'</p></div></div>'});
  h+='</div><button class="more2" type="button">리뷰 더 보기 <span>'+T.length+'</span></button><div class="tl"><div class="bar"><span>리뷰 '+T.length+'건</span></div><ul>';
  T.forEach(function(r){h+='<li><div class="mt"><span class="bg">실제 구매자</span><span class="nm">'+r[0]+'님</span><span>'+stars(r[1])+'<span class="sc">'+r[1].toFixed(1)+'</span></span></div><p class="tx">'+r[2]+'</p></li>'});
  h+='</ul></div></div>';p.innerHTML=h;document.body.appendChild(p);
  var mo=p.querySelector('.more'),tl=p.querySelector('.tl');
  var m2=p.querySelector('.more2');mo.onclick=m2.onclick=function(){tl.classList.add('on');mo.style.visibility='hidden';m2.style.display='none';p.scrollTo({top:tl.offsetTop-70,behavior:'smooth'})};
  p.querySelector('.x').onclick=function(){location.hash=='#reviews'?history.back():close()};
  return p;
 }
 function open(){page();requestAnimationFrame(function(){document.getElementById('rbRvPg').classList.add('on');document.documentElement.classList.add('rbRvLock')})}
 function close(){var p=document.getElementById('rbRvPg');if(p){p.classList.remove('on');p.scrollTop=0;p.querySelector('.tl').classList.remove('on');p.querySelector('.more').style.visibility='';var m2=p.querySelector('.more2');if(m2)m2.style.display=''}document.documentElement.classList.remove('rbRvLock')}
 window.addEventListener('hashchange',function(){location.hash=='#reviews'?open():close()});
 function line(){
  if(!document.body.classList.contains('shop_view')&&!/[?&]idx=/.test(location.search))return;
  if(!isCase())return;
  document.querySelectorAll('.pay_detail .pay_number').forEach(function(pn){
   if(pn.nextElementSibling&&pn.nextElementSibling.classList.contains('rbRv'))return;
   var a=document.createElement('a');a.className='rbRv';a.href='#reviews';
   a.innerHTML='<span class="s">★</span><b>'+AVG+'</b><u>'+HEAD+'</u>';
   pn.parentNode.insertBefore(a,pn.nextSibling);
  });
  if(location.hash=='#reviews')open();
 }
 var n=0,t=setInterval(function(){line();if(++n>20)clearInterval(t)},500);
 if(document.readyState!='loading')line();else document.addEventListener('DOMContentLoaded',line);
})();

}catch(e){try{console.error("[rb-footer 23]",e)}catch(_){}}

/* [24] id="rbNpayCoJs" (function(){ var SVG='<svg xmlns="http://www.w3.org/2000/s */
try{

(function(){
  var SVG='<svg xmlns="http://www.w3.org/2000/svg" width="105" height="18" viewBox="0 0 105 18" fill="none" aria-hidden="true"><path d="M64.4626 8.89552H66.4665V10.306H61.2032V15.9391H59.4315V10.306H54.2714V8.89552H62.82C63.0808 7.46004 63.2018 6.00265 63.1812 4.54382H55.7765V3.11621H64.9443C64.9585 5.05325 64.7974 6.98757 64.4626 8.89552Z"/><path d="M73.2864 12.404H67.7995V4.01022H73.2864V12.404ZM71.618 5.35185H69.4679V11.0108H71.618V5.35185ZM77.2081 15.9129V9.13596H76.1159V15.3109H74.4475V2.6256H76.1159V7.70829H77.2081V2.38477H78.9282V15.9387L77.2081 15.9129Z"/><path d="M80.4848 7.02029V5.60984H88.311V7.02029H80.4848ZM84.4237 7.49329C86.3759 7.49329 87.6917 8.71454 87.6917 10.4174C87.6829 10.8281 87.5895 11.2326 87.4175 11.6057C87.2455 11.9788 86.9985 12.3126 86.6919 12.5861C86.3854 12.8596 86.0258 13.067 85.6355 13.1955C85.2453 13.324 84.8328 13.3707 84.4237 13.3329C82.48 13.3329 81.1556 12.1288 81.1556 10.4174C81.1646 10.0063 81.2579 9.60144 81.4298 9.22792C81.6017 8.85441 81.8485 8.52019 82.155 8.24602C82.4614 7.97184 82.8209 7.76355 83.2112 7.63407C83.6014 7.50459 84.0141 7.45667 84.4237 7.49329ZM82.3854 3.27061H86.5909V4.66384H82.4026L82.3854 3.27061ZM84.4237 11.8708C84.6252 11.8925 84.8291 11.8699 85.021 11.8046C85.2129 11.7394 85.3883 11.633 85.5349 11.493C85.6815 11.353 85.7957 11.1826 85.8697 10.9938C85.9436 10.8051 85.9755 10.6025 85.9631 10.4002C85.9341 10.0129 85.7598 9.65083 85.4751 9.38666C85.1904 9.12248 84.8163 8.9757 84.428 8.9757C84.0396 8.9757 83.6656 9.12248 83.3809 9.38666C83.0962 9.65083 82.9219 10.0129 82.8928 10.4002C82.8852 10.6013 82.9199 10.8018 82.9946 10.9887C83.0694 11.1756 83.1827 11.3446 83.327 11.4849C83.4714 11.6252 83.6436 11.7335 83.8325 11.803C84.0214 11.8724 84.2228 11.9014 84.4237 11.888V11.8708ZM91.149 7.85448H93.0325V9.33374H91.149V15.9215H89.3516V2.38477H91.149V7.85448Z"/><path d="M94.6923 13.4877L93.6001 12.146C94.9857 11.5397 96.1933 10.5894 97.1085 9.38529C98.0236 8.18116 98.6159 6.76318 98.829 5.26586H94.4257V3.7866H100.747C100.757 5.81031 100.193 7.79546 99.1218 9.51227C98.0503 11.2291 96.5146 12.6074 94.6923 13.4877ZM103.138 15.9387V2.38477H104.918V15.9387H103.138Z"/><path d="M46.781 4.8277L44.4503 10.0996L41.8703 4.8277H39.8492L43.5903 12.1465L42.0595 15.5866H44.0117L48.7504 4.8277H46.781ZM38.7226 12.9807H36.8048V12.2325C36.111 12.8403 35.2158 13.1683 34.2935 13.1527C33.169 13.1527 32.0906 12.706 31.2955 11.9108C30.5003 11.1157 30.0536 10.0373 30.0536 8.91279C30.0536 7.7883 30.5003 6.70988 31.2955 5.91474C32.0906 5.11961 33.169 4.6729 34.2935 4.6729C35.2158 4.65726 36.111 4.98527 36.8048 5.59313V4.8363H38.7226V12.9807ZM37.0026 8.90418C36.9641 8.41912 36.7851 7.9558 36.4874 7.5709C36.1897 7.186 35.7863 6.8962 35.3265 6.73702C34.8667 6.57784 34.3704 6.55615 33.8985 6.67461C33.4266 6.79306 32.9994 7.04652 32.6692 7.40398C32.3391 7.76143 32.1203 8.20738 32.0397 8.68723C31.9591 9.16709 32.0201 9.66004 32.2152 10.1058C32.4104 10.5515 32.7313 10.9307 33.1386 11.1969C33.5459 11.4631 34.0219 11.6048 34.5085 11.6047C34.8526 11.597 35.1917 11.5206 35.5058 11.3799C35.8199 11.2392 36.1027 11.0371 36.3375 10.7854C36.5723 10.5338 36.7544 10.2377 36.8731 9.91464C36.9917 9.59156 37.0445 9.24798 37.0284 8.90418H37.0026ZM20.6622 15.5607H22.6575V12.2927C23.341 12.859 24.2037 13.1638 25.0913 13.1527C26.2158 13.1527 27.2942 12.706 28.0894 11.9108C28.8845 11.1157 29.3312 10.0373 29.3312 8.91279C29.3312 7.7883 28.8845 6.70988 28.0894 5.91474C27.2942 5.11961 26.2158 4.6729 25.0913 4.6729C24.169 4.65726 23.2739 4.98527 22.5801 5.59313V4.8363H20.6622V15.5607ZM24.8849 6.21232C25.4282 6.16906 25.9718 6.29066 26.4449 6.56123C26.918 6.83179 27.2984 7.23872 27.5366 7.7289C27.7747 8.21908 27.8595 8.76972 27.7799 9.30884C27.7002 9.84796 27.4598 10.3505 27.0901 10.7509C26.7203 11.1512 26.2384 11.4307 25.7073 11.5529C25.1762 11.6751 24.6206 11.6343 24.1131 11.4357C23.6055 11.2372 23.1697 10.8903 22.8624 10.4402C22.5552 9.99008 22.3908 9.45776 22.3908 8.91279C22.3747 8.5711 22.4267 8.22958 22.5437 7.90816C22.6608 7.58674 22.8406 7.29182 23.0727 7.04053C23.3047 6.78923 23.5845 6.58662 23.8956 6.44443C24.2067 6.30225 24.543 6.22334 24.8849 6.21232Z"/><path d="M17.1187 9.1533C17.1204 10.8006 16.6333 12.4113 15.7192 13.7817C14.8051 15.152 13.505 16.2204 11.9835 16.8515C10.4619 17.4827 8.78735 17.6483 7.17166 17.3274C5.55597 17.0064 4.07181 16.2134 2.90702 15.0486C1.74223 13.8838 0.949182 12.3996 0.628235 10.7839C0.307288 9.16825 0.472879 7.49365 1.10404 5.97211C1.73521 4.45056 2.80357 3.15045 4.17393 2.23634C5.54428 1.32223 7.15502 0.835218 8.80228 0.836919C11.0072 0.839195 13.1212 1.71612 14.6803 3.27525C16.2395 4.83439 17.1164 6.94835 17.1187 9.1533ZM10.1955 5.24022V9.42851L7.28864 5.24022H4.88919V13.0922H7.40904V8.87809L10.3159 13.0664H12.7068V5.24022H10.1955Z"/></svg>';
  var body=document.body;if(!body)return;
  var cls=' '+body.className+' ';

  /* 1) 결제 페이지: '결제하기' 버튼 바로 위에 N pay 버튼 */
  if(cls.indexOf(' shop_payment ')>-1){
    function items(){
      var t=(document.querySelector('main')||body).innerText||'';
      var a=t.indexOf('주문 상품 정보'),b=t.indexOf('배송비',a);
      if(a<0||b<0)return null;
      var lines=t.slice(a+8,b).split('\n').map(function(s){return s.trim()}).filter(function(s){return / - /.test(s)});
      return lines;
    }
    /* PC = 오른쪽 주문 요약의 버튼(form 안), 모바일 = 하단 고정 바의 버튼. 화면에 보이는 쪽을 고른다 */
    function payBtn(){
      var bs=document.querySelectorAll('button');
      for(var i=bs.length-1;i>=0;i--){var b=bs[i];if((b.innerText||'').trim()==='결제하기'&&b.getClientRects().length)return b;}
      return null;
    }
    function place(){
      var pb=payBtn();if(!pb)return;
      var box=document.getElementById('rbNpayCo');
      var f=pb.closest('form');var anchor=(f&&f.querySelectorAll('button').length===1)?f:pb;
      if(box&&box.nextElementSibling===anchor)return;
      if(!box){
        box=document.createElement('div');box.id='rbNpayCo';
        box.innerHTML='<button type="button" aria-label="N Pay 구매하기">'+SVG+'</button>';
        box.querySelector('button').addEventListener('click',function(e){
          e.preventDefault();e.stopPropagation();
          try{sessionStorage.setItem('rbNpayItems',JSON.stringify(items()||[]));}catch(_){}
          location.href='/shop_cart?rbgo=npay';
        });
      }
      box.style.borderRadius=getComputedStyle(pb).borderRadius;
      anchor.parentNode.insertBefore(box,anchor);
      /* 모바일 하단 바 높이가 늘어나므로 상담 버튼 위치(liftP) 다시 계산 */
      setTimeout(function(){window.dispatchEvent(new Event('resize'))},50);
    }
    new MutationObserver(place).observe(body,{childList:true,subtree:true});
    window.addEventListener('resize',place);
    place();
    return;
  }

  /* 2) 쇼핑백 페이지 ?rbgo=npay: 결제 페이지와 같은 상품이면 N pay 바로 진행, 다르면 쇼핑백에 머무름 */
  if(cls.indexOf(' shop_cart ')>-1&&/[?&]rbgo=npay/.test(location.search)){
    var ov=document.createElement('div');ov.id='rbGo';ov.textContent='네이버페이로 이동합니다';body.appendChild(ov);
    var done=function(){var o=document.getElementById('rbGo');o&&o.remove();};
    var want=[];try{want=JSON.parse(sessionStorage.getItem('rbNpayItems')||'[]');}catch(_){}
    var t0=Date.now();
    (function wait(){
      var nb=document.querySelector('button[aria-label="N Pay 구매하기"]');
      var ob=document.querySelector('button[part=order-button]');
      if(nb&&ob){
        var n=parseInt(((ob.innerText||'').match(/\d+/)||[0])[0],10);
        var txt=(document.querySelector('main')||body).innerText||'';
        var same=want.length>0&&n===want.length&&want.every(function(s){return txt.indexOf(s)>-1});
        history.replaceState(null,'',location.pathname);
        if(same){nb.click();setTimeout(done,6000);}
        else{done();nb.scrollIntoView({block:'center'});}
        return;
      }
      if(Date.now()-t0>8000){done();return;}
      setTimeout(wait,150);
    })();
  }
})();

}catch(e){try{console.error("[rb-footer 24]",e)}catch(_){}}

/* [25] /* RB 대한민국 최초 배지 (rbKr1 v2) - 상품명으로 케이스/가방/지갑 구분. 되돌리기 = 이 블 */
try{

/* RB 대한민국 최초 배지 (rbKr1 v2) - 상품명으로 케이스/가방/지갑 구분. 되돌리기 = 이 블록 삭제 */
(function(){
var F='<svg viewBox="-36 -24 72 48" xmlns="http://www.w3.org/2000/svg"><rect x="-36" y="-24" width="72" height="48" fill="#fff"/><g transform="rotate(-56.3099)"><g stroke="#000" stroke-width="2"><path d="M-6-25H6M-6-22H6M-6-19H6M-6 19H6M-6 22H6M-6 25H6"/></g><path stroke="#fff" stroke-width="1" d="M0 17v10"/><circle fill="#cd2e3a" r="12"/><path fill="#0047a0" d="M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 1 0-12Z"/></g><g transform="rotate(-123.6901)"><g stroke="#000" stroke-width="2"><path d="M-6-25H6M-6-22H6M-6-19H6M-6 19H6M-6 22H6M-6 25H6"/></g><path stroke="#fff" stroke-width="1" d="M0-23.5v3M0 17v3.5M0 23.5v3"/></g></svg>';
var RULES=[
 [/Pouch|Washbag/i,'대한민국: 최초 알칸타라 파우치'],
 [/Backpack|Laptop Bag|Duffle Bag/i,'대한민국: 최초 알칸타라 가방'],
 [/Wallet/i,'대한민국: 최초 알칸타라 지갑'],
 [/^(iPhone|Galaxy|MacBook|iPad|AirPods)\b.*Case/i,'대한민국: 최초 알칸타라 케이스']
];
function label(n){for(var i=0;i<RULES.length;i++)if(RULES[i][0].test(n))return RULES[i][1];return '';}
function run(){
 if(!document.body||!/shop_view/.test(document.body.className)&&!document.querySelector('.goods_summary'))return;
 var ts=document.querySelectorAll('h1.view_tit');
 for(var i=0;i<ts.length;i++){
  var t=ts[i],tx=label((t.textContent||'').trim());
  if(!tx||t.getClientRects().length===0)continue;
  var a=t,p=t.previousElementSibling;
  if(p&&/plx-eye/.test(p.className)) a=p;
  var q=a.previousElementSibling;
  if(q&&q.classList&&q.classList.contains('rbKr1'))continue;
  var d=document.createElement('div');d.className='rbKr1';d.setAttribute('role','note');
  d.innerHTML='<span class="fl" aria-hidden="true">'+F+'</span><span>'+tx+'</span>';
  a.parentNode.insertBefore(d,a);
 }
}
run();var n=0,iv=setInterval(function(){run();if(++n>20)clearInterval(iv);},300);
document.addEventListener('DOMContentLoaded',run);
})();

}catch(e){try{console.error("[rb-footer 25]",e)}catch(_){}}

/* [26] (function(){ var D=260,E='cubic-bezier(.22,.61,.36,1)',H=doc */
try{

(function(){
var D=260,E='cubic-bezier(.22,.61,.36,1)',H=document.documentElement,tm,hd=0,bz=0;
function body(g){return g.querySelector(':scope>ul,:scope>.cn,:scope>.fqb');}
function hold(){H.style.overflowAnchor='none';H.style.scrollSnapType='none';hd=1;}
function rel(){var f=document.getElementById('pxFoot');if(!hd||!f)return;if(performance.now()<bz)return;if(f.getBoundingClientRect().top>=innerHeight){hd=0;H.style.overflowAnchor='';H.style.scrollSnapType='';}}
addEventListener('scroll',function(){if(!hd)return;clearTimeout(tm);tm=setTimeout(rel,140);},{passive:true});
function run(el,open,done){
  if(!el||!el.animate){done&&done();return;}
  if(el._rbA)el._rbA.cancel();
  var cs=getComputedStyle(el),h=el.scrollHeight,mb=cs.marginBottom;
  var a=[{height:'0px',marginBottom:'0px',opacity:0},{height:h+'px',marginBottom:mb,opacity:1}];
  if(!open)a.reverse();
  el.style.overflow='hidden';
  var an=el.animate(a,{duration:D,easing:E});el._rbA=an;
  an.onfinish=function(){el.style.overflow='';el._rbA=null;done&&done();};
}
function bind(f){
  [].forEach.call(f.querySelectorAll('.grp h4 button'),function(b){
    b.onclick=function(){
      if(window.innerWidth>=900)return;
      var g=b.closest('.grp'),o=!g.classList.contains('op')||g.classList.contains('rbCl');
      hold();
      var t0=b.getBoundingClientRect().top,st=performance.now();bz=st+D+400;
      (function k(){var r=b.getBoundingClientRect(),gb=o?g.getBoundingClientRect().bottom-r.top:0,dt=Math.max(Math.min(t0,innerHeight-12-gb),Math.min(t0,61)),d=r.top-dt;if(Math.abs(d)>.5)window.scrollBy(0,d);if(performance.now()-st<D+80)requestAnimationFrame(k);})();
      [].forEach.call(f.querySelectorAll('.grp.op'),function(x){
        if(x===g)return;
        x.classList.add('rbCl');
        run(body(x),false,function(){if(x.classList.contains('rbCl')){x.classList.remove('op','rbCl');}});
      });
      if(o){g.classList.remove('rbCl');g.classList.add('op');run(body(g),true);}
      else{g.classList.add('rbCl');run(body(g),false,function(){if(g.classList.contains('rbCl'))g.classList.remove('op','rbCl');});}
    };
  });
}
var n=0,iv=setInterval(function(){var f=document.getElementById('pxFoot');if(f&&f.querySelector('.grp h4 button')){clearInterval(iv);bind(f);}else if(++n>100)clearInterval(iv);},100);
})();

}catch(e){try{console.error("[rb-footer 26]",e)}catch(_){}}

/* [27] (function(){ var B=document.body; if(!B) return; /* === */
try{

(function(){
  var B=document.body; if(!B) return;

  /* ===== 쇼핑백 ?rbgo=set : 방금 담은 세트만 남기고 바로 결제 페이지로 ===== */
  if(B.classList.contains('shop_cart') && /[?&]rbgo=(set|npset)/.test(location.search)){
    var ov=document.createElement('div');ov.id='rbGo2';var NPM=/rbgo=npset/.test(location.search);ov.textContent=NPM?'네이버페이로 이동합니다':'결제 페이지로 이동합니다';B.appendChild(ov);
    var S={};try{S=JSON.parse(sessionStorage.getItem('rbSetItems')||'{}')}catch(_){}
    var t0=Date.now();
    (function wait(){
      var cbs=[].filter.call(document.querySelectorAll('input[type=checkbox][aria-label$=" 선택"]'),function(c){return c.getAttribute('aria-label')!=='전체 선택'});
      var ob=NPM?document.querySelector('[aria-label="N Pay 구매하기"]'):document.querySelector('button.cart-order-button--primary');
      if(cbs.length&&ob&&S.c){
        cbs.forEach(function(c){
          var n=c.getAttribute('aria-label').replace(/ 선택$/,'');
          var keep=n===S.c||(S.k||[]).some(function(k){return n.indexOf(k)>-1&&/ - /.test(n)&&n.slice(-S.col.length)===S.col});
          if(c.checked!==keep) c.click();
        });
        setTimeout(function(){history.replaceState(null,'','/shop_cart');if(!ob.disabled) ob.click(); setTimeout(function(){var o=document.getElementById('rbGo2');o&&o.remove()},6000)},700);
        return;
      }
      if(Date.now()-t0>9000){var o=document.getElementById('rbGo2');o&&o.remove();return;}
      setTimeout(wait,150);
    })();
    return;
  }

  /* ===== 상품 상세 ===== */
  if(!B.classList.contains('shop_view')) return;
  /* 2026-12-16: 준비돼 있으면 기다리지 않고 바로 실행 */
  if(window.SITE_SHOP_DETAIL&&B.classList.contains('rb-bag')) init(); else { var n=0,t=setInterval(function(){ if(window.SITE_SHOP_DETAIL&&B.classList.contains('rb-bag')){clearInterval(t);init()} else if(++n>40) clearInterval(t) },150); }
  function init(){
    if(B.classList.contains('rb-soldout')) return;
    B.classList.add('rb-bnp');
    var LBL='구매하기';
    function relabel(){ document.querySelectorAll('.buy_btns.pc ._btn_buy, .pay-box .btn.defualt.buy, .pay-box .btn.opt.cart').forEach(function(a){ if(a.textContent.trim()!==LBL) a.textContent=LBL; }); }
    function mk(){ var a=document.createElement('a'); a.className='rbNp'; a.href='javascript:;'; a.setAttribute('aria-label','네이버페이 구매'); a.innerHTML='<i>N</i>pay'; return a; }
    function place(){
      var mb=document.querySelector('.pay-box .btn.defualt.buy'); if(mb&&!mb.parentElement.querySelector(':scope>.rbNp')) mb.parentElement.insertBefore(mk(),mb);
      var pb=document.querySelector('.buy_btns.pc ._btn_buy'); if(pb&&!pb.parentElement.querySelector(':scope>.rbNp')) pb.after(mk());
    }
    /* 세트(맥세이프·에어팟)를 골랐는지 */
    function sel(){ return (window.__rbBundleSel&&window.__rbBundleSel())||[]; }
    /* 세트 선택 표시(대표 결정: 세트도 N pay 가능, 세트 할인 없이 정가) */
    function setMode(){ B.classList.toggle('rb-set', sel().length>0); if(sel().length) warm(); }
    /* 2026-12-17 속도: 세트를 고르면 쇼핑백 정보를 미리 받아 둠(결제 버튼 누를 때 왕복 1회 절약) */
    function warm(){ var w=window.__rbCartPre; if(w&&Date.now()-w.t<20000)return; try{ var p=fetch('/shop/cart/get_cart_content.cm?cart_type=normal&current_full_url='+encodeURIComponent(location.origin+'/shop_cart'),{credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest'}}).then(function(r){return r.json()}).then(function(j){if(!j||j.msg!=='SUCCESS'||!j.data)throw 0;return j.data.cart||{items:[]}}); p.catch(function(){}); window.__rbCartPre={t:Date.now(),p:p}; }catch(_){} }
    relabel(); place(); setMode();
    [300,700,1500,3000].forEach(function(ms){setTimeout(function(){relabel();place();setMode()},ms)});
    document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('.rbB')) setTimeout(setMode,0); });

    /* '장바구니 상품과 같이 주문할까요?' 창이 뜨면 보이지 않게 '이 상품만 구매'를 대신 누름 */
    var cm=document.getElementById('shop_detail_confirm_order_with_cart_alarm');
    function direct(){
      B.classList.add('rb-direct');
      var k=0,iv=setInterval(function(){ var c=document.getElementById('shop_detail_confirm_order_with_cart_alarm'), y=document.getElementById('buy_now'); if(c&&y&&getComputedStyle(c).display!=='none'){clearInterval(iv); y.click(); setTimeout(function(){B.classList.remove('rb-direct')},4000);} else if(++k>600){clearInterval(iv); B.classList.remove('rb-direct');} },20); /* 2026-12-17 대기 단축: 100ms 확인+120ms 지연 → 20ms 확인·즉시 클릭 */
    }
    function caseName(){ var o=(document.querySelector('meta[property="og:title"]')||{}).content||''; var h=document.querySelector('.view_tit'); return ((h&&h.firstChild&&h.firstChild.textContent)||o).trim().split(' : ')[0]; }

    /* 세트 구매: 함께 담은 뒤 쇼핑백에서 세트만 골라 바로 결제 */
    var al=document.getElementById('shop_detail_add_cart_alarm');
    if(al) new MutationObserver(function(){
      if(!window.__rbGo) return; /* rbBag가 알림 창을 바로 닫으므로 display는 보지 않음 */
      window.__rbGo=null;
      location.href='/shop_cart?rbgo='+(window.__rbGoMode||'set');
    }).observe(al,{attributes:true,attributeFilter:['style','class']});
    /* 2026-12-17 세트 바로 결제 (rbFastSet): 쇼핑백 페이지를 거치지 않고 상품 페이지에서 바로 주문서를 만듦.
       쇼핑백에 같은 상품이 이미 있으면(수량 누적) 이번 세트 수량 1개로 맞춰서 세트 상품만 결제창에 올림.
       어느 단계든 실패하면 예전 방식(buySetSlow)으로 진행. 되돌리기 = 이 함수를 지우고 buySetSlow 이름을 buySet으로 */
    function buySet(md){
      var C=window.SITE_SHOP_CART, me=+(new URLSearchParams(location.search).get('idx')||0), ids=[me].concat(sel());
      if(!me||!C||typeof C.OMS_addOrderWithCart!=='function'||typeof C.setSelectedCartItems!=='function'||window.USE_OMS!==true||!window.jQuery) return buySetSlow(md);
      B.classList.add('rb-going','rb-adding');
      var XH={'X-Requested-With':'XMLHttpRequest'};
      function cart(){return fetch('/shop/cart/get_cart_content.cm?cart_type=normal&current_full_url='+encodeURIComponent(location.origin+'/shop_cart'),{credentials:'same-origin',headers:XH}).then(function(r){return r.json()}).then(function(j){if(!j||j.msg!=='SUCCESS'||!j.data)throw 0;return j.data.cart||{items:[]}})}
      function lines(c){var m={};(c.items||[]).forEach(function(it){var p=it.product&&+it.product.prod_idx;if(ids.indexOf(p)>-1)(m[p]=m[p]||[]).push(it)});return m}
      function add(p){var q='prodIdx='+p+'&orderCount=1&deliv_type=parcel&deliv_pay_type=price&deliv_country=KR';
        function post(t){return fetch('/shop/add_cart.cm',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest'},body:q+(t?'&shipping_template_code=T20261007a6d4aaff654f6':'')}).then(function(r){return r.json()})}
        return post(true).then(function(j){return j&&j.msg==='SUCCESS'?j:post(false)}).then(function(j){if(!j||j.msg!=='SUCCESS')throw 0;return j})}
      function rm(codes){return codes.length?new Promise(function(ok,no){jQuery.ajax({type:'POST',url:'/shop/remove_cart_item.cm',data:{item_codeList:codes,is_regularly:false},dataType:'json',cache:false,success:function(r){r&&r.msg==='SUCCESS'?ok():no()},error:no})}):Promise.resolve()}
      /* 2026-12-17 속도: 미리 받아 둔 쇼핑백 정보(60초 이내)를 쓰고, 쇼핑백이 이미 있으면 상품을 한꺼번에 담음 */
      var pre=window.__rbCartPre, first=(pre&&Date.now()-pre.t<60000)?pre.p:cart(); window.__rbCartPre=null;
      first.catch(function(){return cart()}).then(function(c){
        var L=lines(c),del=[],need=[];
        ids.forEach(function(p){var a=L[p]||[];var ok=a.length===1&&a[0].count===1&&!(a[0].options&&a[0].options.length);
          if(!ok){a.forEach(function(it){del.push(it.item_code)});need.push(p)}});
        return rm(del).then(function(){ if(!need.length)return; if(c.cart_code)return Promise.all(need.map(add)); return add(need[0]).then(function(){return Promise.all(need.slice(1).map(add))}) });
      }).then(cart).then(function(c){
        var L=lines(c),codes=[];
        ids.forEach(function(p){var a=L[p]||[];if(a.length!==1||a[0].count!==1)throw 0;codes.push(a[0].item_code)});
        var type=md==='npset'?'npay':(window.IS_GUEST?'guest_login':'normal');
        C.setSelectedCartItems(codes);
        C.OMS_addOrderWithCart(type,'',location.href,{cart_code:c.cart_code});
        setTimeout(function(){B.classList.remove('rb-going','rb-adding')},8000);
      }).catch(function(){B.classList.remove('rb-going','rb-adding');buySetSlow(md)});
    }
    function buySetSlow(md){ window.__rbGoMode=md||'set';
      var nm=caseName(), parts=nm.split(' - '), s=sel();
      var k=[]; s.forEach(function(p){ k.push(p>=147&&p<=155?'Wallet':'AirPods'); });
      try{sessionStorage.setItem('rbSetItems',JSON.stringify({c:nm,k:k,col:parts[parts.length-1]}))}catch(_){}
      B.classList.add('rb-going','rb-adding'); window.__rbGo='set';
      setTimeout(function(){ if(window.__rbGo){ window.__rbGo=null; B.classList.remove('rb-going'); } },8000);
      SITE_SHOP_DETAIL.addCart();
    }

    window.addEventListener('click',function(e){
      var np=e.target.closest&&e.target.closest('.rbNp');
      if(np){ e.preventDefault(); e.stopImmediatePropagation();
        var nb=document.querySelector('a.npay_btn_pay'); /* 아임웹 기본 네이버페이 구매 버튼(숨김 상태) → 네이버페이 주문서 */
        if(sel().length){ buySet('npset'); return; }
        if(nb){ direct(); nb.click(); }
        return; }
      var a=e.target.closest&&e.target.closest('.buy_btns.pc ._btn_buy, .pay-box .btn.defualt.buy');
      if(!a) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if(sel().length) buySet();
      else { direct(); SITE_SHOP_DETAIL.confirmOrderWithCartItems('normal', location.href); }
    },true);
  }
})();

}catch(e){try{console.error("[rb-footer 27]",e)}catch(_){}}

/* [28] (function(){var H="<section class=\"cover\"> <div class=\"in */
try{

(function(){var H="<section class=\"cover\"> <div class=\"in\"> <div> <p class=\"k\">Inspired by the sports car interior</p> <h2>매일 쥐는 물건일수록,<br>감촉이 품격을 결정합니다.</h2> <p>스포츠카의 스티어링 휠을 감싸던 알칸타라®를 하루에도 수십 번 손에 쥐는 iPhone 위로 옮겼습니다.</p> </div> <img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/case-hand.webp\" alt=\"알칸타라 케이스를 손에 쥔 모습\" width=\"750\" height=\"589\" loading=\"lazy\" decoding=\"async\" data-o=\"img/case-hand.webp\"> </div> </section> <section class=\"sec\"> <div class=\"in\"> <div class=\"story\"> <figure class=\"st-ph\"><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/case-front.webp\" alt=\"딥 블랙 알칸타라 케이스\" width=\"750\" height=\"750\" loading=\"lazy\" decoding=\"async\" data-o=\"img/case-front.webp\"></figure> <div class=\"st-tx\"> <p class=\"k\">Our Story</p> <h2>결, 두께, 마감까지<br>다시 만들고 또 다듬었습니다.</h2> <p>스포츠카 실내의 정돈된 분위기가 알칸타라®에서 온다는 것을 알고, 그 감각을 가장 가까이 두는 물건인 휴대폰 케이스에 먼저 옮겼습니다.</p> <p>MagSafe와 무선 충전은 그대로 두고, 가장자리는 화면과 카메라를 한 겹 더 감쌉니다.</p> <blockquote>매일 손에 쥐는 물건일수록,<br>감촉이 품격을 결정합니다.</blockquote> <p class=\"sig\">지금 세대와 다음 세대가 함께 누릴 미적 감각.</p> <b class=\"logo\">ROYAL BLANC</b> </div> </div> </div> </section> <section class=\"sec soft\"> <div class=\"in\"> <p class=\"k\">Details</p> <h2 class=\"bh\">모든 디테일을 꼼꼼히 다듬었습니다.</h2> <div class=\"bento\"> <article class=\"b-a\"><div class=\"tx\"><h3>22g, 손에 맞춘 무게</h3><p>부피를 거의 늘리지 않고, 기종별 전용 설계로 꼭 맞습니다.</p></div><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/tilt.webp\" alt=\"카메라 쪽 사선 컷\" loading=\"lazy\" decoding=\"async\" data-o=\"img/tilt.webp\"></article> <article class=\"b-b\"><div class=\"tx\"><h3>렌즈보다 높게, 화면보다 높게</h3><p>카메라 둘레 +0.7mm, 화면 둘레 +1.3mm 올라온 테두리가 먼저 닿습니다.</p></div><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/edge-mm.webp\" alt=\"카메라 +0.7mm, 화면 +1.3mm 돌출 테두리 단면\" loading=\"lazy\" decoding=\"async\" data-o=\"img/edge-mm.webp\"></article> <article class=\"b-c\"><div class=\"tx\"><h3>정밀한 재단</h3><p>버튼과 개구부를 기종에 맞춰 잘랐습니다.</p></div><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/sides.webp\" alt=\"양 옆면 버튼 개구부\" loading=\"lazy\" decoding=\"async\" data-o=\"img/sides.webp\"></article> <article class=\"b-d\"><div class=\"tx\"><h3>또렷한 버튼</h3><p>누르는 지점이 분명한 버튼 커버입니다.</p></div><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/buttons-top.webp\" alt=\"측면 버튼 클로즈업\" loading=\"lazy\" decoding=\"async\" data-o=\"img/buttons-top.webp\"></article> <article class=\"b-e\"><div class=\"tx\"><h3>MagSafe 자석 링 내장</h3><p>충전기와 카드지갑, 거치대가 케이스 위에 그대로 붙습니다.</p></div><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/inside.webp\" alt=\"케이스 안쪽 MagSafe 자석 링\" loading=\"lazy\" decoding=\"async\" data-o=\"img/inside.webp\"></article> <article class=\"b-f\"><div class=\"tx\"><h3>카메라 컨트롤 그대로</h3><p>케이스를 낀 채로 카메라를 켜고, 찍고, 넘깁니다.</p></div><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/camctrl.webp\" alt=\"두 손으로 가로로 쥐고 촬영하는 모습\" loading=\"lazy\" decoding=\"async\" data-o=\"img/camctrl.webp\"></article> </div> </div> </section> <section class=\"sec\"> <div class=\"in\"> <div class=\"vh\"><div><p class=\"k\">Our Values</p><h2 class=\"bh\">로얄 블랑을 로얄 블랑답게 만드는 것.</h2></div><a class=\"more\" href=\"#story\">브랜드 이야기</a></div> <div class=\"vals\"><figure><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/buttons-close.webp\" alt=\"엄선한 소재\" loading=\"lazy\" decoding=\"async\" style=\"\" data-o=\"img/buttons-close.webp\"><figcaption><b>엄선한 소재</b><span>이탈리아에서 생산된 Alcantara®만 씁니다.</span></figcaption></figure><figure><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/craft.webp\" alt=\"같은 기준의 마감\" loading=\"lazy\" decoding=\"async\" style=\"\" data-o=\"img/craft.webp\"><figcaption><b>같은 기준의 마감</b><span>원단을 자르는 순간부터 버튼 둘레까지 같은 기준으로 다듬습니다.</span></figcaption></figure><figure><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/fabric.webp\" alt=\"시대를 타지 않는 디자인\" loading=\"lazy\" decoding=\"async\" style=\"object-position:72% 50%\" data-o=\"img/fabric.webp\"><figcaption><b>시대를 타지 않는 디자인</b><span>유행보다 오래 곁에 두는 절제된 형태를 고릅니다.</span></figcaption></figure></div> </div> </section> <section class=\"sec alc\"> <div class=\"in\"> <div class=\"hd2\"><p class=\"k\">The Material</p><h2>알칸타라®</h2><p>이탈리아에서 개발·생산되는 극세사 소재입니다. 고급 자동차의 스티어링 휠과 시트, 천장에 쓰여 왔으며, 스웨이드처럼 부드럽지만 동물성 가죽을 쓰지 않습니다.</p></div> <img class=\"band\" src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/fabric.webp\" alt=\"알칸타라 원단 결\" loading=\"lazy\" decoding=\"async\" data-o=\"img/fabric.webp\"> <div class=\"ag\"><div><span>Italy</span><b>이탈리아산</b><p>이탈리아에서 개발·생산되는 Alcantara®를 씁니다.</p></div><div><span>Soft</span><b>스웨이드 같은 촉감</b><p>부드럽고 따뜻한 결이 손에 감깁니다.</p></div><div><span>Durable</span><b>매일을 위한 소재</b><p>스티어링 휠과 시트에 쓰이는 극세사입니다.</p></div><div><span>Vegan</span><b>동물성 소재 미사용</b><p>가죽을 비롯한 동물성 소재를 쓰지 않습니다.</p></div></div> </div> </section> <section class=\"sec soft\"> <div class=\"in\"> <div class=\"hd2\"><p class=\"k\">Why Royal Blanc</p><h2>무엇이 다른가요</h2><p>같은 케이스라도, 손에 닿는 소재가 매일의 감각을 바꿉니다.</p></div> <div class=\"vs\"> <div class=\"vs-h\"><div></div><div class=\"vs-me top\"><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/t-case-front.webp\" alt=\"\" width=\"76\" height=\"76\" loading=\"lazy\" data-o=\"img/t-case-front.webp\"><span class=\"logo\">ROYAL BLANC</span><em>Alcantara® Case</em></div><div class=\"vs-o\"><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/vs-silicone.webp\" alt=\"일반 실리콘 케이스\" width=\"76\" height=\"76\" loading=\"lazy\">실리콘<br><small>케이스</small></div><div class=\"vs-o\"><img src=\"https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/vs-clear.webp\" alt=\"누렇게 변한 투명 케이스\" width=\"76\" height=\"76\" loading=\"lazy\">투명 하드<br><small>케이스</small></div></div> <div><div class=\"vs-r\"><div><b>부드러운 촉감</b><span class=\"d\">손에 닿는 첫 느낌</span></div><div class=\"vs-c vs-me\"><i class=\"mk y\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg></i><span>스웨이드 같은 감촉</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>말랑한 고무 질감</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>딱딱하고 차가움</span></div></div><div class=\"vs-r\"><div><b>그립</b><span class=\"d\">한 손으로 쥘 때</span></div><div class=\"vs-c vs-me\"><i class=\"mk y\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg></i><span>손에 감기는 결</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>먼지가 붙기 쉬움</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>미끄러지기 쉬움</span></div></div><div class=\"vs-r\"><div><b>이탈리아 Alcantara®</b><span class=\"d\">겉면 소재</span></div><div class=\"vs-c vs-me\"><i class=\"mk y\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg></i><span>Made in Italy</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>실리콘</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>PC · TPU</span></div></div><div class=\"vs-r\"><div><b>MagSafe 호환</b><span class=\"d\">충전기 · 카드지갑</span></div><div class=\"vs-c vs-me\"><i class=\"mk y\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg></i><span>자석 링 내장</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>자석 링 없음</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>자석 링 없음</span></div></div><div class=\"vs-r\"><div><b>돌출 테두리</b><span class=\"d\">카메라 · 화면</span></div><div class=\"vs-c vs-me\"><i class=\"mk y\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg></i><span>+0.7mm · +1.3mm</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>돌출 테두리 없음</span></div><div class=\"vs-c\"><i class=\"mk n\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 7l10 10M17 7L7 17\"></path></svg></i><span>돌출 테두리 없음</span></div></div></div> <div class=\"vs-f\"><div></div><div class=\"vs-me bot\"><a href=\"#\" data-rbtop=\"1\" class=\"vs-btn\">구매하기</a></div><div></div><div></div></div> </div> </div> </section>";
function ok(){var n=document.querySelector('.view_tit,.goods_name,h1');var t=(document.title||'')+' '+(n?n.textContent:'');return /(iPhone (1[78] Pro( Max)?|17|1[56]( Plus| Pro( Max)?)?)) - Alcantara Case/i.test(t)||!!(window.RBGX&&RBGX.H)}
function put(){if(!document.body.classList.contains('shop_view')&&!document.querySelector('.goods_summary'))return true;if(!ok())return true;
var bs=document.querySelectorAll('[id=prod_detail_body]'),done=false;
for(var i=0;i<bs.length;i++){var b=bs[i];if(b.querySelector('.rbDet'))continue;var acc=b.querySelectorAll('.plx-acc');var anchor=acc.length?acc[acc.length-1]:null;if(!anchor)continue;
var d=document.createElement('div');d.id=i?'rbDet':'rbDet';d.className='rbDet';d.innerHTML=(window.RBGX&&RBGX.H)||H;anchor.parentNode.insertBefore(d,anchor.nextSibling);done=true}
if(done&&!document.getElementById('rbBodoni')){var l=document.createElement('link');l.id='rbBodoni';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500&display=swap';document.head.appendChild(l)}
return document.querySelector('.rbDet')!=null}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#rbDet [data-rbtop]');if(a){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}});
var n=0,t=setInterval(function(){if(put()||++n>60)clearInterval(t)},500);})();

(function(){var k=0,t=setInterval(function(){var b=document.body;if(!b||!/shop_view/.test(b.className)&&!document.querySelector('.goods_summary')){if(++k>40)clearInterval(t);return}
if(document.querySelector('.btn-soldout')){clearInterval(t);return}
var pb=document.querySelector('.buy_btns.mobile .pay-box');if(pb&&!pb.querySelector('.rbCart')){var a=document.createElement('a');a.className='rbCart';a.href='javascript:;';a.textContent='장바구니';a.addEventListener('click',function(e){e.preventDefault();try{SITE_SHOP_DETAIL.addCart()}catch(_){}});pb.appendChild(a)}
if(++k>40)clearInterval(t)},300)})();

(function(){var k=0,t=setInterval(function(){var xs=document.querySelectorAll('.rbB .rbB-xm');[].forEach.call(xs,function(x){if(x.querySelector('.rbSnow'))return;var w=document.createElement('div');w.className='rbSnow';w.setAttribute('aria-hidden','true');var h='';for(var i=0;i<34;i++){var big=Math.random()<.28,z=big?(9+Math.random()*6):(2+Math.random()*3.5),d=(big?7:4.5)+Math.random()*5,o=(.55+Math.random()*.45).toFixed(2);h+=big?'<i class="f" style="left:'+(Math.random()*100).toFixed(1)+'%;font-size:'+z.toFixed(1)+'px;opacity:'+o+';animation-duration:'+d.toFixed(1)+'s;animation-delay:-'+(Math.random()*d).toFixed(1)+'s">❄</i>':'<i style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;opacity:'+o+';animation-duration:'+d.toFixed(1)+'s;animation-delay:-'+(Math.random()*d).toFixed(1)+'s"></i>'}w.innerHTML=h;w.style.setProperty('--h',(x.offsetHeight+24)+'px');x.insertBefore(w,x.firstChild)});if(xs.length||++k>40)clearInterval(t)},300)})();

(function(){var k=0,t=setInterval(function(){var B=document.body;if(!B)return;if(++k>40){clearInterval(t);return}
if(!/shop_view/.test(B.className)&&!document.querySelector('.goods_summary'))return;
if(document.querySelector('.btn-soldout')){clearInterval(t);return}
var bar=document.querySelector('.buy_btns.mobile .cart_btn'),buy=document.querySelector('.pay-box .btn.defualt.buy'),np=document.querySelector('.pay-box .rbNp');if(!bar||!buy||!np)return;
var anc=[].filter.call(document.querySelectorAll('.rbB, .opt_block.total'),function(e){return e.offsetParent!==null})[0];if(!anc)return;
clearInterval(t);if(document.querySelector('.rbInl'))return;
var w=document.createElement('div');w.className='rbInl';w.innerHTML='<a class="c" href="javascript:;">장바구니</a><a class="b" href="javascript:;">구매하기</a><a class="n" href="javascript:;" aria-label="네이버페이 구매하기"><i>N</i>pay 구매하기</a>';
anc.parentNode.insertBefore(w,anc.nextSibling);
w.querySelector('.c').addEventListener('click',function(e){e.preventDefault();try{SITE_SHOP_DETAIL.addCart()}catch(_){}});
w.querySelector('.b').addEventListener('click',function(e){e.preventDefault();var x=document.querySelector('.pay-box .btn.defualt.buy');x&&x.click()});
w.querySelector('.n').addEventListener('click',function(e){e.preventDefault();var x=document.querySelector('.pay-box .rbNp');x&&x.click()});
B.classList.add('rbBarReady');
function help(on){var h=document.getElementById('rbHelp');if(!h)return;if(on&&innerWidth<768)h.style.setProperty('bottom',(bar.offsetHeight+12)+'px','important');else h.style.removeProperty('bottom')}
var cur=null,q=0;function chk(){q=0;var hd=0;[].forEach.call(document.querySelectorAll('#doz_header_wrap,#doz_header,header'),function(h){var r=h.getBoundingClientRect(),p=getComputedStyle(h).position;if((p=='fixed'||p=='sticky')&&r.top<=0&&r.bottom>hd&&r.bottom<200)hd=r.bottom});var on=w.getBoundingClientRect().bottom<hd;if(on!==cur){cur=on;B.classList.toggle('rbBarOn',on);help(on)}}function sch(){if(!q){q=1;requestAnimationFrame(chk)}}addEventListener('scroll',sch,{passive:true});addEventListener('resize',sch);chk();setTimeout(function(){cur=null;chk()},1200)},300)})();

}catch(e){try{console.error("[rb-footer 28]",e)}catch(_){}}

/* [29] (function(){var k=0,t=setInterval(function(){var d=document. */
try{
(function(){var k=0,t=setInterval(function(){var d=document.getElementById('rbDet');if(++k>60){clearInterval(t);return}if(!d)return;clearInterval(t);if(d.querySelector('.mprog'))return;
[].forEach.call(d.querySelectorAll('.bento,.vals'),function(c){var p=document.createElement('div');p.className='mprog';p.innerHTML='<i></i>';c.parentNode.insertBefore(p,c.nextSibling);var b=p.firstChild;
function u(){var w=Math.min(1,c.clientWidth/(c.scrollWidth||1)),m=c.scrollWidth-c.clientWidth;b.style.width=w*100+'%';b.style.left=(m>0?c.scrollLeft/m:0)*(1-w)*100+'%'}
c.addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()})},300)})();
}catch(e){try{console.error("[rb-footer 29]",e)}catch(_){}}

/* [30] (function(){ var A='https://cdn.jsdelivr.net/gh/changeon1031 */
try{
(function(){
var A='https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@2c1c879/rb-detail/',SW='https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@9539aa3/sw/';
function vis(e){return e&&e.offsetParent!==null}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&','<':'<','>':'>','"':'"'}[c]})}
var strip=[['craft.webp','알칸타라® 재단','한 장씩 다듬는 마감',''],['edge-mm.webp','돌출 테두리','카메라 +0.7mm · 화면 +1.3mm','object-position:30% 50%;background:#ebebeb'],['buttons-close.webp','정밀한 버튼','결이 끊기지 않게',''],['inside.webp','MagSafe 자석 링','케이스 안쪽에 내장','']];
var acc=[['세부 사항','Details','<table><tbody><tr><th>Material</th><td>이탈리아 알칸타라®</td></tr><tr><th>Model</th><td>__M__</td></tr><tr><th>Color</th><td>__C__</td></tr><tr><th>Weight</th><td>22g</td></tr><tr><th>MagSafe</th><td>MagSafe 호환 · 무선 충전</td></tr></tbody></table>'],
['사용 방법','How to use','<h4>끼울 때</h4><p>휴대폰 아래쪽을 먼저 넣고, 위쪽 모서리를 눌러 끼워 주세요.</p><h4>뺄 때</h4><p>카메라 구멍 안쪽을 살짝 밀어 위에서부터 빼면 모양이 변하지 않습니다.</p><h4>기종 확인</h4><p>설정 → 일반 → 정보에서 기종명을 확인한 뒤 선택해 주세요.</p>'],
['관리 방법','Care','<ul><li>평소에는 살짝 적신 부드러운 천으로 먼지를 닦아 주세요.</li><li>얼룩은 중성세제를 푼 물을 천에 적셔 두드리듯 닦아 주세요.</li><li>그늘에서 말린 뒤 부드러운 솔로 결을 한 방향으로 정리해 주세요.</li><li>알코올·아세톤·표백제, 드라이어 열풍과 직사광선은 피해 주세요.</li></ul>'],
['우리의 보증','Our promise','<p>구매일 기준 7일간 제품 하자를 보증합니다. 제조 과정에서 발생한 하자가 확인되면 교환 또는 환불해 드립니다.</p>'],
['배송 · 교환 · 반품','Delivery','<h4>배송</h4><ul><li>CJ대한통운 · 전 제품 무료 배송</li><li>제주·도서산간 지역도 추가 배송비가 없습니다</li><li>결제 후 2~3영업일 이내 출고 (주말·공휴일 제외)</li><li>퀵서비스, 방문 수령은 운영하지 않습니다</li><li>해외 배송은 지역에 따라 별도 배송비가 추가됩니다. 주문 전 문의해 주세요</li></ul><h4>교환 · 반품</h4><ul><li>상품 수령 후 7일 이내 접수</li><li>단순 변심 반품: 왕복 배송비 10,000원 / 교환: 5,000원</li><li>불량·오배송은 배송비 없이 바로 처리해 드립니다</li><li>사용 흔적이나 훼손이 있는 상품은 반품할 수 없습니다</li></ul>']];
var gx=window.RBGX&&RBGX.cur;if(gx){var gi=function(v){return RBGX.img(gx.m,gx.c,v)},A0=A;A='';
strip=[[RBGX.U+'macro/'+gx.c[2]+'.webp','알칸타라® 결','스웨이드처럼 부드러운 감촉',''],[gi('close'),'카메라 개구부','렌즈 배열에 맞춘 재단','background:#f3f2ee'],[gi('keys'),'정밀한 버튼','버튼 위치에 맞춘 재단','background:#f3f2ee'],[gi('tilt'),'기종 전용 설계',gx.m[0]+'에 꼭 맞게','background:#f3f2ee;object-fit:contain;padding:10px']];
acc[0][2]=acc[0][2].replace(/<tr><th>(Weight|MagSafe)<\/th>.*?<\/tr>/g,'');acc[1][2]=acc[1][2].replace('설정 → 일반 → 정보에서','설정 → 휴대전화 정보에서');if(gx.m[4]==='Fold')acc[1][2]=acc[1][2].replace(/<h4>끼울 때.*?(?=<h4>기종 확인)/,'')}
var cols=[['딥 블랙','Deep Black','deep-black',341],['스페이스 그레이','Space Gray','space-gray',342],['와인 레드','Wine Red','wine-red',343],['네이비 블루','Navy Blue','navy-blue',344],['오션 블루','Ocean Blue','ocean-blue',345],['나르도 그레이','Nardo Gray','nardo-gray',346],['오렌지','Orange','orange',347],['미드나잇 그린','Midnight Green','midnight-green',348],['초콜릿 브라운','Chocolate Brown','chocolate-brown',349]];
function shipD(){var t=new Date(),d=new Date(t.getFullYear(),t.getMonth(),t.getDate()),n=0;while(n<2){d.setDate(d.getDate()+1);if(d.getDay()%6)n++}return (d.getMonth()+1)+'.'+d.getDate()+' '+'일월화수목금토'[d.getDay()]}
function care(cls){return '<div class="rbTop '+cls+'"><div class="rbCare"><div class="ch"><span class="lg">ROYAL BLANC</span><span>Care Service</span></div><div><b>Free</b><span>무료 배송</span></div><div><b>'+shipD()+'</b><span>출고 예정</span></div><div><b>7 days</b><span>품질 보증</span></div></div><div class="rbAcc">'+acc.map(function(a,i){return '<details><summary><em class="no">0'+(i+1)+'</em><span>'+a[0]+'</span><small class="en">'+a[1]+'</small><i class="pm"></i></summary><div class="c">'+a[2].replace('__C__',esc(curC())).replace('__M__',esc(curM()))+'</div></details>'}).join('')+'</div></div>'}
function curM(){var m=(document.title||'').match(/(iPhone (?:1[78] Pro(?: Max)?|17|1[56](?: Plus| Pro(?: Max)?)?)|Galaxy (?:S2[456](?: Plus| Ultra)?|Z Fold[78](?: Ultra)?)) - Alcantara/);return m?m[1]:'iPhone'} function curC(){var m=(document.title||'').match(/Alcantara Case - ([A-Za-z ]+)/);var en=m?m[1].trim():'';for(var i=0;i<cols.length;i++)if(cols[i][1].toLowerCase()===en.toLowerCase())return cols[i][0]+' ('+cols[i][1]+')';return en}
function oneOpen(root){root.addEventListener('toggle',function(e){if(e.target.open)[].forEach.call(root.querySelectorAll('details[open]'),function(d){if(d!==e.target)d.open=false})},true)}
var k=0,t=setInterval(function(){if(++k>60){clearInterval(t);return}
 var B=document.body;if(!B||!/shop_view/.test(B.className))return;
 var h=document.querySelector('.view_tit, h1');var tt=(document.title||'')+' '+(h?h.textContent:'');
 if(!/(iPhone (1[78] Pro( Max)?|17|1[56]( Plus| Pro( Max)?)?)|Galaxy (S2[456]( Plus| Ultra)?|Z Fold[78]( Ultra)?)) - Alcantara Case/.test(tt)){clearInterval(t);return}
 var ft=[].filter.call(document.querySelectorAll('.rbft'),vis)[0];if(!ft)return;
 var inl=document.querySelector('.rbInl'),pc=document.querySelector('.buy_btns.holder.pc');if(!inl&&!pc)return;
 clearInterval(t);if(document.querySelector('.rbStrip'))return;
 /* 1. 디테일 사진 줄 */
 var s=document.createElement('div');s.className='rbTop rbStrip';
 s.innerHTML='<h2>디테일로 보는 로얄 블랑<span><button type="button" class="p" aria-label="이전">‹</button><button type="button" class="n" aria-label="다음">›</button></span></h2><div class="st">'+strip.map(function(x){return '<figure><img src="'+A+x[0]+'" alt="'+esc(x[1])+'" loading="lazy" decoding="async" style="'+x[3]+'"><figcaption><b>'+esc(x[1])+'</b><span>'+esc(x[2])+'</span></figcaption></figure>'}).join('')+'</div><div class="bar"><i></i></div>';
 ft.parentNode.insertBefore(s,ft.nextSibling);
 var st=s.querySelector('.st'),bi=s.querySelector('.bar i');
 function u(){var w=Math.min(1,st.clientWidth/(st.scrollWidth||1)),m=st.scrollWidth-st.clientWidth;bi.style.width=w*100+'%';bi.style.left=(m>0?st.scrollLeft/m:0)*(1-w)*100+'%'}
 st.addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u();
 s.querySelector('.p').onclick=function(){st.scrollBy({left:-st.clientWidth*.6,behavior:'smooth'})};s.querySelector('.n').onclick=function(){st.scrollBy({left:st.clientWidth*.6,behavior:'smooth'})};
 /* 2. Care Service + 아코디언 */
 if(inl){inl.insertAdjacentHTML('afterend',care('rbTopM'));oneOpen(inl.nextElementSibling)}else if(gx&&innerWidth<768){var gs=[].filter.call(document.querySelectorAll('.goods_summary'),vis)[0];if(gs){gs.insertAdjacentHTML('beforeend',care('rbTopM'));oneOpen(gs.lastElementChild)}}
 if(pc){pc.insertAdjacentHTML('afterend',care('rbTopP'));oneOpen(pc.nextElementSibling)}
 /* 3. 아홉 가지 색 섹션: 2026-12-21 대표 요청으로 삭제 */
},300)})();
}catch(e){try{console.error("[rb-footer 30]",e)}catch(_){}}

/* [상담 시간] 상품 본문 '운영 시간'(영업일 오전 8시 ~ 오후 10시)을 평일 10:00 - 17:00로 표시. 2026-12-27. 되돌리기 = 이 블록 삭제 */
try{
(function(){
  if(window.__rbHours)return;window.__rbHours=1;
  if(/^\/admin/.test(location.pathname))return;
  var NEW='평일 10:00 - 17:00 (주말·공휴일 휴무)';
  function fix(){
    [].forEach.call(document.querySelectorAll('[id=prod_detail_body] dd'),function(d){
      if(/오전\s*8시\s*~\s*오후\s*10시/.test(d.textContent))d.textContent=NEW;
    });
  }
  function run(){
    fix();
    /* 본문은 스크롤할 때 늦게 들어오므로 5분간 점검 */
    var n=0,t=setInterval(function(){fix();if(++n>300)clearInterval(t);},1000);
  }
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();
}catch(e){try{console.error("[rb-footer hours]",e)}catch(_){}}
