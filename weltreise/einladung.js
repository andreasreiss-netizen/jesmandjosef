/* Am Ende der Weltreise (oder beim Lesen ganz unten) schaut der Jesmand-Josef hoch und lädt zum Spiel „Nuff oder nunner?“ ein. Er steht in voller Größe auf dem Textfeld.
   Einmal pro Besuch. Das Ziel ist derselbe Link wie beim Knopf #spielen, die gewählte Stadt geht also mit. */
{
const knopf=document.getElementById('spielen');let war=false;
document.head.insertAdjacentHTML('beforeend',`<style>
#ein{position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));width:min(94vw,460px);transform:translate(-50%,calc(100% + 420px));z-index:500;transition:transform .75s cubic-bezier(.25,1.35,.45,1);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1b1510;visibility:hidden}
#ein.da{transform:translate(-50%,0);visibility:visible}
#ein .kerl{position:absolute;right:10px;bottom:calc(100% - 5px);height:min(47vh,390px);aspect-ratio:470/900;overflow:hidden;pointer-events:none}
#ein .kerl div{position:absolute;inset:0;transform:translateY(100%);transition:transform .7s .45s cubic-bezier(.3,1.35,.5,1)}#ein.da .kerl div{transform:none}
#ein .kerl img{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 0 2px #fff)}
#ein .leib{clip-path:polygon(0 43.4%,53% 43.4%,53% 40%,68% 40%,68% 43.1%,100% 43.1%,100% 100%,0 100%)}
#ein .kopf{clip-path:polygon(0 0,100% 0,100% 38.3%,71.3% 38.3%,68% 43.2%,64% 46%,54.5% 45.8%,52% 42.2%,47.5% 40.4%,0 40.4%);transform-origin:61% 45%}
#ein.da .kopf{animation:einred .3s 1s 12 alternate ease-in-out,einnick 3s 5s infinite ease-in-out}
@keyframes einred{from{transform:rotate(-3deg)}to{transform:rotate(4deg)}}@keyframes einnick{0%,80%,100%{transform:none}88%{transform:rotate(-7deg)}94%{transform:rotate(3deg)}}
#ein .kasten{position:relative;background:#fff;border:3.5px solid #1b1510;border-radius:22px;padding:14px 16px 16px;box-shadow:0 8px 26px #0006}
#ein p{margin:0 0 12px;font-size:18px;font-weight:600;line-height:1.32}
#ein .wahl{display:grid;grid-template-columns:3fr 2fr;gap:10px}
#ein .wahl>*{display:flex;align-items:center;justify-content:center;text-align:center;min-height:52px;border-radius:14px;font-family:inherit;font-weight:700;font-size:16px;line-height:1.2;padding:6px 10px;cursor:pointer;text-decoration:none;border:3px solid #1b1510}
#ein .ja{background:#e2001a;color:#fff;animation:einpuls 1.1s 2s infinite alternate ease-in-out}#ein .nein{background:#fff;color:#1b1510}
@keyframes einpuls{to{transform:scale(1.035)}}
@media (prefers-reduced-motion:reduce){#ein,#ein *{animation:none!important;transition:none!important}}
</style>`);
const e=document.createElement('div');e.id='ein';e.setAttribute('role','dialog');e.setAttribute('aria-label','Einladung zum Spiel');
e.innerHTML='<div class="kerl"><div><img class="leib" src="jj.webp" alt=""><img class="kopf" src="jj.webp" alt=""></div></div><div class="kasten"><p aria-live="polite"></p><div class="wahl"><a class="ja">Ähä, ich spiel!</a><button class="nein" type="button">Hä-ä, jetz nitt</button></div></div>';
document.body.append(e);
function auf(){if(war||!knopf||document.querySelector('#gs.da'))return;war=true;
  const s=document.querySelector('#cities [aria-pressed=true]')?.firstChild?.textContent||'Karlsruhe';
  e.querySelector('p').textContent=`Un jetz du! Was meinsch: Ligt Seattle nuff oder nunner vun ${s}? Willsch spiele?`;
  e.querySelector('.ja').href=knopf.href;e.classList.add('da')}
function zu(){e.classList.remove('da')}
e.querySelector('.nein').onclick=zu;addEventListener('keydown',k=>{if(k.key==='Escape')zu()});
addEventListener('reise-ende',()=>setTimeout(auf,900));
// Wer bis ans Ende der Vergleichstabelle liest, wird auch gefragt
const fuss=document.getElementById('tab'),unten=()=>{const b=fuss.getBoundingClientRect();if(b.height>200&&b.bottom<innerHeight){removeEventListener('scroll',unten);setTimeout(auf,1000)}};if(fuss)addEventListener('scroll',unten,{passive:true});
window.EINLADUNG={auf,zu};
}
