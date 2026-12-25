
/* [28-gx] 갤럭시 케이스 상세 (2026-12-25). 12기종 × 4색. window.RBGX = 기종·idx 표. 되돌리기 = 이 블록 삭제 + rbDet/rbTop/R/GAL의 RBGX 분기 삭제 */
try{
(function(){
var U='https://cdn.jsdelivr.net/gh/changeon1031/mc-img-tmp@8cc97be1785f867d2e946961ef9313301e5a8dde/site/';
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
+art('b-c',FD?'접히는 쪽은 간결하게':'얇게 이어지는 옆선',FD?'힌지의 움직임을 고려해 옆면을 정리했습니다.':'뒷면의 결이 옆면까지 끊기지 않습니다.','left',m[0]+' 케이스 왼쪽 옆면')
+art('b-d','또렷한 버튼','음량과 전원 버튼의 위치에 맞춰 재단했습니다.','right',m[0]+' 케이스 오른쪽 옆면')
+art('b-e',m[0]+' 전용','기기 크기 '+m[3]+(FD?' (접었을 때)':'')+'. 다른 기종과 호환되지 않습니다.','tilt',m[0]+' 케이스 사선')
+art('b-g','버튼 둘레까지 같은 기준으로','원단을 자르는 순간부터 버튼 둘레까지 같은 기준으로 다듬습니다.','keys',m[0]+' 케이스 버튼 클로즈업')
+'</div></div></section>'
+'<section class="sec"><div class="in"><div class="vh"><div><p class="k">Our Values</p><h2 class="bh">로얄 블랑을 로얄 블랑답게 만드는 것.</h2></div><a class="more" href="/story">브랜드 이야기</a></div><div class="vals">'
+'<figure>'+I(U+'macro/'+c[2]+'.webp','알칸타라 결 클로즈업')+'<figcaption><b>엄선한 소재</b><span>이탈리아에서 생산된 Alcantara®만 씁니다.</span></figcaption></figure>'
+'<figure class="ct">'+I('close','카메라 둘레 마감')+'<figcaption><b>같은 기준의 마감</b><span>눈에 잘 띄지 않는 가장자리까지 같은 기준으로 다듬습니다.</span></figcaption></figure>'
+'<figure class="ct">'+I('front','로고 없는 뒷면')+'<figcaption><b>시대를 타지 않는 디자인</b><span>유행보다 오래 곁에 두는 절제된 형태를 고릅니다.</span></figcaption></figure></div></div></section>'
+'<section class="sec alc"><div class="in"><div class="hd2"><p class="k">The Material</p><h2>알칸타라®</h2><p>이탈리아에서 개발·생산되는 극세사 소재입니다. 고급 자동차의 스티어링 휠과 시트, 천장에 쓰여 왔으며, 스웨이드처럼 부드럽지만 동물성 가죽을 쓰지 않습니다.</p></div>'+I(D+'fabric.webp','알칸타라 원단 결').replace('<img','<img class="band"')+'<div class="ag"><div><span>Italy</span><b>이탈리아산</b><p>이탈리아에서 개발·생산되는 Alcantara®를 씁니다.</p></div><div><span>Soft</span><b>스웨이드 같은 촉감</b><p>부드럽고 따뜻한 결이 손에 감깁니다.</p></div><div><span>Durable</span><b>매일을 위한 소재</b><p>스티어링 휠과 시트에 쓰이는 극세사입니다.</p></div><div><span>Vegan</span><b>동물성 소재 미사용</b><p>가죽을 비롯한 동물성 소재를 쓰지 않습니다.</p></div></div></div></section>'
+'<section class="sec soft"><div class="in"><div class="hd2"><p class="k">Why Royal Blanc</p><h2>무엇이 다른가요</h2><p>같은 케이스라도, 손에 닿는 소재가 매일의 감각을 바꿉니다.</p></div><div class="vs"><div class="vs-h"><div></div><div class="vs-me top">'+I('t-front','')+'<span class="logo">ROYAL BLANC</span><em>Alcantara® Case</em></div><div class="vs-o tx0">실리콘<br><small>케이스</small></div><div class="vs-o tx0">투명 하드<br><small>케이스</small></div></div><div>'
+vr('부드러운 촉감','손에 닿는 첫 느낌','스웨이드 같은 감촉','말랑한 고무 질감','딱딱하고 차가움')+vr('그립','한 손으로 쥘 때','손에 감기는 결','먼지가 붙기 쉬움','미끄러지기 쉬움')+vr('이탈리아 Alcantara®','겉면 소재','Made in Italy','실리콘','PC · TPU')
+'</div><div class="vs-f"><div></div><div class="vs-me bot"><a href="#" data-rbtop="1" class="vs-btn">구매하기</a></div><div></div><div></div></div></div></div></section>'
+'<section class="sec gxc"><div class="in"><div class="hd2"><p class="k">Four Colours</p><h2>네 가지 색, 같은 촉감</h2></div><div class="gc">'+C.map(function(x,i){return '<a href="/shop_view/?idx='+m[2][i]+'"'+(i===cur.k?' class="on" aria-current="true"':'')+'>'+I(img(m,x,'front'),m[0]+' '+x[0])+'<b>'+x[0]+'</b><span>'+x[1]+'</span></a>'}).join('')+'</div>'
+'<div class="hd2 h2b"><p class="k">Galaxy Collection</p><h2>다른 기종 보기</h2></div><div class="gm">'+M.filter(function(x){return x!==m}).map(function(x){return '<a href="/shop_view/?idx='+x[2][Math.max(cur.k,0)]+'">'+I(img(x,cur.k<0?C[1]:c,'t-front'),x[0])+'<b>'+x[0]+'</b></a>'}).join('')+'</div>'
+'<p class="nt">제품 이미지는 이해를 돕기 위해 제작한 이미지로, 실제 제품과 세부 형태나 색감이 다를 수 있습니다.<br>MagSafe 자석은 내장되어 있지 않습니다.</p></div></section>';
window.RBGX.H=H;
var css='#rbDet .rbRib .rt{display:flex;width:max-content;animation:rbGxR 60s linear infinite}#rbDet .rbRib .rg{display:flex;align-items:center;flex:none}@keyframes rbGxR{to{transform:translateX(-25%)}}'
+'html.rbgx2 #rbDet .cover img{object-fit:contain}html.rbgx2 #rbDet .st-ph img{object-fit:contain;padding:4%}html.rbgx2 #rbDet .bento article{background:#fff}html.rbgx2 #rbDet .bento article img{object-fit:contain;object-position:50% 50%;padding:14px 18px 26px;margin-top:0}'
+'html.rbgx2 #rbDet .bento .b-b img{object-fit:cover;padding:0;object-position:50% 38%;margin-top:14px}html.rbgx2 #rbDet .b-g{grid-area:f}html.rbgx2 #rbDet .bento .b-g{min-height:0}html.rbgx2 #rbDet .bento .b-g img{object-fit:cover;padding:0;margin-top:14px}'
+'html.rbgx2 #rbDet .vals figure.ct img{object-fit:contain;padding:10% 8% 24%}html.rbgx2 #rbDet .vs-me.top img{object-fit:contain;padding:8px;background:#f3f2ee}html.rbgx2 #rbDet .vs-o.tx0{justify-content:center;padding:0 8px}'
+'#rbDet .gc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:44px}#rbDet .gc a,#rbDet .gm a{display:block;text-align:center;color:var(--ink);text-decoration:none}#rbDet .gc img{width:100%;aspect-ratio:1/1.12;object-fit:contain;background:#f7f5f0;border-radius:16px;padding:12% 10%;border:1px solid transparent}#rbDet .gc a.on img{border-color:#141414}#rbDet .gc b{display:block;margin-top:14px;font-size:15px;font-weight:600}#rbDet .gc span{display:block;font-size:12.5px;color:var(--mute)}'
+'#rbDet .h2b{margin-top:clamp(64px,8vw,104px)}#rbDet .gm{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:28px 14px;margin-top:40px}#rbDet .gm img{width:100%;aspect-ratio:1/1;object-fit:contain;padding:6%}#rbDet .gm b{display:block;margin-top:8px;font-size:13px;font-weight:500;line-height:1.4}#rbDet .nt{margin-top:56px;text-align:center;font-size:12px;line-height:1.7;color:var(--mute)}'
+'@media(max-width:900px){#rbDet .gm{grid-template-columns:repeat(4,minmax(0,1fr))}}'
+'@media(max-width:760px){#rbDet .gc{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 12px;margin-top:32px}#rbDet .gm{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 8px;margin-top:28px}#rbDet .gm b{font-size:12px}html.rbgx2 #rbDet .cover img{padding:0}html.rbgx2 #rbDet .st-ph img{aspect-ratio:1/1!important;padding:18px}html.rbgx2 #rbDet .bento article{background:none}html.rbgx2 #rbDet .bento article img{background:#fff!important;padding:26px 18px}html.rbgx2 #rbDet .bento .b-b img,html.rbgx2 #rbDet .bento .b-g img{padding:0;margin:0!important;object-fit:cover}html.rbgx2 #rbDet .vals figure.ct img{padding:26px 18px}#rbDet .nt{margin-top:40px;text-align:left}}';
var st=document.createElement('style');st.id='rbGx2Css';st.textContent=css;(document.head||document.documentElement).appendChild(st);
})();
}catch(e){try{console.error("[rb-footer 28-gx]",e)}catch(_){}}
