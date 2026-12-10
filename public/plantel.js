/* Plantel — player cards. Generated from cartas.html by build-plantel.js; edit cartas.html, then rebuild. */
(() => {
  const HOST = document.getElementById('pcDeck'); if (!HOST || !HOST.attachShadow) return;
  const STYLES = ":host{display:block;--red:#E0193A;--fa:\"Anton\",Impact,sans-serif;--fb:\"Inter Tight\",system-ui,-apple-system,sans-serif;color:#EDE9E3;font-family:var(--fb);-webkit-font-smoothing:antialiased}\n*{box-sizing:border-box}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n\n.deck{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px 22px;padding:8px 0 0}\n@media (max-width:1060px){.deck{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:760px){.deck{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 12px;padding-top:4px}}\n/* the slot keeps the card's place in the grid while the card itself is out on the stage */\n.slot{position:relative;aspect-ratio:5/7}\n/* carousel view: the slots stand on a 3D stage, the centre card in front, the rest turned away and dimmed */\n.deck.cf{--w:clamp(230px,24vw,300px);display:block;position:relative;height:calc(var(--w)*1.4 + 36px);padding:0;perspective:1400px;touch-action:pan-y;-webkit-user-select:none;user-select:none}\n.deck.cf .slot{position:absolute;left:50%;top:50%;width:var(--w);margin:calc(var(--w)*-.7) 0 0 calc(var(--w)/-2);will-change:transform}\n.deck.cf .slot::after{content:\"\";position:absolute;inset:0;z-index:2;border-radius:calc(var(--w)*.046);background:#050506;opacity:var(--dim,0);pointer-events:none}\n.deck.cf .card{touch-action:pan-y}\n@media (max-width:760px){.deck.cf{--w:min(64vw,280px)}}\n/* the view switch and the carousel controls */\n.bar{display:flex;justify-content:flex-end;margin:0 0 14px}\n.seg{position:relative;display:inline-flex;padding:4px;border-radius:99px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)}\n.seg .pill{position:absolute;top:4px;bottom:4px;left:4px;width:0;border-radius:99px;background:#EDE9E3;box-shadow:0 2px 10px rgba(0,0,0,.35);transition:transform .5s cubic-bezier(.3,1.25,.5,1),width .5s cubic-bezier(.3,1.25,.5,1)}\n.seg button{position:relative;z-index:1;border:0;background:none;padding:9px 17px;border-radius:99px;font:600 13.5px var(--fb);color:rgba(255,255,255,.62);cursor:pointer;transition:color .35s}\n.seg button[aria-pressed=\"true\"]{color:#0B0B0D}\n.seg button:focus-visible,.arw:focus-visible,.dots button:focus-visible{outline:2px solid #fff;outline-offset:2px}\n.cnav{display:flex;flex-direction:column;align-items:center;gap:14px;margin-top:6px}\n.cnav[hidden]{display:none}\n.cnav{transition:opacity .35s}.cnav.away{opacity:0;pointer-events:none}\n.crow{display:flex;align-items:center;gap:22px}\n.arw{width:46px;height:46px;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);color:#fff;cursor:pointer;transition:background .2s,transform .2s}\n.arw:hover{background:rgba(255,255,255,.14)}.arw:active{transform:scale(.92)}\n.arw svg{width:18px;height:18px}\n.cnt{min-width:64px;text-align:center;font:500 14px var(--fb);color:rgba(255,255,255,.55);font-variant-numeric:tabular-nums}\n.cnt b{font-weight:700;color:#fff}\n.dots{display:flex;gap:6px}\n.dots button{width:6px;height:6px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.22);cursor:pointer;transition:width .4s cubic-bezier(.3,1.25,.5,1),background .3s}\n.dots button.on{width:22px;background:#fff}\n.hint{margin:0;font-size:12.5px;color:rgba(255,255,255,.42)}\n@media (hover:hover){.hint{display:none}}\n\n/* ═════ card ═════ */\n.card{position:absolute;inset:0;container-type:inline-size;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:manipulation}\n.card:focus-visible .face{outline:2px solid #fff;outline-offset:3px}\n.card.up{position:fixed;inset:auto;z-index:9001;touch-action:none}\n.rot{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}\n.face{position:absolute;inset:0;overflow:hidden;border-radius:4.6cqw;background:#101012;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 2cqw 5cqw -1cqw rgba(0,0,0,.55)}\n.card.up .face{box-shadow:0 6cqw 18cqw -4cqw rgba(0,0,0,.9)}\n.face::after{content:\"\";position:absolute;inset:0;z-index:40;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.16)}\n.back{transform:rotateY(180deg);visibility:hidden}\n.card.turned .front{visibility:hidden}.card.turned .back{visibility:visible}\n.scrim.stage{-webkit-backdrop-filter:none;backdrop-filter:none;background:radial-gradient(90% 65% at 50% 42%,rgba(17,16,21,.95),rgba(2,2,3,.985) 72%)}\n.glare{position:absolute;inset:0;z-index:30;pointer-events:none;opacity:var(--go,0);background:radial-gradient(75% 55% at var(--gx,50%) var(--gy,20%),rgba(255,255,255,.2),transparent 70%)}\n\n/* front: the photo, the crest, the rating, the name — nothing else */\n.ph{position:absolute;inset:0;overflow:hidden}\n.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(1.04) saturate(1.06)}\n.front .ph::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.34) 0%,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 64%,rgba(0,0,0,.5) 100%)}\n.crest{position:absolute;z-index:3;left:6cqw;top:6.5cqw;width:10cqw;filter:drop-shadow(0 .6cqw 1.6cqw rgba(0,0,0,.4))}\n.rt{position:absolute;z-index:3;right:6cqw;top:5cqw;display:flex;flex-direction:column;align-items:center}\n.rt b{font-family:var(--fa);font-weight:400;font-size:15cqw;line-height:1;color:#fff;text-shadow:0 .4cqw 2.4cqw rgba(0,0,0,.3)}\n.rt span{margin-top:.4cqw;font-size:3.3cqw;font-weight:600;letter-spacing:.1em;padding-left:.1em;color:#fff;text-shadow:0 0 2cqw rgba(0,0,0,.6)}\n.nm{position:absolute;z-index:3;left:6.5cqw;right:6.5cqw;bottom:6.5cqw;margin:0;font-family:var(--fa);font-weight:400;font-size:var(--nfs,16cqw);line-height:.92;text-transform:uppercase;color:#fff;white-space:nowrap;text-shadow:0 .6cqw 3cqw rgba(0,0,0,.3)}\n\n/* back: the same photo, blurred and dark; header, name + rating, six stats, the line */\n/* back · \"Ultimate\": rating, position and crest stacked; the player inside the frame on a red light; name; six stats in two columns */\n.back{background:radial-gradient(90% 60% at 62% 26%,#3A0B15 0%,#160608 55%,#0B0B0D 100%)}\n.back .lines{position:absolute;inset:0;opacity:.5;background:repeating-linear-gradient(125deg,rgba(255,255,255,0) 0 2.2cqw,rgba(255,255,255,.04) 2.2cqw 2.35cqw);-webkit-mask-image:linear-gradient(180deg,#000 10%,transparent 62%);mask-image:linear-gradient(180deg,#000 10%,transparent 62%)}\n.back .frame{position:absolute;z-index:6;inset:3cqw;border-radius:3cqw;border:1px solid rgba(255,255,255,.16);pointer-events:none}\n.back .beam{position:absolute;left:30%;right:-6%;top:-10%;height:80%;background:radial-gradient(45% 60% at 50% 45%,rgba(224,25,58,.55),transparent 70%);filter:blur(2cqw)}\n.back .pl{position:absolute;z-index:3;left:22%;right:0;top:4%;height:56%;-webkit-mask-image:linear-gradient(180deg,#000 78%,transparent);mask-image:linear-gradient(180deg,#000 78%,transparent)}\n.back .pl img{width:100%;height:100%;object-fit:contain;object-position:60% 100%;filter:drop-shadow(0 2cqw 3cqw rgba(0,0,0,.5))}\n.back .side{position:absolute;z-index:5;left:8cqw;top:9cqw;display:flex;flex-direction:column;align-items:center;gap:1cqw}\n.back .side b{font-family:var(--fa);font-weight:400;font-size:20cqw;line-height:.9;color:#fff;font-variant-numeric:tabular-nums}\n.back .side span{font-size:4.4cqw;font-weight:700;letter-spacing:.08em;color:#fff}\n.back .side hr{width:9cqw;height:1px;margin:1.6cqw 0;border:0;background:rgba(255,255,255,.35)}\n.back .side img{width:10cqw}\n.back .bn{position:absolute;z-index:5;left:8cqw;right:8cqw;top:59.5%;display:flex;align-items:center;gap:3cqw}\n.back .bn::before,.back .bn::after{content:\"\";flex:1;height:1px;background:rgba(255,255,255,.28)}\n.back .bn h4{margin:0;font-family:var(--fa);font-weight:400;font-size:var(--nfsb,11cqw);line-height:1;text-transform:uppercase;color:#fff;white-space:nowrap}\n.back .grid{position:absolute;z-index:5;left:10cqw;right:10cqw;top:71%;display:grid;grid-template-columns:1fr 1fr;column-gap:8cqw;row-gap:2.4cqw}\n.back .grid::before{content:\"\";position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(255,255,255,.2)}\n.back .s{display:flex;align-items:baseline;gap:2.6cqw}\n.back .s b{min-width:9cqw;font-family:var(--fa);font-weight:400;font-size:7.6cqw;line-height:1;color:#fff;font-variant-numeric:tabular-nums}\n.back .s span{font-size:3.6cqw;font-weight:700;letter-spacing:.1em;color:rgba(255,255,255,.72)}\n.back .s.top b{color:var(--red)}\n.back .foot{position:absolute;z-index:5;left:0;right:0;bottom:5cqw;text-align:center;font-size:2.8cqw;font-weight:600;letter-spacing:.24em;color:rgba(255,255,255,.4)}\n.back .sheen{position:absolute;inset:0;z-index:7;pointer-events:none;mix-blend-mode:overlay;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.5) 48%,rgba(255,255,255,.1) 54%,transparent 70%);transform:translate3d(-100%,0,0);will-change:transform}\n.pfx{position:absolute;inset:0;z-index:4;width:100%!important;height:100%!important;pointer-events:none}\n\n/* the stage: the page dims and blurs behind the card in focus */\n.scrim{position:fixed;inset:0;z-index:9000;background:rgba(6,6,7,.6);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);opacity:0;visibility:hidden;transition:opacity .45s cubic-bezier(.2,.8,.2,1),visibility 0s .45s}\n.scrim.on{opacity:1;visibility:visible;transition:opacity .45s cubic-bezier(.2,.8,.2,1)}\n.close{position:fixed;z-index:9002;right:max(16px,env(safe-area-inset-right));top:max(16px,env(safe-area-inset-top));width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.12);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;font-size:22px;line-height:1;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s}\n.close.on{opacity:1;visibility:visible;transition:opacity .3s}\n.tip{position:fixed;z-index:9002;left:0;right:0;bottom:max(22px,env(safe-area-inset-bottom));text-align:center;font-size:13px;color:rgba(255,255,255,.55);opacity:0;transition:opacity .3s;pointer-events:none}\n.tip.on{opacity:1}\n\n/* ═════ walkout v4 — \"pop-out\", like a broadcast player intro: a red wipe crosses the screen, the name rises letter by\n   letter, a red speed trail brakes behind it, the player lands in front of his own name with a red stripe and one light\n   from above, then the data, then everything gathers into the card. Only transform and opacity move. ═════ */\n.wo{position:fixed;inset:0;z-index:9000;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;contain:strict;opacity:0;visibility:hidden}\n.wo.go{visibility:visible}\n.wo .w-bk{position:absolute;inset:0;background:#0A0A0B}\n.wo .w-cam{position:absolute;inset:0;transform-origin:50% 70%;will-change:transform}\n.wo .w-cam>*{position:absolute;will-change:transform,opacity;pointer-events:none}\n.wo .w-lz{inset:0;opacity:0}\n.wo .w-lz i{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.05) 60%,transparent);clip-path:polygon(47% 0,53% 0,79% 100%,21% 100%)}\n.wo .w-lz i+i{background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.025) 60%,transparent);clip-path:polygon(45.5% 0,54.5% 0,86% 100%,14% 100%)}\n.wo .w-fr{left:50%;top:-30vh;width:var(--frw);height:160vh;margin-left:var(--frx);background:#E0193A;transform:translate3d(-130vw,0,0) rotate(18deg)}\n.wo .w-nm,.wo .w-no{left:0;right:0;text-align:center;font-family:var(--fa);font-weight:400;line-height:.92;text-transform:uppercase;white-space:nowrap;padding-top:.06em}\n.wo .w-nm{top:var(--ny);color:#fff;overflow:hidden}\n.wo .w-nm i{display:inline-block;font-style:normal;transform:translate3d(0,112%,0);will-change:transform}\n.wo .w-no{top:var(--noy);color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.5);opacity:0}\n.wo .w-ec,.wo .w-pl{left:50%;bottom:var(--pb);height:var(--ph);width:calc(var(--ph) * .8);margin-left:calc(var(--ph) * -.4 + var(--pdx));opacity:0}\n.wo .w-ec{-webkit-mask:var(--pimg) 50% 100% / contain no-repeat;mask:var(--pimg) 50% 100% / contain no-repeat}\n.wo .w-ec.e1{background:#E0193A}.wo .w-ec.e2{background:#800E22}.wo .w-ec.e3{background:#3E0912}\n.wo .w-pl img{display:block;width:100%;height:100%;object-fit:contain;object-position:50% 100%}\n.wo .w-dt{left:max(24px,7.5vw);top:var(--dy);display:flex;flex-direction:column;align-items:flex-start}\n.wo .w-dt>*{opacity:0;will-change:transform,opacity}\n.wo .w-dt img{width:var(--crw);height:auto;margin-bottom:calc(var(--rs) * .1)}\n.wo .w-dt b{font:400 var(--rs)/.86 var(--fa);color:#E0193A;font-variant-numeric:tabular-nums;margin-left:-.03em}\n.wo .w-dt span{font:600 clamp(15px,1.8vw,26px)/1 \"Barlow Condensed\",var(--fb);color:rgba(255,255,255,.75);text-transform:uppercase;margin-top:clamp(6px,1vh,12px)}\n.wo .w-st{right:max(24px,7.5vw);top:var(--sy);width:clamp(250px,23vw,330px);display:grid;gap:clamp(12px,3vh,26px)}\n.wo .w-st div{display:grid;grid-template-columns:2.6em 1fr auto;align-items:center;gap:14px;opacity:0;will-change:transform,opacity}\n.wo .w-st em{font:500 clamp(15px,1.4vw,20px)/1 \"Barlow Condensed\",var(--fb);font-style:normal;color:rgba(255,255,255,.55)}\n.wo .w-st u{position:relative;display:block;height:4px;background:rgba(255,255,255,.14);text-decoration:none}\n.wo .w-st s{position:absolute;left:0;top:0;bottom:0;background:#fff;transform-origin:0 50%;transform:scaleX(0);text-decoration:none;will-change:transform}\n.wo .w-st .hi s{background:#E0193A}\n.wo .w-st strong{font:400 clamp(26px,2.6vw,36px)/1 var(--fa);color:#fff;min-width:1.6em;text-align:right;font-variant-numeric:tabular-nums}\n.wo .w-ct,.wo .w-cl{left:0;top:-50vh;height:200vh;transform:translate3d(-130vw,0,0) rotate(18deg)}\n.wo .w-ct{width:max(70vw,520px);background:#E0193A}\n.wo .w-cl{width:max(.9vw,8px);background:#fff}\n.wo .w-sk{position:absolute;right:max(24px,4vw);bottom:max(24px,env(safe-area-inset-bottom));font:500 12.5px var(--fb);color:rgba(255,255,255,.42);opacity:0;pointer-events:none}\n@media (max-width:700px){\n  .wo .w-st{left:24px;right:24px;width:auto;top:auto;bottom:max(26px,calc(env(safe-area-inset-bottom) + 14px));grid-template-columns:repeat(3,1fr);gap:16px 18px}\n  .wo .w-st div{grid-template-columns:auto 1fr;grid-template-areas:\"v l\" \"b b\";gap:6px 8px}\n  .wo .w-st strong{grid-area:v;text-align:left;font-size:25px;min-width:0}\n  .wo .w-st em{grid-area:l;font-size:13px}\n  .wo .w-st u{grid-area:b;height:3px}\n  .wo .w-sk{bottom:auto;right:auto;left:24px;top:max(24px,calc(env(safe-area-inset-top) + 12px))}\n}\n\n/* the card's rating takes the same metal as the walkout */\n.back .side b{background:linear-gradient(175deg,#FFFFFF 20%,var(--m2,#E6EAF0) 60%,var(--m3,#9AA3B0) 95%);-webkit-background-clip:text;background-clip:text;color:transparent}\n.card.gold .back .side b{--m2:#F1C56A;--m3:#9A6A24}\n.card.icon .back .side b{--m2:#FF7088;--m3:#A3122C}\n/* finish on the back: a lit 1px edge and a fine grain */\n.back::before{content:\"\";position:absolute;inset:0;z-index:8;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(160deg,rgba(255,255,255,.4),rgba(255,255,255,.06) 30%,rgba(255,255,255,.04) 70%,rgba(224,25,58,.45));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}\n.back .grain{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.08;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n/* the card in flight: laid out once at its final size, moved only by transform */\n.card.up{transform-origin:0 0;will-change:transform}\n";
  const root = h => { const r = h.attachShadow({mode: 'open'}), st = document.createElement('style'); st.textContent = STYLES; r.appendChild(st); return r; };
  const deckRoot = root(HOST), DECK = document.createElement('div'); DECK.className = 'deck'; DECK.id = 'deck'; deckRoot.appendChild(DECK);
  const stageHost = document.createElement('div'); stageHost.id = 'pcStage'; document.body.appendChild(stageHost);
  const STAGE = root(stageHost), ui = document.createElement('div');
  ui.innerHTML = '<div class="scrim" id="scrim"></div><button class="close" id="close" type="button" aria-label="Cerrar">\u2715</button><div class="tip" id="tip">Toca la carta para darla vuelta \u00b7 toca afuera para volver</div>';
  while (ui.firstChild) STAGE.appendChild(ui.firstChild);
  /* while a card is open the page underneath doesn't scroll (smooth scroll included) */
  const lock = on => { document.documentElement.style.overflow = on ? 'hidden' : ''; document.documentElement.classList.toggle('pc-open', on); try { on ? window.__lenis && window.__lenis.stop() : window.__lenis && window.__lenis.start(); } catch (e) {} };

  const SK = ['RIT', 'TIR', 'PAS', 'REG', 'DEF', 'FIS'], SKN = {RIT: 'Ritmo', TIR: 'Tiro', PAS: 'Pase', REG: 'Regate', DEF: 'Defensa', FIS: 'Físico'};
  const PN = {ARQ: 'Arquero', DEF: 'Defensa', LAT: 'Lateral', MED: 'Mediocampista', DEL: 'Delantero'};
  const PL = [['CP8','ARQ','cp8',[88,78,90,84,98,96],'Reacciona tan tarde que todavía está atajando el partido pasado.',68,40],['Pancho','DEF','pancho',[85,78,88,82,95,94],'Sale jugando y el equipo reza.',55,40],['Piperfecto','DEF','piperfecto',[99,99,99,99,99,99],'Como jugador un muro, como DT un papel.',61,40],['7 Pulmones','LAT','7pulmones',[94,82,89,86,85,95],'Tiene más lesiones que finales.',35,45],['Vicho','LAT','vicho',[88,75,84,83,84,96],'Sube y baja por la banda como si la cancha fuera un ascensor y él el único botón.',50,40],['Capi','MED','capi',[85,88,95,94,84,90],'Capitán, usted no marca… deja huellas.',47,45],['Paul Walker','MED','paulwalker',[92,76,88,85,82,87],'Centra, corre, mete… pero definir no está en el pack.',62,40],['Rigoat','MED','rigoat',[82,89,93,88,78,86],'Toca de primera… y se queda sin aire de segunda.',36,40],['Matucrack','DEL','matucrack',[96,96,89,94,70,95],'Se llama Matucrack y la verdad… no miente.',47,45],['Rey','DEL','rey',[92,95,85,91,60,93],'Te insulta 90 minutos… y te vacuna en uno.',66,40],['Wladimilf','DEL','wladimilf',[95,94,88,92,65,94],'Con ese porte debería hacer goles… pero hace sombra.',22,35]];
  const P = PL.map(([n, pos, img, st, q, fx, fy]) => ({n, pos, img, st, q, fx, fy, ovr: Math.round(st.reduce((a, b) => a + b, 0) / 6)}));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const fs = (p, max, k) => Math.min(max, k / p.n.length).toFixed(1) + 'cqw';
  DECK.innerHTML = P.map((p, i) => `<div class="slot"><div class="card${p.ovr >= 95 ? ' icon' : p.ovr >= 88 ? ' gold' : ''}" data-i="${i}" data-fx="${p.fx}" data-fy="${p.fy}" tabindex="0" role="button" aria-label="${esc(p.n)}, ${PN[p.pos]}, ${p.ovr}. Abrir carta">
    <div class="rot">
      <div class="face front"><div class="ph"><img src="img/${p.img}.jpg?v=6" alt="" decoding="async" draggable="false"></div>
        <img class="crest" src="img/escudo-hd.png" alt=""><div class="rt"><b>${p.ovr}</b><span>${p.pos}</span></div>
        <h3 class="nm" style="--nfs:${fs(p, 16, 124)}">${esc(p.n)}</h3><div class="glare"></div></div>
      <div class="face back"><div class="grain"></div><div class="lines"></div><div class="beam"></div>
        <div class="pl"><img src="img/cut/${p.img}.webp?v=9" alt="" decoding="async" draggable="false"></div>
        <div class="side"><b class="num" data-v="${p.ovr}">${p.ovr}</b><span>${p.pos}</span><hr><img src="img/escudo-hd.png" alt=""></div>
        <div class="bn"><h4 style="--nfsb:${fs(p, 11, 70)}">${esc(p.n)}</h4></div>
        <div class="grid">${[0, 3, 1, 4, 2, 5].map(j => `<div class="s${p.st[j] === Math.max(...p.st) ? ' top' : ''}"><b>${p.st[j]}</b><span>${SK[j]}</span></div>`).join('')}</div>
        <div class="foot">PAYASUTROS · 2026</div><div class="frame"></div><div class="sheen"></div><div class="glare"></div>
        <p class="sr">${SK.map((k, j) => `${SKN[k]} ${p.st[j]}`).join(', ')}. ${esc(p.q)}</p></div>
    </div></div></div>`).join('');

  /* keep each player centred in the crop */
  DECK.querySelectorAll('.ph img').forEach(img => { const c = img.closest('.card'), fx = c.dataset.fx / 100, fy = c.dataset.fy / 100;
    const fit = () => { const ar = img.naturalWidth / img.naturalHeight, box = img.clientWidth / img.clientHeight; if (!ar || !box) return;
      const k = ar / box, f = (v, k) => k > 1 ? Math.min(1, Math.max(0, (v * k - .5) / (k - 1))) : .5;
      img.style.objectPosition = `${(f(fx, k) * 100).toFixed(1)}% ${(f(fy, 1 / k) * 100).toFixed(1)}%`; };
    img.complete ? fit() : img.addEventListener('load', fit, {once: true});
    /* the deck can be built while its section is still hidden (size 0): fit again whenever the card gets its real size */
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(img); });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ═════ spring physics (the same model react-spring / Motion use): every value is pulled to its target by a spring
     and slowed by damping, so movement keeps its momentum, overshoots a little and settles on its own ═════ */
  class Spring {
    constructor(x, k = 170, c = 22, eps = .3) { this.x = x; this.v = 0; this.t = x; this.k = k; this.c = c; this.eps = eps; }
    step(dt) { const a = -this.k * (this.x - this.t) - this.c * this.v; this.v += a * dt; this.x += this.v * dt; }
    get rest() { return Math.abs(this.x - this.t) < this.eps && Math.abs(this.v) < this.eps * 4; }
    snap() { this.x = this.t; this.v = 0; }
  }
  /* a spring as a CSS easing curve (linear()), so the content on the back moves with the same physics; old browsers fall back to a curve */
  const springEase = (k, c) => { const s = new Spring(0, k, c); s.t = 1; const pts = []; for (let i = 0; i <= 90; i++) { pts.push(+s.x.toFixed(4)); for (let j = 0; j < 4; j++) s.step(1 / 240); }
    return {ease: CSS.supports('animation-timing-function', 'linear(0, 1)') ? `linear(${pts.join(',')})` : 'cubic-bezier(.2,1.3,.4,1)', ms: 90 * 4 * 1000 / 240}; };
  const POP = springEase(260, 18), SOFT = springEase(170, 24);

  const scrim = STAGE.getElementById('scrim'), closeBtn = STAGE.getElementById('close'), tip = STAGE.getElementById('tip');
  let F = null;   // the card in focus: {card, slot, springs…}

  function target(rect) {   // where and how big the card sits on the stage
    const vw = innerWidth, vh = innerHeight, w = Math.min(vw * .84, 420, (vh - 150) * 5 / 7);
    return {x: (vw - w) / 2, y: (vh - w * 7 / 5) / 2 - 8, w};
  }
  function open(card) {
    if (F) return;
    const slot = card.parentElement, r = card.getBoundingClientRect(), t = target(r);
    STAGE.appendChild(card); card.classList.add('up'); lock(true);
    /* the card is laid out ONCE, at its final size in the centre; the flight is pure transform (translate + scale), so the
       phone never re-lays out the card's text while it moves — that is what keeps it smooth */
    card.style.left = t.x + 'px'; card.style.top = t.y + 'px'; card.style.width = t.w + 'px'; card.style.height = t.w * 7 / 5 + 'px';
    F = {card, slot, rot: card.querySelector('.rot'), L: t, x: new Spring(r.left, 190, 24), y: new Spring(r.top, 190, 24), w: new Spring(r.width, 190, 24), s: new Spring(1, 210, 22, .002),
      ry: new Spring(0, 130, 17, .2), rx: new Spring(0, 220, 24, .2), rz: new Spring(0, 180, 19, .15), tx: 0, ty: 0, side: 0, revealed: false, closing: false};
    F.x.t = t.x; F.y.t = t.y; F.w.t = t.w; CAR.away(true); paint();
    F.rz.v = r.left + r.width / 2 < innerWidth / 2 ? 260 : -260;   // a small swing towards the centre, like a card thrown on a table
    /* the walkout only belongs to the carousel (choosing a card); from "Ver todas" the card simply turns.
       The scene is built while the card flies; the card then sinks into the light and the walkout starts */
    const f = F;
    if (reduce || CAR.mode() !== 'cf') flipTo(1);
    else {
      WALK.prepare(P[+card.dataset.i]);
      /* fades go on the card, never on .rot: opacity on the 3D element would flatten it (both faces in one plane) */
      setTimeout(() => { if (F !== f || f.closing) return; f.s.t = .8; f.hide = card.animate([{opacity: 1}, {opacity: 0}], {duration: 360, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards'}); }, 430);
      setTimeout(() => { if (F !== f || f.closing) return;
        WALK.start(P[+card.dataset.i], () => { if (F !== f || f.closing) return;
          /* the card spins in, then the presentation waits until the spin has mostly settled so the two never compete */
          f.side = 1; f.revealed = true; f.hide.cancel(); spinIn(f);
          reveal(card, 820); }); }, 800);   // scheduled now (content hidden from the first frame), it plays 820 ms in
    }
    /* behind a walkout the page is a dark stage, not a live blur: no full-screen backdrop-filter to recompute at the hand-off */
    scrim.classList.toggle('stage', !(reduce || CAR.mode() !== 'cf'));
    scrim.classList.add('on'); closeBtn.classList.add('on'); tip.classList.add('on'); card.setAttribute('aria-label', card.getAttribute('aria-label').replace('Abrir carta', 'Dar vuelta'));
    if (reduce) [F.x, F.y, F.w, F.s, F.ry, F.rx, F.rz].forEach(s => s.snap());
    loop();
  }
  /* the spin-in after a walkout: one full turn growing in from slightly larger, landing on its back. The same springs are
     sampled into keyframes and handed to the compositor (Core Animation on iPhone), so nothing on the main thread — the
     walkout leaving, the back being prepared — can make it stutter. The springs are parked at the end state meanwhile. */
  function spinIn(f) {
    const {card, rot, L} = f, ry = new Spring(-180, 130, 17, .2), s = new Spring(1.22, 210, 22, .002), R = [], C = [], h = L.w * 7 / 5;
    ry.t = 180; s.t = 1;
    do { R.push(ry.x); C.push(s.x); for (let i = 0; i < 4; i++) { ry.step(1 / 240); s.step(1 / 240); } } while ((!ry.rest || !s.rest) && R.length < 150);
    R.push(180); C.push(1);
    const per = Math.round(L.w * 3.2), ms = (R.length - 1) * 1000 / 60, o = {duration: ms, easing: 'linear'};
    f.ry.x = f.ry.t = 180; f.ry.v = 0; f.rz.x = f.rz.t = f.rz.v = 0; f.rx.x = f.rx.v = 0; f.s.x = f.s.t = 1; f.s.v = 0; f.tx = f.ty = 0;
    card.classList.add('turned'); paint();
    const sp = {R, C, t0: performance.now(), a: [
      rot.animate(R.map(v => ({transform: `perspective(${per}px) rotateZ(0.00deg) rotateX(0.00deg) rotateY(${v.toFixed(2)}deg)`})), o),
      card.animate(C.map(v => ({transform: `translate3d(${(L.w * (1 - v) / 2).toFixed(2)}px,${(h * (1 - v) / 2).toFixed(2)}px,0) scale(${v.toFixed(4)})`})), o),
      /* which face shows, on the same timeline (Safari doesn't carry backface-visibility down to the faces' own layers) */
      ...[['.front', false], ['.back', true]].map(([s, isBack]) => card.querySelector(s).animate(R.map(v => ({visibility: (Math.cos(v * Math.PI / 180) < 0) === isBack ? 'visible' : 'hidden'})), o))]};
    f.spin = sp; card.animate([{opacity: 0}, {opacity: 1}], {duration: 380, easing: 'ease-out'});
    sp.a[0].finished.then(() => { if (f.spin === sp) { f.spin = null; sp.a.forEach(a => a.cancel()); } }, () => {});
  }
  /* a tap during the spin: pick the springs up where the compositor is, and carry on from there */
  function settleSpin() {
    const sp = F && F.spin; if (!sp) return; F.spin = null;
    const k = Math.min(sp.R.length - 2, Math.max(0, Math.floor((performance.now() - sp.t0) * 60 / 1000)));
    F.ry.x = sp.R[k]; F.ry.v = (sp.R[k + 1] - sp.R[k]) * 60; F.s.x = sp.C[k]; F.s.v = (sp.C[k + 1] - sp.C[k]) * 60;
    sp.a.forEach(a => a.cancel()); paint();
  }
  function flipTo(side) { settleSpin(); F.side = side; F.ry.t = side * 180; F.ry.v += side ? 140 : -140; }
  function close() {
    if (!F || F.closing) return; settleSpin(); F.closing = true; WALK.stop(); if (F.hide) F.hide.cancel(); F.s.t = 1;
    const r = F.slot.getBoundingClientRect(); F.x.t = r.left; F.y.t = r.top; F.w.t = r.width; F.ry.t = 0; F.rx.t = 0; F.side = 0;
    F.rz.v = r.left + r.width / 2 < innerWidth / 2 ? -200 : 200;
    scrim.classList.remove('on'); closeBtn.classList.remove('on'); tip.classList.remove('on');
    if (reduce) [F.x, F.y, F.w, F.s, F.ry, F.rx, F.rz].forEach(s => s.snap());
  }
  function land() {   // back into its slot
    const {card, slot} = F; card.classList.remove('up', 'turned'); ['left', 'top', 'width', 'height', 'transform'].forEach(k => card.style[k] = '');
    card.querySelector('.rot').style.transform = ''; scrim.classList.remove('stage'); slot.appendChild(card); resetBack(card); lock(false); CAR.away(false);
    card.setAttribute('aria-label', card.getAttribute('aria-label').replace('Dar vuelta', 'Abrir carta')); F = null; card.focus({preventScroll: true});
  }
  /* where the card is drawn this frame: the springs describe the rect it should appear in (plus an extra scale `s`
     around its centre); it is reached with translate + scale from the fixed layout L, never by resizing */
  function paint() {
    const {card, L} = F, w = F.w.x, h = w * 7 / 5, s = F.s.x;
    card.style.transform = `translate3d(${(F.x.x + w * (1 - s) / 2 - L.x).toFixed(2)}px,${(F.y.x + h * (1 - s) / 2 - L.y).toFixed(2)}px,0) scale(${(w * s / L.w).toFixed(4)})`;
    const ry = F.ry.x + F.ty, rx = F.rx.x + F.tx;
    F.rot.style.transform = `perspective(${Math.round(L.w * 3.2)}px) rotateZ(${F.rz.x.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    return ry;
  }
  let last = 0, raf = 0;
  function loop() {
    cancelAnimationFrame(raf);
    const tick = now => {
      if (!F) return; const dt = Math.min(.1, last ? (now - last) / 1000 : 1 / 60); last = now;   /* real elapsed time, so a slow frame never turns into slow motion */
      if (F.spin) { raf = requestAnimationFrame(tick); return; }   // the compositor is running the spin-in: leave it alone
      const S = [F.x, F.y, F.w, F.s, F.ry, F.rx, F.rz];
      const n = Math.max(1, Math.ceil(dt * 240)); for (let i = 0; i < n; i++) S.forEach(s => s.step(dt / n));
      const {card} = F, ry = paint();
      const back = Math.cos(ry * Math.PI / 180) < 0; card.classList.toggle('turned', back);   // the face that shows is the one turned towards you
      if (back && !F.revealed) { F.revealed = true; reveal(card); }
      if (!back && F.revealed && F.side === 0) { F.revealed = false; }
      if (F.closing && S.every(s => s.rest)) { S.forEach(s => s.snap()); last = 0; return land(); }
      raf = requestAnimationFrame(tick);
    };
    last = 0; raf = requestAnimationFrame(tick);
  }
  /* the back is built like a presentation: the light comes on, the player rises into it, the rating lands (carried by the
     particles when WebGL is there), position and crest follow, the name opens from the centre, the stats arrive in pairs
     with a glow, the frame closes and a shine crosses the card. With particles everything waits for the number to land. */
  function reveal(card, base = 0) {
    const b = card.querySelector('.back'); resetBack(card); if (reduce) return;
    const d = null, q = s => b.querySelector(s), OUT = 'cubic-bezier(.16,1,.3,1)';
    const T = d ? {beam: 1300, lines: 1400, pl: 1750, ov: 2290, side: 2380, nm: 2480, grid: 2650, frame: 2950, foot: 3050, sheen: 3250}
                : {beam: 0, lines: 100, pl: 180, ov: 520, side: 700, nm: 820, grid: 1100, frame: 1400, foot: 1650, sheen: 1750};
    for (const k in T) T[k] += base;
    const A = (el, kf, o) => el && el.animate(kf, Object.assign({fill: 'both'}, o));
    
    A(q('.beam'), [{opacity: 0, transform: 'scale(.4)'}, {opacity: 1, transform: 'none'}], {duration: 900, delay: T.beam, easing: OUT});
    A(q('.lines'), [{opacity: 0}, {opacity: .5}], {duration: 1200, delay: T.lines});
    A(q('.pl'), [{opacity: 0, transform: 'translate3d(0,14cqw,0) scale(.92)'}, {opacity: 1, transform: 'translate3d(0,0,0) scale(1)'}], {duration: 1000, delay: T.pl, easing: OUT});
    A(q('.side b'), d ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, transform: 'translateY(-6cqw) scale(1.4)'}, {opacity: 1, transform: 'none'}], d ? {duration: 380, delay: T.ov, easing: 'ease-out'} : {duration: POP.ms * .6, delay: T.ov, easing: POP.ease});
    [...b.querySelectorAll('.side span,.side hr,.side img')].forEach((el, i) => A(el, [{opacity: 0, transform: 'translateY(2cqw)'}, {opacity: 1, transform: 'none'}], {duration: 600, delay: T.side + i * 70, easing: OUT}));
    A(q('.bn h4'), [{opacity: 0, transform: 'scale(1.18)'}, {opacity: 1, transform: 'scale(1)'}], {duration: 900, delay: T.nm, easing: OUT});
    A(q('.bn'), [{transform: 'scaleX(.3)', opacity: 0}, {transform: 'scaleX(1)', opacity: 1}], {duration: 900, delay: T.nm, easing: OUT});
    [...b.querySelectorAll('.s')].forEach((s, i) => { const t = T.grid + Math.floor(i / 2) * 120 + (i % 2) * 50;
      A(s, [{opacity: 0, transform: `translateX(${i % 2 ? '' : '-'}4cqw)`}, {opacity: 1, transform: 'none'}], {duration: 700, delay: t, easing: OUT});
      A(s.querySelector('b'), [{transform: 'scale(1.35)'}, {transform: 'scale(1)'}], {duration: 600, delay: t + 40, easing: POP.ease}); });
    A(q('.grid'), [{opacity: 0}, {opacity: 1}], {duration: 10, delay: T.grid - 10});
    A(q('.frame'), [{opacity: 0, transform: 'scale(1.04)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: T.frame, easing: OUT});
    A(q('.foot'), [{opacity: 0}, {opacity: 1}], {duration: 600, delay: T.foot});
    A(q('.sheen'), [{transform: 'translate3d(-100%,0,0)'}, {transform: 'translate3d(100%,0,0)'}], {duration: 1300, delay: T.sheen, easing: 'ease-in-out', fill: 'none'});
  }
  function resetBack(card) { card.querySelector('.back').getAnimations({subtree: true}).forEach(a => a.cancel()); card.querySelectorAll('.num').forEach(el => el.textContent = el.dataset.v); }

  /* ═════ WALKOUT v4 — "pop-out" (carousel only). Built and decoded while the card is still flying (prepare); once it
     starts nothing is created, and everything that moves is transform or opacity. Beats: red wipe → the name, letter by
     letter → a red speed trail → the player lands in front of his name (red stripe, one light) → the data → the card.
     A tap anywhere skips to the card. ═════ */
  const WALK = (() => {
    let el = null, timers = [], onEnd = null, ready = null, raf = 0, G = null;
    const E = 'cubic-bezier(.16,1,.3,1)';
    const A = (e, kf, o) => e && e.animate(kf, Object.assign({fill: 'both', easing: E}, o));
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    function stop() { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); raf = 0; onEnd = null; ready = null; scrim.style.visibility = ''; if (el) { el.remove(); el = null; } }
    /* the hand-off: the player gathers towards the centre where the card spins in; everything else fades on its own layer */
    function end(fast) {
      if (!el) return; const cb = onEnd; onEnd = null; timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); raf = 0; const e = el; el = null;
      scrim.style.visibility = '';
      const ms = fast ? 220 : 340, q = s => e.querySelector(s), pl = q('.w-pl');
      const fade = x => x.animate([{opacity: getComputedStyle(x).opacity}, {opacity: 0}], {duration: ms, easing: 'ease-out', fill: 'forwards'});
      const fades = [...e.querySelectorAll('.w-cam > :not(.w-pl), .w-sk, .w-bk')].map(fade);
      const from = getComputedStyle(pl).transform;
      fades.push(pl.animate([{opacity: getComputedStyle(pl).opacity, transform: from === 'none' ? 'none' : from}, {opacity: 0, transform: 'translate3d(0,-14vh,0) scale(.5)'}], {duration: fast ? 220 : 380, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards'}));
      Promise.all(fades.map(a => a.finished)).then(() => { e.style.display = 'none'; setTimeout(() => e.remove(), 2200); }, () => {});
      tip.classList.add('on'); cb && cb();
    }
    /* sizes for this screen: the name fills the width, the player stands on the floor in front of it */
    function layout() {
      const w = innerWidth, h = innerHeight, ph = w < 700, s = el.style, nm = el.querySelector('.w-nm'), no = el.querySelector('.w-no');
      nm.style.fontSize = no.style.fontSize = '100px'; const rg = document.createRange(); rg.selectNodeContents(nm); const nw = rg.getBoundingClientRect().width || 1;
      const fs = Math.min((ph ? .92 : .76) * w / nw * 100, (ph ? .3 : .58) * h), ny = (ph ? .43 : .44) * h - fs * .5;
      nm.style.fontSize = no.style.fontSize = fs.toFixed(1) + 'px';
      const P = ph ? Math.min(h * .56, w * 1.25) : Math.min(h * .92, 900), rs = ph ? Math.min(h * .12, 104) : Math.min(h * .24, 230);
      G = {ph, P, fs, ny, noy: ph ? ny : h * .63, trail: (ph ? [60, 125, 195] : [110, 230, 360]).map(v => v * P / (ph ? 500 : 820)), shift: ph ? Math.round(w * .24) : 70};
      const v = {'--ph': P + 'px', '--pb': (ph ? h * .19 : h * .01) + 'px', '--pdx': (ph ? 12 : w * .02) + 'px', '--ny': ny + 'px', '--noy': G.noy + 'px',
        '--rs': rs + 'px', '--crw': (ph ? 48 : Math.min(84, w * .06)) + 'px', '--dy': (ph ? Math.max(70, h * .09) : h * .2) + 'px', '--sy': h * .3 + 'px',
        '--frw': (ph ? 96 : Math.min(170, w * .118)) + 'px', '--frx': (ph ? -70 : -Math.min(180, w * .125)) + 'px'};
      for (const k in v) s.setProperty(k, v[k]);
    }
    /* build the whole scene, hidden, while the card flies to the centre */
    function prepare(p) {
      stop();
      const src = `img/cut/${esc(p.img)}.webp?v=9`, best = p.st.indexOf(Math.max(...p.st));
      el = document.createElement('div'); el.className = 'wo'; el.setAttribute('aria-hidden', 'true');
      el.style.setProperty('--pimg', `url("${src}")`);
      el.innerHTML = `<div class="w-bk"></div><div class="w-cam">
        <div class="w-lz"><i></i><i></i></div><div class="w-fr"></div>
        <div class="w-ec e3"></div><div class="w-ec e2"></div><div class="w-ec e1"></div>
        <div class="w-nm">${[...String(p.n)].map(c => `<i>${c === ' ' ? '&nbsp;' : esc(c)}</i>`).join('')}</div><div class="w-no">${esc(p.n)}</div>
        <div class="w-pl"><img src="${src}" alt=""></div>
        <div class="w-dt"><img src="img/escudo-hd.png" alt=""><b>${p.ovr}</b><span>${esc(PN[p.pos])}</span></div>
        <div class="w-st">${SK.map((k, i) => `<div${i === best ? ' class="hi"' : ''}><em>${k}</em><u><s style="width:${p.st[i]}%"></s></u><strong>${p.st[i]}</strong></div>`).join('')}</div>
        <div class="w-ct"></div><div class="w-cl"></div></div><div class="w-sk">Toca para saltar</div>`;
      scrim.after(el); layout();
      ready = Promise.all([...el.querySelectorAll('img')].map(i => i.decode ? i.decode().catch(() => {}) : null));
    }
    function start(p, done) {
      if (!el) prepare(p); onEnd = done;
      const q = s => el.querySelector(s), qa = s => [...el.querySelectorAll(s)];
      el.classList.add('go'); tip.classList.remove('on');
      el.addEventListener('pointerup', e => { e.stopPropagation(); end(true); });
      A(el, [{opacity: 0}, {opacity: 1}], {duration: 200, easing: 'linear'});
      at(240, () => { scrim.style.visibility = 'hidden'; });   // the page's blur is fully covered: stop paying for it
      const r = 'rotate(18deg)';
      /* 1 · the wipe: a red slab with a white edge crosses the screen */
      const wipe = {duration: 640, delay: 40, easing: 'cubic-bezier(.65,0,.25,1)'};
      A(q('.w-ct'), [{transform: `translate3d(-130vw,0,0) ${r}`}, {transform: `translate3d(150vw,0,0) ${r}`}], wipe);
      A(q('.w-cl'), [{transform: `translate3d(-56vw,0,0) ${r}`}, {transform: `translate3d(224vw,0,0) ${r}`}], wipe);
      /* 2 · the name rises letter by letter out of a mask */
      qa('.w-nm i').forEach((l, i) => A(l, [{transform: 'translate3d(0,112%,0)'}, {transform: 'translate3d(0,0,0)'}], {duration: 780, delay: 330 + i * 45}));
      A(q('.w-sk'), [{opacity: 0}, {opacity: 1}], {duration: 400, delay: 700});
      /* 3 · the speed trail: three red silhouettes arrive from the right and brake behind the name */
      const ec = [q('.w-ec.e1'), q('.w-ec.e2'), q('.w-ec.e3')], far = innerWidth * .7;
      ec.forEach((e, i) => { const d = G.trail[i];
        A(e, [{opacity: 0, transform: `translate3d(${far}px,0,0)`}, {opacity: 1, transform: `translate3d(${d}px,0,0)`, offset: .9}, {opacity: 1, transform: `translate3d(${d}px,0,0)`}], {duration: 520, delay: 930 + i * 60}); });
      /* 4 · pop-out: the trail closes into the player, in front of his name; the stripe slides in and the light comes on */
      ec.forEach((e, i) => A(e, [{opacity: 1, transform: `translate3d(${G.trail[i]}px,0,0)`}, {opacity: 0, transform: 'translate3d(0,0,0)'}], {duration: 520, delay: 1380 + i * 40, fill: 'forwards'}));
      A(q('.w-pl'), [{opacity: 0, transform: `translate3d(${G.trail[0]}px,0,0)`}, {opacity: 1, transform: 'translate3d(0,0,0)'}], {duration: 700, delay: 1360});
      A(q('.w-fr'), [{transform: `translate3d(-130vw,0,0) ${r}`}, {transform: `translate3d(0,0,0) ${r}`}], {duration: 820, delay: 1320});
      A(q('.w-lz'), [{opacity: 0}, {opacity: .9, offset: .15}, {opacity: .2, offset: .3}, {opacity: 1, offset: .55}, {opacity: 1}], {duration: 700, delay: 1420, easing: 'linear'});
      A(q('.w-cam'), [{transform: 'scale(1)'}, {transform: 'scale(1.04)'}], {duration: 2300, delay: 1360, easing: 'cubic-bezier(.3,0,.3,1)'});
      /* 5 · the data: the name steps back into an outline, the crest and the rating come in, the rating counts up, the bars fill */
      const dy = G.noy - G.ny;
      A(q('.w-nm'), [{opacity: 1, transform: 'translate3d(0,0,0)'}, {opacity: 0, transform: `translate3d(0,${dy * .12}px,0)`}], {duration: 300, delay: 2150, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards'});
      A(q('.w-no'), [{opacity: 0, transform: 'translate3d(0,6vh,0)'}, {opacity: 1, transform: 'translate3d(0,0,0)'}], {duration: 900, delay: 2380});
      A(q('.w-fr'), [{transform: `translate3d(0,0,0) ${r}`}, {transform: `translate3d(${G.shift}px,0,0) ${r}`}], {duration: 800, delay: 2150, fill: 'forwards'});
      A(q('.w-sk'), [{opacity: 1}, {opacity: 0}], {duration: 300, delay: 2150, fill: 'forwards'});
      const [cr, rt, ps] = qa('.w-dt > *');
      A(cr, [{opacity: 0, transform: 'translate3d(0,-16px,0)'}, {opacity: 1, transform: 'translate3d(0,0,0)'}], {duration: 600, delay: 2160});
      A(rt, [{opacity: 0, transform: 'translate3d(0,24%,0)'}, {opacity: 1, transform: 'translate3d(0,0,0)'}], {duration: 700, delay: 2230});
      A(ps, [{opacity: 0, transform: 'translate3d(-14px,0,0)'}, {opacity: 1, transform: 'translate3d(0,0,0)'}], {duration: 600, delay: 2340});
      at(2230, () => { const t0 = performance.now(), n = p.ovr; rt.textContent = '0';
        const tick = now => { const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3); rt.textContent = Math.round(n * e); if (k < 1 && el) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); });
      qa('.w-st > div').forEach((row, i) => { const d = 2300 + i * 55;
        A(row, [{opacity: 0, transform: 'translate3d(24px,0,0)'}, {opacity: 1, transform: 'translate3d(0,0,0)'}], {duration: 600, delay: d});
        A(row.querySelector('s'), [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {duration: 900, delay: d + 80}); });
      /* 6 · the card */
      at(3500, () => end(false));
    }
    return {prepare, start, stop, ready: () => ready, active: () => !!el};
  })();

  /* ═════ two views of the squad: a 3D carousel you swipe through (the default) and the whole squad at once.
     The carousel moves on the same spring physics as the cards: it keeps a swipe's momentum and settles on a card. ═════ */
  const CAR = (() => {
    const deck = DECK, slots = [...deck.querySelectorAll('.slot')], N = slots.length;
    const START = Math.max(0, P.findIndex(p => p.n === 'Capi'));
    const chev = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    const bar = document.createElement('div'); bar.className = 'bar';
    bar.innerHTML = '<div class="seg" role="group" aria-label="Vista del plantel"><span class="pill" aria-hidden="true"></span><button type="button" data-m="cf" aria-pressed="true">Carrusel</button><button type="button" data-m="grid" aria-pressed="false">Ver todas</button></div>';
    const nav = document.createElement('div'); nav.className = 'cnav';
    nav.innerHTML = `<div class="crow"><button type="button" class="arw" data-d="-1" aria-label="Carta anterior">${chev('m15 5-7 7 7 7')}</button><span class="cnt" aria-live="polite"></span><button type="button" class="arw" data-d="1" aria-label="Carta siguiente">${chev('m9 5 7 7-7 7')}</button></div>
      <div class="dots">${slots.map((_, i) => `<button type="button" data-i="${i}" aria-label="${esc(P[i].n)}"></button>`).join('')}</div><p class="hint">Desliza para elegir · toca la del centro para abrirla</p>`;
    deck.before(bar); deck.after(nav);
    const btns = [...bar.querySelectorAll('button')], pill = bar.querySelector('.pill'), cnt = nav.querySelector('.cnt'), dots = [...nav.querySelectorAll('.dots button')];
    const Pos = new Spring(START, 150, 24, .002); let mode = 'cf', current = START, raf = 0, drag = null, moved = 0;
    const norm = d => ((d + N / 2) % N + N) % N - N / 2;
    const W = () => slots[0].offsetWidth || 260, unit = () => W() * .7;
    function layout() {
      const w = W();
      slots.forEach((s, i) => { const d = norm(i - Pos.x), a = Math.abs(d);
        const x = Math.sign(d) * (Math.min(a, 1) * w * .7 + Math.max(a - 1, 0) * w * .36);
        s.style.transform = `translate3d(${x.toFixed(1)}px,0,${(-a * w * .5).toFixed(1)}px) rotateY(${Math.max(-50, Math.min(50, -d * 36)).toFixed(2)}deg) scale(${(1 - Math.min(a, 3) * .05).toFixed(4)})`;
        s.style.opacity = a > 3.4 ? 0 : 1; s.style.zIndex = 100 - Math.round(a * 10); s.style.pointerEvents = a > 2.6 ? 'none' : '';
        s.style.setProperty('--dim', (Math.min(a, 3) * .2).toFixed(3)); });
      const c = ((Math.round(Pos.x) % N) + N) % N;
      if (c !== current || !cnt.textContent) { current = c; cnt.innerHTML = `<b>${String(c + 1).padStart(2, '0')}</b> / ${N}`; dots.forEach((b, i) => b.classList.toggle('on', i === c));
        slots.forEach((s, i) => s.querySelector('.card').setAttribute('tabindex', i === c ? '0' : '-1')); }
    }
    function run() { if (raf) return; let lt = 0;
      const tick = now => { const dt = Math.min(.1, lt ? (now - lt) / 1000 : 1 / 60); lt = now; const n = Math.max(1, Math.ceil(dt * 240)); for (let i = 0; i < n; i++) Pos.step(dt / n);
        layout(); if (!Pos.rest || drag) raf = requestAnimationFrame(tick); else { Pos.snap(); layout(); raf = 0; } };
      raf = requestAnimationFrame(tick); }
    const go = t => { Pos.t = t; if (reduce) Pos.snap(), layout(); else run(); };
    const goIdx = i => go(Math.round(Pos.t) + norm(i - Math.round(Pos.t)));
    nav.querySelectorAll('.arw').forEach(b => b.addEventListener('click', () => go(Math.round(Pos.t) + +b.dataset.d)));
    dots.forEach(b => b.addEventListener('click', () => goIdx(+b.dataset.i)));
    deck.addEventListener('keydown', e => { if (mode !== 'cf' || F) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(Pos.t) + (e.key === 'ArrowRight' ? 1 : -1));
      setTimeout(() => slots[current].querySelector('.card').focus({preventScroll: true}), 0); } });
    /* swipe with inertia. The gesture is read first: sideways moves the carousel, up/down is left to the page (scroll),
       so the two never mix. A quick flick travels further, then snaps to a card. */
    deck.addEventListener('pointerdown', e => { if (mode !== 'cf' || F || e.button > 0) return; drag = {x: e.clientX, y: e.clientY, p: Pos.x, lx: e.clientX, lt: performance.now(), v: 0, axis: null, ox: 0}; moved = 0; });
    addEventListener('pointermove', e => { if (!drag) return; const now = performance.now(), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.axis) { if (Math.hypot(dx, dy) < 9) return; drag.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y'; if (drag.axis === 'y') { drag = null; return; } drag.ox = dx; }
      moved = Math.max(moved, Math.abs(dx));
      drag.v = .75 * drag.v + .25 * ((e.clientX - drag.lx) / Math.max(1, now - drag.lt)); drag.lx = e.clientX; drag.lt = now;
      Pos.x = drag.p - (dx - drag.ox) / unit(); Pos.v = 0; Pos.t = Pos.x; run(); }, {passive: true});
    const release = () => { if (!drag) return; const d = drag; drag = null; if (d.axis !== 'x') return;
      const v = performance.now() - d.lt > 90 ? 0 : d.v; go(Math.round(Pos.x - Math.max(-2.5, Math.min(2.5, v * 200 / unit())))); };
    addEventListener('pointerup', release); addEventListener('pointercancel', release);
    /* trackpads and mice: a sideways scroll moves one card at a time */
    let wAcc = 0, wLock = 0;
    deck.addEventListener('wheel', e => { if (mode !== 'cf' || F || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault();
      const now = performance.now(); if (now < wLock) return; wAcc += e.deltaX; if (Math.abs(wAcc) > 40) { go(Math.round(Pos.t) + Math.sign(wAcc)); wAcc = 0; wLock = now + 320; } }, {passive: false});
    /* the view switch: the cards come back in with a small stagger */
    function setMode(m, intro = true) {
      mode = m; deck.classList.toggle('cf', m === 'cf'); nav.hidden = m !== 'cf';
      btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); const on = btns.find(b => b.dataset.m === m);
      pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 4}px)`;
      try { localStorage.setItem('pc-view', m); } catch (e) {}
      if (m === 'cf') { cnt.textContent = ''; layout(); if (intro && !reduce) { Pos.x = Pos.t - 4; run(); } }
      else { slots.forEach(s => { ['transform', 'opacity', 'z-index', 'pointer-events', '--dim'].forEach(k => s.style.removeProperty(k)); s.querySelector('.card').setAttribute('tabindex', '0'); });
        if (intro && !reduce) slots.forEach((s, i) => s.querySelector('.card').animate([{opacity: 0, transform: 'translateY(6cqw) scale(.94)'}, {opacity: 1, transform: 'none'}], {duration: POP.ms * .6, delay: i * 35, easing: POP.ease, fill: 'backwards'})); }
    }
    btns.forEach(b => b.addEventListener('click', () => { if (b.dataset.m !== mode && !F) setMode(b.dataset.m); }));
    let saved = 'cf'; try { saved = localStorage.getItem('pc-view') === 'grid' ? 'grid' : 'cf'; } catch (e) {}
    setMode(saved, false);
    requestAnimationFrame(() => setMode(mode, false));   // the pill measures its buttons once the fonts are laid out
    if (document.fonts) document.fonts.ready.then(() => setMode(mode, false));
    /* the site loads Plantel hidden (another screen is showing): measured then, the pill is 0 wide and the selected label
       (dark text) disappears. Re-measure whenever the switch gets its real size — no animation, it's just placing it. */
    if ('ResizeObserver' in window) new ResizeObserver(() => { const on = btns.find(b => b.dataset.m === mode); if (!on || !on.offsetWidth) return;
      const tr = pill.style.transition; pill.style.transition = 'none'; pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 4}px)`; void pill.offsetWidth; pill.style.transition = tr; }).observe(bar);
    /* the first time the carousel comes into view the cards fan in */
    if (!reduce && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); if (mode === 'cf') { Pos.x = Pos.t - 5; run(); } } }, {threshold: .3}); io.observe(deck); }
    addEventListener('resize', () => { if (mode === 'cf') layout(); });
    /* a tap in the carousel: on a side card it brings that card to the centre; on the centre card it opens it */
    return {mode: () => mode, away(on) { nav.classList.toggle('away', on); }, taps(card) { if (mode !== 'cf') return false; if (moved > 6) return true; const i = slots.indexOf(card.parentElement); if (i !== current) { goIdx(i); return true; } return false; }};
  })();

  /* input: tap a card to open it; tap the open card to turn it; drag over it to tilt; tap outside, ✕ or Esc to send it back */
  /* a card only opens on a clean tap: the finger barely moved, it was short, and the page didn't scroll in between.
     The browser's own "click" is used, which it doesn't send after a scroll gesture. */
  DECK.querySelectorAll('.card').forEach(card => {
    let down = null, moved = false, tapOK = false;
    card.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY, performance.now(), scrollY]; moved = false; tapOK = false; if (F && F.card === card) card.setPointerCapture(e.pointerId); });
    card.addEventListener('pointermove', e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 10) moved = true;
      if (!F || F.card !== card || F.closing) return;
      if (e.pointerType !== 'mouse' && !down) return;
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      F.ty = Math.max(-.6, Math.min(.6, x)) * 22 * (F.side ? -1 : 1); F.tx = Math.max(-.6, Math.min(.6, -y)) * 16;
      card.style.setProperty('--gx', (x + .5) * 100 + '%'); card.style.setProperty('--gy', (y + .5) * 100 + '%'); card.style.setProperty('--go', 1); });
    const untilt = () => { if (F && F.card === card) { F.tx = F.ty = 0; card.style.setProperty('--go', 0); } };
    card.addEventListener('pointerleave', untilt);
    card.addEventListener('pointerup', e => { const d = down; down = null; if (e.pointerType !== 'mouse') untilt();
      tapOK = !!d && !moved && performance.now() - d[2] < 550 && Math.abs(scrollY - d[3]) < 3;
      if (F && F.card === card && !F.closing && tapOK) flipTo(F.side ? 0 : 1); });
    card.addEventListener('click', () => { if (F || !tapOK) return; tapOK = false; if (!CAR.taps(card)) open(card); });
    card.addEventListener('pointercancel', () => { down = null; moved = true; tapOK = false; untilt(); });
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!F) open(card); else if (F.card === card) flipTo(F.side ? 0 : 1); } });
  });
  scrim.addEventListener('click', close); closeBtn.addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  /* the phone's back button (or swipe-back) while a card is up: the screen changes underneath, so the card is put away
     at once instead of flying to a slot that is no longer showing — and the page isn't left locked */
  addEventListener('popstate', () => { if (!F) return; close(); if (F) [F.x, F.y, F.w, F.s, F.ry, F.rx, F.rz].forEach(s => s.snap()); });
  addEventListener('resize', () => { if (F && !F.closing) { const t = target(); F.x.t = t.x; F.y.t = t.y; F.w.t = t.w; } });   // the layout L stays; scale covers the difference

})();
