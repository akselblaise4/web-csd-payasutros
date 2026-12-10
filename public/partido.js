/* GENERATED from partido.html by build-partido.js — edit the prototype, then rebuild. */
(() => {
const STYLES = "\n/* v7 — the page works out the next match by itself (Liga B or Liga Potrero) and everything follows from it: crests, table,\n   venue, pitch, length, the road, the weather, the calendar. It also knows the moment: before, match day, live, finished.\n   Type: two families × two weights, sentence-case labels. Motion: enter ease-out (.23,1,.32,1), move (.77,0,.175,1). */\n:host{--bg:#0A0A0B;--fg:#F2EEE8;--mute:#8E8882;--dim:#5E5A55;--red:#E0193A;--ok:#3DD68C;--draw:#E8B54A;--loss:#FF4D5E;--line:rgba(255,255,255,.1);--line2:rgba(255,255,255,.18);\n  --fc:\"Barlow Condensed\",\"Arial Narrow\",sans-serif;--fb:\"Inter Tight\",system-ui,-apple-system,sans-serif;\n  --out:cubic-bezier(.23,1,.32,1);--io:cubic-bezier(.77,0,.175,1)}\n*{box-sizing:border-box}\n:host{display:block;color:var(--fg);font:500 15px/1.5 var(--fb);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}\nbutton,a{font:inherit;color:inherit;touch-action:manipulation}\n:focus-visible{outline:2px solid #fff;outline-offset:3px;border-radius:8px}\nh1,h2,h3{text-wrap:balance}p{text-wrap:pretty}\n.tn{font-variant-numeric:tabular-nums}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.lab{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;color:var(--mute)}\n.lab::before{content:\"\";width:18px;height:2px;border-radius:1px;background:var(--red)}\n\n.top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 24px;margin-bottom:22px}\n.comp b{display:block;font:800 clamp(30px,3.4vw,44px)/.9 var(--fc);text-transform:uppercase;letter-spacing:-.005em}\n.comp span{display:block;margin-top:8px;font-size:15px;color:var(--mute)}\n.comp span em{font-style:normal;color:var(--fg);font-weight:600}\n.upd{font-size:12.5px;color:var(--dim);padding-bottom:3px}\n\n/* ═════ WHO ═════ */\n.ph{position:relative;margin:0;height:clamp(460px,46vw,620px);border-radius:24px;overflow:hidden;background:#111;isolation:isolate}\n.ph .im{position:absolute;inset:-7% 0 -7% 30%;will-change:transform;-webkit-mask:linear-gradient(90deg,transparent,#000 38%);mask:linear-gradient(90deg,transparent,#000 38%)}\n.ph .im img{width:100%;height:100%;object-fit:cover;object-position:50% 47%;filter:grayscale(1) contrast(1.18) brightness(.86);display:block}\n.ph::after{content:\"\";position:absolute;inset:0;z-index:0;background:linear-gradient(0deg,rgba(10,10,11,.95) 0%,rgba(10,10,11,.55) 28%,rgba(10,10,11,0) 58%);pointer-events:none}\n.tags{position:absolute;z-index:2;top:20px;left:22px;display:flex;gap:8px}\n.tag{display:inline-flex;align-items:center;height:32px;padding:1px 12px 0;border-radius:6px;font:800 17px/1 var(--fc);letter-spacing:.03em;text-transform:uppercase;color:#0A0A0B;background:var(--fg);box-shadow:0 8px 20px -10px rgba(0,0,0,.7)}\n.tag.hot{color:#fff;background:var(--red)}\n.vsb{position:absolute;z-index:2;left:0;right:0;bottom:0;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:end;gap:24px;padding:0 36px 34px}\n.tm{display:flex;align-items:center;gap:18px;min-width:0}\n.tm.r{flex-direction:row-reverse;text-align:right}\n.tm .c{width:84px;height:84px;flex:none;display:grid;place-items:center;transition:transform .3s var(--out)}\n.tm .c img{width:100%;height:100%;object-fit:contain;border-radius:18%;filter:drop-shadow(0 10px 20px rgba(0,0,0,.6))}\n.c b,.mono{font:800 30px var(--fc);color:var(--mute)}\n@media (hover:hover) and (pointer:fine){.tm:hover .c{transform:translateY(-3px)}}\n.tm .nm{min-width:0}\n.tm .side{display:block;font-size:13px;font-weight:600;color:rgba(242,238,232,.62)}\n.tm h2{margin:calc(4px - .1em) 0 -.1em;font:800 clamp(34px,4.2vw,58px)/.86 var(--fc);text-transform:uppercase;overflow:hidden;padding:.1em 0 .15em;white-space:nowrap}   /* the mask (for the letters rising in) gets room for accents and the last line, so nothing is shaved off */\n.tm h2 .wd{display:inline-block;white-space:nowrap}.tm h2 .ch{display:inline-block}\n.tm .nm small{display:block;margin-top:8px;font-size:13px;color:rgba(242,238,232,.7)}\n.vsb.solo{grid-template-columns:1fr}.vsb.solo .tm h2{white-space:normal;max-width:16ch}\n.vs{align-self:center;margin-bottom:10px;font:800 clamp(40px,5vw,72px)/.8 var(--fc);color:var(--red);letter-spacing:.02em}\n\n/* ═════ SEASON OVER · v10: the season as a rank-up. Hero = the division emblem turning into the next one (Liga B),\n   then the cup medal with the final on video (Liga Potrero), the goal difference as a line, the scorers on a podium.\n   Art = the club's \"rango esports\" crystal emblems and medals. Only transform and opacity move. ═════ */\n.rs{position:relative}\n.rs .wd{display:inline-block;white-space:nowrap;overflow:hidden;vertical-align:top;padding:0 .02em}\n.rs .ch{display:inline-block}\n.rs .tk{display:grid;justify-items:center}.rs .tk>span{grid-area:1/1}\n.rs-kn .tk{justify-items:start}\n.rs .mono{font:800 15px var(--fc);color:var(--mute)}\n.rs-sec{margin-top:clamp(64px,9vw,120px)}\n.rs-sec>header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 20px;margin-bottom:clamp(22px,3vw,36px)}\n\n/* hero: the team photo fades into black; the emblem stands on its lower edge, the headline under it */\n.rs-hero{position:relative;text-align:center}\n.rs-ph{position:relative;margin:0;height:clamp(330px,46vw,620px);overflow:hidden;\n  -webkit-mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent),linear-gradient(180deg,#000 50%,transparent 94%);-webkit-mask-composite:source-in;\n  mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent),linear-gradient(180deg,#000 50%,transparent 94%);mask-composite:intersect}\n.rs-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 34%;transform-origin:50% 30%}\n.rs-ph::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 28%,rgba(0,0,0,.45) 70%)}\n.rs-up{position:relative;display:grid;justify-items:center;margin-top:clamp(-270px,-18vw,-130px)}\n.rs-st{position:relative;display:grid;place-items:center;width:clamp(170px,22vw,310px);aspect-ratio:1}\n.rs-st>*{grid-area:1/1}\n.rs-em{width:100%;height:100%;display:grid;place-items:center;transform-origin:50% 50%}\n.rs-em .wing{transform-box:view-box;transform-origin:60px 66px}\n.rs-em svg{width:100%;height:100%;overflow:visible}\n.rs-shd{align-self:end;width:64%;height:14%;margin-bottom:-2%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.7),rgba(0,0,0,0));pointer-events:none}\n.rs-ring,.rs-wave{width:82%;aspect-ratio:1;border-radius:50%;pointer-events:none}\n.rs-ring{border:1px solid rgba(255,255,255,.14)}\n.rs-wave{border:2px solid var(--red);opacity:0}\n.rs-fl{width:62%;aspect-ratio:1;border-radius:50%;background:#fff;opacity:0;pointer-events:none}\n.rs-sp{width:100%;height:100%;pointer-events:none}\n.rs-sp i{position:absolute;left:50%;top:50%;width:2px;height:16px;margin:-8px 0 0 -1px;border-radius:1px;background:#fff;opacity:0}\n.rs-sp i:nth-child(3n){background:var(--red)}\n.rs-dial{width:100%;height:100%;overflow:visible;pointer-events:none}.rs-dial line{stroke:rgba(255,255,255,.16);stroke-width:1;vector-effect:non-scaling-stroke}.rs-dial line.mj{stroke:rgba(255,255,255,.42)}\n.rs-tag{margin-top:clamp(12px,1.4vw,18px);padding:6px 11px 5px;border-radius:4px;background:var(--red);color:#fff;font:800 clamp(15px,1.3vw,18px)/1 var(--fc);text-transform:uppercase}\n.rs-tag.dn{background:#3A3836}\n.rs-tier{--fs:clamp(19px,1.9vw,26px);display:flex;align-items:flex-start;justify-content:center;gap:14px;margin-top:12px}\n.rs-tier .fr,.rs-tier .to{position:relative;display:grid;justify-items:center;gap:5px}\n.rs-tier b{font:800 var(--fs)/1 var(--fc);text-transform:uppercase}\n.rs-tier small{font-size:11.5px;line-height:1;color:var(--mute);white-space:nowrap}\n.rs-tier .tr{position:relative;width:clamp(64px,8vw,120px);height:var(--fs);overflow:hidden}\n.rs-tier .tr::before,.rs-tier .tr i{content:\"\";position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;border-radius:1px;background:rgba(255,255,255,.16)}\n.rs-tier .tr i{background:var(--red);transform-origin:0 50%;transform:scaleX(0)}\n.rs-tier .chv{position:absolute;left:0;top:50%;width:30px;height:10px;margin-top:-5px;opacity:0}\n.rs-tier .chv svg,.rs-tier .upc svg{display:block;width:100%;height:100%;overflow:visible;fill:none;stroke-linecap:round;stroke-linejoin:round}\n.rs-tier .chv path{stroke:#fff;stroke-width:2.4}\n.rs-tier .nm{display:grid}.rs-tier .nm>b{grid-area:1/1}.rs-tier .nm>b:first-child{color:var(--dim)}.rs-tier .lit{color:var(--red);opacity:0}\n.rs-tier .upc{position:absolute;left:100%;top:calc(var(--fs) * .5 - 10px);width:16px;height:18px;margin-left:9px;opacity:0}\n.rs-tier .upc path{stroke:var(--red);stroke-width:3}\n.rs-h{margin:clamp(18px,2.4vw,30px) 0 0;font:800 clamp(62px,13.4vw,176px)/.84 var(--fc);text-transform:uppercase;letter-spacing:-.012em}\n.rs-h em{font-style:normal;color:var(--red)}\n.rs-sub{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 0;margin:clamp(20px,2.2vw,28px) auto 0;font-size:clamp(14px,1.25vw,16px);color:var(--mute)}\n.rs-sub>span{display:flex;align-items:center;white-space:nowrap}.rs-sub>span+span::before{content:\"\";width:1px;height:14px;margin:0 14px;background:var(--line2)}\n.rs-sub b{color:var(--fg);font-weight:600}\n\n/* cup: the medal hangs from its ribbon, the way to the final, and the final on video */\n.rs-two{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(40px,6vw,96px);align-items:start}\n.rs-cup .hd{display:grid;grid-template-columns:auto 1fr;gap:clamp(18px,2.4vw,30px);align-items:center}\n.rs-med{width:clamp(86px,9vw,118px);transform-origin:50% 0}\n.rs-med svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 14px 20px rgba(0,0,0,.55))}\n.rs-cup h3{margin:8px 0 0;font:800 clamp(46px,5.4vw,76px)/.86 var(--fc);text-transform:uppercase}\n.rs-cup h3 small{display:block;margin-top:8px;font-size:.42em;line-height:1;color:var(--mute)}\n.rs-way{list-style:none;margin:clamp(24px,3vw,34px) 0 0;padding:0}\n.rs-way li{display:grid;grid-template-columns:5.6em 1fr auto 1fr;align-items:center;gap:12px;padding:14px 0;border-top:1px solid var(--line)}\n.rs-way li:last-child{border-bottom:1px solid var(--line)}\n.rs-way .rs-rd{font-size:13px;color:var(--mute)}\n.rs-way .rs-tm{display:flex;align-items:center;gap:9px;min-width:0;font-weight:600}\n.rs-way .rs-tm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rs-way .rs-tm.rgt{flex-direction:row-reverse;text-align:right}\n.rs-way .rs-tm.lo{color:var(--mute);font-weight:500}\n.rs-way .cr{flex:none;display:grid;place-items:center;width:26px;height:26px}.rs-way .cr img{width:100%;height:100%;object-fit:contain}\n.rs-way .sc{font:800 26px/1 var(--fc);padding:0 4px}\n.rs-way .sc i{font-style:normal;color:var(--dim);margin:0 4px}\n.rs-way .won{color:var(--red)}\n.rs-vid{position:relative;display:block;margin-top:clamp(22px,2.6vw,30px);aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#141416;text-decoration:none;isolation:isolate}\n.rs-vid img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .7s var(--out)}\n.rs-vid::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.82))}\n.rs-vid .pl{position:absolute;z-index:1;left:50%;top:44%;display:grid;place-items:center;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:#fff;transition:transform .35s var(--out)}\n.rs-vid .pl::before{content:\"\";margin-left:5px;border-left:18px solid #0A0A0B;border-top:11px solid transparent;border-bottom:11px solid transparent}\n.rs-vid .cap{position:absolute;z-index:1;left:18px;right:18px;bottom:14px;display:flex;justify-content:space-between;align-items:baseline;gap:12px}\n.rs-vid .cap b{font:800 clamp(22px,2.2vw,28px)/1 var(--fc);text-transform:uppercase}\n.rs-vid .cap span{font-size:13px;color:rgba(255,255,255,.7)}\n@media (hover:hover){.rs-vid:hover img{transform:scale(1.04)}.rs-vid:hover .pl{transform:scale(1.08)}}\n.rs-vid:active .pl{transform:scale(.94)}\n\n/* the season as a line: goal difference after every game; a red area under it, a dot per game coloured by result */\n.rs-nh{margin:0;font:800 clamp(48px,6.4vw,92px)/.88 var(--fc);text-transform:uppercase}\n.rs-nh .dm{color:#5E5A55}\n.rs-ns{margin:14px 0 0;font-size:clamp(15px,1.3vw,17px);color:var(--mute)}\n.rs-ch{position:relative;margin-top:clamp(14px,1.6vw,20px);height:clamp(230px,26vw,340px);padding:30px clamp(52px,5vw,72px) 8px 0;touch-action:pan-y;cursor:crosshair;-webkit-user-select:none;user-select:none;overflow:hidden}\n.rs-plot{position:relative;height:100%}\n.rs-plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.rs-plot svg.dim .lin{stroke:#4A4643}.rs-plot svg.dim path:first-of-type{opacity:.25}\n.rs-plot .dt.af.af{background:#3A3735}\n.rs-plot .lin{stroke:#F2EEE8;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}\n.rs-zero{position:absolute;left:0;right:calc(-1 * clamp(52px,5vw,72px));height:0;border-top:1px dashed rgba(255,255,255,.18)}\n.rs-zero em{position:absolute;right:0;top:-18px;font:600 11px var(--fb);font-style:normal;color:var(--dim)}\n.rs-dv{position:absolute;top:-30px;bottom:0;width:0;border-left:1px solid var(--line2)}\n.rs-bl{position:absolute;top:-30px;padding-left:10px;font-size:12.5px;color:var(--mute);white-space:nowrap}\n.rs-bl[style*=\"left:0\"]{padding-left:0}\n.rs-plot .dt{position:absolute;width:11px;height:11px;margin:-5.5px 0 0 -5.5px;border-radius:50%;box-shadow:0 0 0 3px var(--bg);transition:transform .45s cubic-bezier(.3,1.7,.5,1)}\n.rs-plot .dt{transition-property:transform,background-color}.rs-plot .dt.won{background:var(--red)}.rs-plot .dt.drw{background:#F2EEE8}.rs-plot .dt.lost{background:#6A6560}\n.rs-plot .dt.on{transform:scale(1.7)}\n.rs-plot.pre .dt{opacity:0}\n.rs-cv{position:absolute;top:-8px;bottom:-8px;left:-60px;width:calc(100% + 140px);background:linear-gradient(90deg,rgba(10,10,11,0),var(--bg) 60px);pointer-events:none}\n.rs-vh{position:absolute;top:-12px;bottom:0;left:0;width:1px;margin-left:-.5px;background:rgba(255,255,255,.4);opacity:0;pointer-events:none;transition:opacity .2s;will-change:transform}\n.rs-pk{position:absolute;left:0;top:0;z-index:2;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;box-shadow:inset 0 0 0 2px #fff;opacity:0;pointer-events:none;transition:opacity .2s;will-change:transform}.rs-pk.on{opacity:1}\n.rs-hp{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;clip-path:inset(50%)}\n.rs-ro .gd .tk{justify-items:end}\n.rs-vh.on{opacity:1}\n.rs-ro{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;min-height:64px;margin-top:clamp(24px,3vw,36px);padding:10px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.rs-ro .tx{grid-column:1/3;min-width:0;font-weight:600;line-height:1.3}.rs-ro.sel .tx{grid-column:auto}\n.rs-ro .tx small{display:block;margin-top:2px;font-weight:500;font-size:12.5px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rs-ro .tx b{margin-right:6px;font:800 24px/1 var(--fc)}.rs-ro .tx b.won{color:var(--red)}\n.rs-ro .cr{display:grid;place-items:center;width:34px;height:34px}.rs-ro .cr img{width:100%;height:100%;object-fit:contain}.rs-ro .cr .mono{font-size:16px}\n.rs-ro .gd{display:grid;justify-items:end;line-height:1}.rs-ro .gd b{font:800 30px/.9 var(--fc);color:var(--red)}.rs-ro .gd small{margin-top:4px;font-size:11.5px;color:var(--mute)}\n.rs-end{position:absolute;left:100%;margin:-.45em 0 0 14px;font:800 clamp(30px,3vw,44px)/.9 var(--fc);color:var(--red)}\n.rs-end.tk{justify-items:start}\n.rs-tip{position:absolute;left:0;top:0;display:none;grid-template-columns:auto 1fr;align-items:center;gap:4px 10px;min-width:176px;padding:10px 12px;border-radius:12px;background:#19191B;border:1px solid var(--line2);box-shadow:0 12px 30px rgba(0,0,0,.5);pointer-events:none;z-index:2}\n.rs-tip.on{display:grid}\n.rs-tip .cr{grid-row:span 2;display:grid;place-items:center;width:30px;height:30px}.rs-tip .cr img{width:100%;height:100%;object-fit:contain}\n.rs-tip b{font:800 24px/1 var(--fc)}.rs-tip b.won{color:var(--red)}\n.rs-tip b small{margin-left:8px;font:600 12.5px var(--fb);color:var(--mute)}\n.rs-tip span{font-size:12.5px;line-height:1.3;color:var(--mute)}\n.rs-hint{margin:16px 0 0;font-size:12.5px;color:var(--dim)}\n\n/* scorers: a podium (2 · 1 · 3) with the club's faceted medals hanging over each step, the rest listed under it */\n.rs-pod{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(8px,1.6vw,20px);align-items:end;max-width:900px;margin:0 auto;--h:clamp(150px,19vw,250px)}\n.rs-pz{display:flex;flex-direction:column;align-items:center;min-width:0;text-align:center}\n.rs-pz.p1{order:2}.rs-pz.p2{order:1}.rs-pz.p3{order:3}\n.rs-md{width:clamp(54px,6.4vw,86px);transform-origin:50% 0}\n.rs-md svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 10px 14px rgba(0,0,0,.5))}\n.rs-pz.p1 .rs-md{width:clamp(64px,7.6vw,104px)}\n.rs-pn{margin-top:12px;max-width:100%;font:800 clamp(20px,2.4vw,34px)/1 var(--fc);text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rs-pf{margin-top:3px;font-size:13px;color:var(--mute)}\n.rs-pst{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:8px;width:100%;margin-top:14px;padding-top:clamp(12px,1.6vw,20px);height:calc(var(--h) * .58);\n  border-radius:12px 12px 0 0;background:linear-gradient(180deg,#1C1B1D,#121113 70%,rgba(18,17,19,0));box-shadow:inset 0 1px 0 rgba(255,255,255,.14);transform-origin:50% 100%}\n.rs-pz.p2 .rs-pst{height:calc(var(--h) * .78)}\n.rs-pz.p1 .rs-pst{height:var(--h);box-shadow:inset 0 3px 0 var(--red)}\n.rs-pc{font:800 clamp(56px,7vw,108px)/.8 var(--fc)}\n.rs-pz.p1 .rs-pc{color:var(--red)}\n.rs-pst small{font-size:12px;line-height:1.35;color:var(--mute)}\n.rs-rest{list-style:none;max-width:900px;margin:clamp(18px,2vw,26px) auto 0;padding:0}\n.rs-rest li{display:grid;grid-template-columns:2.2em 1fr auto;align-items:baseline;gap:10px;padding:13px 4px;border-top:1px solid var(--line)}\n.rs-rest li:last-child{border-bottom:1px solid var(--line)}\n.rs-rk{font:800 20px var(--fc);color:var(--dim)}\n.rs-rn{font-weight:600}\n.rs-rest b{font:800 24px/1 var(--fc)}.rs-rest b small{font:500 13px var(--fb);color:var(--mute)}\n\n@media (prefers-reduced-motion:reduce){.rs-cv{display:none}}\n@media (max-width:900px){\n  .rs-ph{-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent),linear-gradient(180deg,#000 50%,transparent 94%);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent),linear-gradient(180deg,#000 50%,transparent 94%)}\n  .rs-two{grid-template-columns:1fr}\n  .rs-rg{grid-template-columns:1fr;justify-items:center}\n  .rs-kn{width:100%}\n  .rs-way li{grid-template-columns:4.6em 1fr auto 1fr;gap:8px}\n  .rs-way .cr{width:22px;height:22px}\n  .rs-way .rs-tm{gap:7px;font-size:14px}\n}\n@media (max-width:560px){\n  .rs-tw li:nth-child(n+6){display:none}\n  .rs-tw{--n:5 !important}\n  .rs-h .ln{display:block}\n}\n\n/* ═════ WHEN · WHERE ═════ */\n.info{display:grid;grid-template-columns:1fr 1fr;margin-top:48px}\n.info>section{padding:4px 48px 0 0;min-width:0}\n.info>section+section{padding:4px 0 0 48px;border-left:1px solid var(--line)}\n/* season poster: four big numbers, one row, hairlines between (no boxes) */\n.kp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:44px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.kp>div{padding:26px 0 24px 28px;border-left:1px solid var(--line);min-width:0}\n.kp>div:first-child{padding-left:0;border-left:0}\n.kp b{display:block;font:800 clamp(64px,7vw,104px)/1 var(--fc);letter-spacing:-.01em;white-space:nowrap}\n.kp .hot b{color:var(--red)}\n.kp>div>span{display:block;margin-top:10px;font-size:14px;color:var(--mute);overflow-wrap:break-word}\n.nx{margin:40px 0 0;font-size:13px;color:var(--dim)}\n.day{display:flex;align-items:center;gap:10px;margin-top:20px;font-size:16px;font-weight:600}\n.day .now{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:7px;font-size:12.5px;font-weight:600;background:var(--red);color:#fff}\n.time{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 24px;margin-top:4px}\n.time .t{font:800 clamp(80px,9vw,128px)/.82 var(--fc);letter-spacing:-.01em}\n.cd{display:flex;gap:14px;font-size:13px;color:var(--mute)}\n.cd .u{display:flex;align-items:baseline;gap:3px}\n.cd .n{display:inline-flex;font:600 30px/1 var(--fc);color:var(--fg)}\n.cd .u.s .n{color:var(--mute)}\n.big-t{display:block;margin:18px 0 0;font:800 clamp(56px,6vw,84px)/.86 var(--fc);text-transform:uppercase}\n.live{display:flex;align-items:baseline;gap:18px;margin-top:16px}\n.live .min{font:800 clamp(80px,9vw,128px)/.82 var(--fc);color:var(--fg)}\n.live .min sup{font-size:.4em;color:var(--red);vertical-align:top;margin-left:.04em}\n.live span{font-size:14px;color:var(--mute)}\n.prog{position:relative;height:4px;margin-top:18px;max-width:460px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}\n.prog i{position:absolute;inset:0;background:var(--red);transform-origin:0 50%;transform:scaleX(var(--k,0));transition:transform 1s linear}\n.sub{margin:12px 0 0;font-size:14px;color:var(--mute);max-width:42ch}\n.wx{display:flex;align-items:center;gap:12px;margin-top:16px;font-size:14px;color:var(--mute)}\n.wx[hidden]{display:none}\n.wx svg{width:22px;height:22px;color:var(--fg)}\n.wx b{font:600 22px/1 var(--fc);color:var(--fg)}\n.rd{display:inline-block;height:1em;overflow:hidden;line-height:1;vertical-align:top}\n.rd>span{display:flex;flex-direction:column;transition:transform .9s var(--io)}\n.rd>span>i{font-style:normal;height:1em;display:block;text-align:center}\n.rn{display:inline-flex;line-height:1;white-space:nowrap}\n.cd .u.s .rd>span{transition-duration:.45s}\n\n.calw{position:relative;margin-top:28px}\n.big{position:relative;display:flex;align-items:center;gap:14px;width:100%;max-width:460px;height:68px;padding:0 22px 0 24px;border:0;border-radius:20px;font-size:17px;font-weight:600;color:#0A0A0B;background:var(--fg);cursor:pointer;text-align:left;overflow:hidden;transition:transform .16s var(--out),color .3s,background-color .3s}\n.big::before{content:\"\";position:absolute;inset:0;background:var(--red);transform:translateY(101%);transition:transform .45s var(--out)}\n.big>*{position:relative}\n.big svg{width:22px;height:22px;flex:none}\n.big .tx{flex:1;display:flex;flex-direction:column;line-height:1.2}\n.big .tx small{font-size:12.5px;font-weight:500;opacity:.62}\n.big:active{transform:scale(.97)}\n@media (hover:hover) and (pointer:fine){.big:not([aria-disabled=\"true\"]):not(.done):hover{color:#fff}.big:not([aria-disabled=\"true\"]):not(.done):hover::before{transform:none}}\n.big[aria-disabled=\"true\"]{cursor:default;background:rgba(255,255,255,.06);color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}\n.big[aria-disabled=\"true\"]::before{display:none}.big[aria-disabled=\"true\"]:active{transform:none}\n.big[aria-disabled=\"true\"] svg{color:var(--mute)}\n.big.done{background:var(--ok);color:#06210F}.big.done::before{display:none}\n.ck path{stroke-dasharray:24;stroke-dashoffset:24;animation:ck .45s var(--out) .05s forwards}\n@keyframes ck{to{stroke-dashoffset:0}}\n.alt{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:13px;color:var(--dim)}\n.alt a,.alt button{border:0;background:none;padding:0;color:var(--mute);font-size:13px;font-weight:600;cursor:pointer;text-decoration:underline;text-decoration-color:rgba(142,136,130,.4);text-underline-offset:3px}\n.alt a:hover,.alt button:hover{color:var(--fg)}\n\n.venue{margin:20px 0 0;font:800 clamp(44px,4.6vw,66px)/.88 var(--fc);text-transform:uppercase;overflow:hidden;padding-bottom:.05em}\n.venue .w{display:block}\n.area{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:12px;font-size:15px;color:var(--mute)}\n.area b{color:var(--fg);font-weight:600}\n.area .pitch{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:99px;font-size:12.5px;font-weight:600;color:var(--fg);background:var(--red)}\n.go{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}\n.pill{white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:9px;height:50px;padding:0 20px;border:0;border-radius:16px;font-size:15px;font-weight:600;color:var(--fg);text-decoration:none;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;transition:background .25s,transform .16s var(--out)}\n.pill:active{transform:scale(.97)}\n@media (hover:hover){.pill:hover{background:rgba(255,255,255,.1)}}\n.pill svg{width:18px;height:18px}\n.pill.ico{width:50px;padding:0}\n.arr{display:flex;align-items:center;gap:14px;margin-top:24px;padding-top:18px;border-top:1px solid var(--line);font-size:14px;color:var(--mute)}\n.arr b{font:800 28px/1 var(--fc);color:var(--fg);white-space:nowrap;flex:none}\n\n/* ═════ the numbers ═════ */\n.sec{margin-top:104px}\n.sh{position:relative;display:flex;align-items:end;justify-content:space-between;gap:16px;padding-bottom:16px}\n.sh::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--line);transform-origin:0 50%}\n.sh h3{margin:0;font:800 clamp(30px,4vw,44px)/.9 var(--fc);text-transform:uppercase;overflow:hidden;padding-bottom:.04em}\n.sh h3 .w{display:block}\n.sh>span{font-size:13px;color:var(--mute)}\n.tt-k{display:flex;justify-content:space-between;align-items:center;padding:18px 0 8px}\n.tt-k span{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600}\n.tt-k img{width:26px;height:26px;object-fit:contain;border-radius:18%}\n.tt{list-style:none;margin:0;padding:0}\n.tt li{display:grid;grid-template-columns:64px minmax(0,1fr) 150px minmax(0,1fr) 64px;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.06)}\n.tt .a,.tt .b{font:600 28px/1 var(--fc);color:var(--mute)}\n.tt .b{display:flex;justify-content:flex-end}\n.tt .lb{text-align:center;font-size:13px;color:var(--mute)}\n.bar{height:6px;border-radius:3px;background:rgba(255,255,255,.06);overflow:hidden;display:flex}\n.bar i{display:block;height:100%;border-radius:3px;width:calc(var(--v) * 100%)}\n.bar.l{justify-content:flex-end}.bar.l i{background:#77716B;transform-origin:100% 50%}\n.bar.r i{background:var(--red);transform-origin:0 50%}\n.tt li.lead-l .a,.tt li.lead-r .b{color:var(--fg)}\n.tt-f{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;padding-top:18px;font-size:13px;color:var(--mute)}\n.tt-f b{color:var(--fg);font-weight:600}\n.form{display:inline-flex;gap:4px;vertical-align:middle;margin-left:8px}\n.form i{width:20px;height:20px;border-radius:5px;display:grid;place-items:center;font:600 11px var(--fb);font-style:normal;color:#0A0A0B}\n.form .W,.R-W{background:var(--ok)}.form .D,.R-D{background:var(--draw)}.form .L,.R-L{background:var(--loss);color:#fff}\n\n/* ═════ THE ROAD: every stop on one line that fills up to today; past stops carry their result ═════ */\n.road{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));margin-top:34px}\n.road .rl,.road .fl{position:absolute;top:21px;height:2px;border-radius:1px}\n.road .rl{left:calc(50% / var(--n));right:calc(50% / var(--n));background:rgba(255,255,255,.1)}\n.road .fl{left:calc(50% / var(--n));width:calc((100% - 100% / var(--n)) * var(--p));background:linear-gradient(90deg,rgba(224,25,58,.5),var(--red));transform-origin:0 50%}\n.st{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 6px}\n.st .dt{position:relative;z-index:1;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:var(--bg)}\n.st .dt>span{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;font:600 12px var(--fb);color:#0A0A0B;background:#2A2A2E}\n.st .dt>span.R-W{background:var(--ok)}.st .dt>span.R-D{background:var(--draw)}.st .dt>span.R-L{background:var(--loss);color:#fff}\n.st .dt>span.mix{width:30px;height:30px;background:var(--red);color:#fff}.st .dt>span.mix svg{width:14px;height:14px}\n.st.todo .dt>span{background:var(--bg);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.2)}\n.st.now .dt{background:#1B0B0F;box-shadow:inset 0 0 0 2px var(--red)}\n.st.now .dt img{width:66%;height:66%;object-fit:contain;border-radius:18%}\n.st.now .dt::after{content:\"\";position:absolute;inset:-7px;border-radius:50%;border:1.5px solid rgba(224,25,58,.55);animation:pulse 2.4s var(--out) infinite}\n.st.goal .dt{background:radial-gradient(circle at 35% 30%,#fff,#C9CED6 45%,#7E8693);box-shadow:0 8px 20px -8px rgba(217,222,230,.5)}\n.st.goal.up .dt{background:var(--red);box-shadow:0 8px 20px -8px rgba(224,25,58,.7)}\n.st.goal .dt svg{width:20px;height:20px;color:#2A2E35}.st.goal.up .dt svg{color:#fff}\n.st .k{margin-top:12px;font-size:12.5px;color:var(--dim)}\n.st b{display:block;margin-top:2px;font:800 24px/1 var(--fc);text-transform:uppercase}\n.st.todo b,.st.goal b{color:#77716B}\n.st .s{display:block;margin-top:5px;font-size:13px;color:var(--mute);line-height:1.35}\n.st .mini{display:flex;gap:3px;justify-content:center;margin-top:8px}\n.st .mini i{width:7px;height:7px;border-radius:50%}\n@keyframes pulse{from{transform:scale(.6);opacity:1}to{transform:scale(1.6);opacity:0}}\n\n.toast{position:fixed;z-index:40;left:50%;bottom:max(24px,calc(env(safe-area-inset-bottom) + 12px));display:flex;align-items:center;gap:8px;padding:12px 16px;border-radius:14px;font-size:14px;font-weight:600;background:#F2EEE8;color:#0A0A0B;box-shadow:0 16px 40px -12px rgba(0,0,0,.8);transform:translate(-50%,24px);opacity:0;pointer-events:none;transition:transform .4s var(--out),opacity .4s var(--out)}\n.toast.on{transform:translate(-50%,0);opacity:1}\n.toast svg{width:16px;height:16px;color:#127A45}\n.dock{position:fixed;z-index:30;left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));display:none;align-items:center;gap:12px;padding:8px 8px 8px 14px;border-radius:20px;background:rgba(26,26,29,.92);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 20px 40px -16px #000;transform:translateY(140%);transition:transform .35s var(--out)}\n.dock.on{transform:none}.dock:empty{display:none!important}\n.dock .t{flex:1;min-width:0;font-size:12.5px;color:var(--mute);line-height:1.3}\n.dock .t b{display:block;font-size:14px;color:var(--fg);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dock button{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px;border:0;border-radius:14px;font-size:14px;font-weight:600;color:#0A0A0B;background:var(--fg);cursor:pointer}\n.dock button:active{transform:scale(.97)}\n.dock button svg{width:17px;height:17px}\n.empty{padding:80px 0;text-align:center}\n.empty b{display:block;font:800 clamp(48px,7vw,88px)/.9 var(--fc);text-transform:uppercase}\n.empty p{margin:14px auto 0;color:var(--mute);max-width:40ch}\n\n@media (max-width:900px){\n  .comp b{font-size:30px}.comp span{font-size:14px;margin-top:6px}.upd{display:none}\n  .ph{height:auto;aspect-ratio:4/5;border-radius:22px}\n  .ph .im{inset:-7% 0;-webkit-mask:none;mask:none}\n  .ph::after{background:linear-gradient(0deg,rgba(10,10,11,.97) 0%,rgba(10,10,11,.86) 22%,rgba(10,10,11,.5) 40%,rgba(10,10,11,0) 62%)}\n  .tags{top:14px;left:14px}.tag{height:28px;font-size:15px;padding:1px 10px 0}\n  .vsb{gap:8px;padding:0 16px 20px}\n  .tm,.tm.r{flex-direction:column;align-items:flex-start;gap:10px}\n  .tm.r{align-items:flex-end}\n  .tm .c{width:58px;height:58px}\n  .tm .side{font-size:12px}\n  .tm h2{font-size:clamp(22px,6.6vw,32px);white-space:normal}\n  .tm .nm small{font-size:11.5px;margin-top:6px}\n  .vs{font-size:34px;margin-bottom:26px}\n  .info{grid-template-columns:1fr;margin-top:30px}\n  .kp{grid-template-columns:1fr 1fr;margin-top:30px}\n  .kp>div{padding:20px 0 18px 20px}\n  .kp>div:nth-child(odd){padding-left:0;border-left:0}\n  .kp>div:nth-child(n+3){border-top:1px solid var(--line)}\n  .kp b{font-size:clamp(52px,16vw,72px)}\n  .kp>div>span{font-size:13px}\n  .info>section,.info>section+section{padding:0;border-left:0}\n  .info>section+section{margin-top:36px;padding-top:30px;border-top:1px solid var(--line)}\n  .time .t,.live .min{font-size:clamp(72px,24vw,104px)}\n  .big{max-width:none;height:64px}\n  .go .pill:not(.ico){flex:1 1 0}\n  .sec{margin-top:76px}\n  .sh>span{display:none}\n  .tt li{grid-template-columns:36px minmax(0,1fr) 92px minmax(0,1fr) 36px;gap:8px}\n  .tt .a,.tt .b{font-size:23px}.tt .lb{font-size:12px}\n  .tt-k span{font-size:13px}\n  /* the road turns vertical: the line runs down the left */\n  .road{grid-template-columns:1fr;margin-top:26px}\n  .road .rl,.road .fl{top:22px;left:21px;width:2px;height:auto}\n  .road .rl{right:auto;bottom:22px}\n  .road .fl{height:calc((100% - 44px) * var(--p));bottom:auto;transform-origin:50% 0;background:linear-gradient(180deg,rgba(224,25,58,.5),var(--red))}\n  .st{flex-direction:row;align-items:flex-start;text-align:left;gap:16px;padding:0 0 22px}\n  .st:last-child{padding-bottom:0}\n  .st .txt{padding-top:3px}\n  .st .k{margin-top:0}\n  .st .mini{justify-content:flex-start}\n  .dock{display:flex}\n}\n@media (prefers-reduced-motion:reduce){.st.now .dt::after{animation:none}.rd>span,.prog i{transition:none}.dock,.toast{transition:opacity .2s}.ck path{animation:none;stroke-dashoffset:0}}\n";

(() => {
  const host = document.getElementById('pmHost'); if (!host || host.shadowRoot) return;
  const R = host.attachShadow({mode: 'open'});
  R.innerHTML = '<style>' + STYLES + '</style><main id="root"></main><div class="dock" id="dock" aria-hidden="true"></div><div class="toast" id="toast" role="status" aria-live="polite"></div>';
  const ME = 'Payasutros', S = window.SEASON || {}, B = S.b || null, P = S.p || null, TZ = 'America/Santiago';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  /* crests only from the leagues' own hosts (or ours) */
  const okSrc = u => typeof u === 'string' && (/^img\//.test(u) || /^https:\/\/ligapotrero\.netlify\.app\//.test(u) || /^https:\/\/liga-b\.nyc3\.digitaloceanspaces\.com\//.test(u));
  const DIVS = ['Odín', 'Thor', 'Ragnar', 'Tyr', 'Ull'];
  /* venues we know the address of (for directions and the forecast); anything new still shows its name and searches by it */
  const PLACES = {
    'Club Rinconada': {area: 'Huechuraba', q: 'Club Rinconada, Rinconada 535, Ciudad Empresarial, Huechuraba', geo: [-33.3953174, -70.6174579]},
    'Colegio Pedro de Valdivia': {area: 'Peñalolén', q: 'Colegio Pedro de Valdivia, Peñalolén', geo: [-33.48, -70.53]}};
  const hm = d => d.toLocaleTimeString('es-CL', {timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false});
  const ymd = d => d.toLocaleDateString('en-CA', {timeZone: TZ});
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const longDay = d => cap(d.toLocaleDateString('es-CL', {timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long'}));
  const shortDay = d => cap(d.toLocaleDateString('es-CL', {timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short'}).replace(/\./g, ''));
  /* "2026-12-03" + "22:00" in Chile → the right instant (−03 in summer, −04 in winter) */
  const chile = (day, t) => { for (const off of ['-03:00', '-04:00']) { const d = new Date(`${day}T${t}:00${off}`); if (hm(d) === t) return d; } return new Date(`${day}T${t}:00-03:00`); };
  /* the next given weekday (0 = Sunday) in Chile, at a given time — only for the preview examples */
  const nextDow = (dow, t) => { for (let i = 1; i <= 7; i++) { const x = new Date(Date.now() + i * 864e5); if (new Date(x.toLocaleString('en-US', {timeZone: TZ})).getDay() === dow) return chile(ymd(x), t); } return new Date(Date.now() + 7 * 864e5); };

  /* ═════ which match: Liga B publishes date + time; Liga Potrero its stages without a date. The nearest dated match wins;
     if neither league has a date yet, the undated one shows as "por confirmar". ═════ */
  const out = (f, me = ME) => { const h = f[2] === me, a = h ? f[4] : f[5], b = h ? f[5] : f[4]; return a > b ? 'W' : a < b ? 'L' : 'D'; };
  function venueOf(raw, pitch) {
    const s = String(raw || ''); const p = pitch || (s.match(/Cancha\s*\d+/i) || [''])[0];
    const rest = s.replace(/Cancha\s*\d+\s*[·,-]?\s*/i, '').trim(); const [name0, area0] = rest.split(/\s*,\s*/), name = name0 || rest || 'Por confirmar';
    const k = PLACES[name] || {}; return {name, area: area0 || k.area || '', pitch: p, q: k.q || [name, area0].filter(Boolean).join(', '), geo: k.geo || null};
  }
  function matchB(nx, kick, nextFecha) {
    const L = B, d = DIVS.indexOf(L.division);
    const past = L.fx.filter(f => f[0] !== nextFecha);
    const road = [...past.map(f => f[4] != null ? {k: 'done', r: out(f), top: f[0], title: `${f[2] === ME ? f[4] : f[5]}–${f[2] === ME ? f[5] : f[4]}`, s: `vs ${f[2] === ME ? f[3] : f[2]}`} : {k: 'todo', top: f[0], title: 'Por jugar', s: `vs ${f[2] === ME ? f[3] : f[2]}`}),
      {k: 'now', top: nextFecha, title: 'Próximo', s: `vs ${nx.home === ME ? nx.away : nx.home}`, crest: nx.home === ME ? nx.away : nx.home},
      d > 0 ? {k: 'goal', up: true, top: `Fase ${L.phase}`, title: `Sube a ${DIVS[d - 1]}`, s: 'Terminando 1.° o 2.°'} : {k: 'goal', top: `Fase ${L.phase}`, title: 'Campeones', s: 'Terminando 1.°'}];
    return {lg: 'b', league: L.name, comp: `División ${L.division} · Fase ${L.phase}`, round: nextFecha || nx.fecha || 'Próxima fecha', fecha: nextFecha || nx.fecha || '',
      home: nx.home, away: nx.away, kick, minutes: 60, warm: 20, format: '', venue: venueOf(L.venue, nx.grounds), rows: L.rows, logos: L.logos,
      roadTitle: d > 0 ? `Camino a ${DIVS[d - 1]}` : `Fase ${L.phase}`, roadSub: `División ${L.division} · fecha a fecha`, road, tapeSub: `División ${L.division} · Fase ${L.phase}`};
  }
  function matchP(PX, kick) {
    const L = P, mp = L.rows.findIndex(r => r[0] === ME) + 1, cup = L.cups.find(c => mp >= c.from && mp <= c.to) || {name: 'Copa', key: 'plata', from: 0, to: 0};
    const at = p => (L.rows[p - 1] || [])[0], g = [cup.from, cup.to, cup.from + 1, cup.to - 1];
    const other = ([[g[0], g[1]], [g[2], g[3]]].find(([a, b]) => a !== mp && b !== mp) || []).map(at).filter(Boolean);
    const reg = L.fx.filter(f => f[4] != null && +String(f[0]).replace(/\D/g, '') <= (L.regular || 7)), mr = L.rows[mp - 1] || [];
    const fin = L.fx.find(f => f[1] === 'Final'), round = PX[1] || PX[0], rival = PX[2] === ME ? PX[3] : PX[2];
    /* 8th field true: the league hasn't published this pairing yet — it was worked out from the table (6.° v 7.°) */
    const inferred = PX[7] === true;
    /* 'cruce': the rival is certain (both semifinals played) but the league hasn't published home/away, day or time */
    const cruce = PX[7] === 'cruce', semi = round === 'Final' ? L.fx.find(f => f[1] === 'Semifinal' && f[4] != null) : null;
    /* published fixture: start time (field 6), pitch (8) and — if the league ever adds it — the day (9). No day means no countdown
       and no calendar: the time and pitch are shown with the day 'por confirmar', nothing is guessed */
    const t = /^\d\d:\d\d$/.test(PX[6] || '') ? PX[6] : null;
    if (!kick && t && /^\d{4}-\d\d-\d\d$/.test(PX[9] || '')) kick = chile(PX[9], t);
    const timeOnly = !kick && t ? t : null;
    const road = [{k: 'done', r: 'mix', top: `Fechas 1 a ${L.regular || 7}`, title: 'Fase regular', s: `${mp}.° · ${+mr[7]}&nbsp;pts`, mini: reg.map(f => out(f))},
      ...(semi ? [{k: 'done', r: out(semi), top: semi[0], title: 'Semifinal', s: `${semi[2] === ME ? semi[4] : semi[5]}–${semi[2] === ME ? semi[5] : semi[4]} vs ${esc(semi[2] === ME ? semi[3] : semi[2])}`}] : []),
      {k: 'now', top: PX[0], title: round, s: `vs ${esc(rival)}`, crest: rival},
      ...(round === 'Final' ? [] : [{k: 'todo', top: fin ? fin[0] : 'Fecha 9', title: 'Final', s: other.length === 2 ? `vs ${other[0]} o ${other[1]}${inferred ? ' · según la tabla' : ''}` : 'Si ganamos'}]),
      {k: 'goal', cup: true, top: 'El título', title: cup.name, s: 'Campeones de la segunda fase'}];
    return {lg: 'p', league: 'Liga Potrero', comp: cup.name, round, fecha: PX[0], home: PX[2], away: PX[3], inferred, cruce, noSide: inferred || cruce, timeOnly, kick, minutes: 50, warm: 20, format: 'Fútbol 8', venue: venueOf(L.venue, PX[8] || ''),
      rows: L.rows, logos: L.logos, roadTitle: `Camino a la ${cup.name}`, roadSub: `Puestos ${cup.from}.° a ${cup.to}.°`, road, tapeSub: 'Fase regular · tabla oficial'};
  }
  function auto() {
    const c = [];
    if (B && B.next && B.next.date && /^\d\d:\d\d$/.test(B.next.time || '')) c.push(matchB(B.next, chile(B.next.date.slice(0, 10), B.next.time), B.next.fecha));
    const PX = P && P.fx.find(f => f[4] == null); if (PX) c.push(matchP(PX, null));
    const dated = c.filter(m => m.kick && +m.kick + m.minutes * 6e4 > Date.now() - 3 * 36e5).sort((a, b) => a.kick - b.kick);
    return dated[0] || c.find(m => !m.kick) || null;
  }
  /* preview scenarios, built from the real data with an example date */
  function scenario(k) {
    if (k === 'auto') return auto();
    if (k === 'b' && B) { const f = B.fx[B.fx.length - 1]; return matchB({home: f[2], away: f[3], grounds: (String(B.venue).match(/Cancha\s*\d+/i) || [''])[0], fecha: f[0]}, nextDow(4, '22:00'), f[0]); }
    const PX = P && P.fx.find(f => f[4] == null); if (!PX) return auto();
    if (k === 'p') return matchP(PX, nextDow(6, '10:00'));
    if (k === 'hoy') { const d = new Date(Date.now() + 3 * 36e5); d.setMinutes(0, 0, 0); return matchP(PX, d); }
    if (k === 'vivo') return matchP(PX, new Date(Date.now() - 18 * 6e4));
    return auto();
  }
  const phase = m => { if (!m.kick) return 'tbd'; const now = Date.now(), end = +m.kick + m.minutes * 6e4;
    if (now >= end) return 'done'; if (now >= +m.kick) return 'live'; if (ymd(m.kick) === ymd(new Date())) return 'today'; return 'pre'; };

  /* ═════ the calendar: one tap, the right calendar for the device ═════ */
  /* ios = Safari on iPhone/iPad (iPadOS says "Macintosh" but has touch): the event opens straight in the system sheet.
     Other iPhone browsers and in-app browsers (Chrome, Firefox, Edge, Instagram, Facebook…) can't open that sheet, so they
     go to Google Calendar like Android and Chromebooks. Mac and Windows get the event file, which opens Calendar/Outlook. */
  const PLAT = (() => { const ua = navigator.userAgent, apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    if (apple) return /CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|FBAN|FBAV|Instagram|Line\//.test(ua) ? 'gapp' : 'ios';
    if (/Android|CrOS/i.test(ua)) return 'android'; if (/Macintosh/.test(ua)) return 'mac'; if (/Windows/.test(ua)) return 'win'; return 'other'; })();
  const CAL = {ios: 'Agregar al Calendario', gapp: 'Agregar al calendario', android: 'Agregar a Google Calendar', mac: 'Agregar a Calendario', win: 'Agregar a tu calendario', other: 'Agregar a tu calendario'}[PLAT];
  const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const icsT = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const evt = m => ({title: `${m.home} vs ${m.away} · ${m.round}${m.lg === 'p' ? ' ' + m.comp : ''}`, where: m.venue.q + (m.venue.pitch ? ` (${m.venue.pitch})` : ''),
    notes: `${m.league} · ${m.round}. Llegada ${m.warm} min antes del pitazo.`, start: m.kick, end: new Date(+m.kick + m.minutes * 6e4)});
  const ics = e => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Payasutros//Partido//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', `UID:${z(e.start)}-payasutros@partido`, `DTSTAMP:${z(new Date())}`,
    `DTSTART:${z(e.start)}`, `DTEND:${z(e.end)}`, `SUMMARY:${icsT(e.title)}`, `LOCATION:${icsT(e.where)}`, `DESCRIPTION:${icsT(e.notes)}`,
    'BEGIN:VALARM', 'TRIGGER:-PT60M', 'ACTION:DISPLAY', `DESCRIPTION:${icsT(e.title)}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const gcal = e => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action: 'TEMPLATE', text: e.title, dates: `${z(e.start)}/${z(e.end)}`, location: e.where, details: e.notes}).toString();
  function saveIcs(e, how) {
    const text = ics(e);
    /* iPhone/iPad: opening the event directly shows the system "Agregar al calendario" sheet; elsewhere a file opens Calendar/Outlook */
    if (how === 'ios') { location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(text); return; }
    const url = URL.createObjectURL(new Blob([text], {type: 'text/calendar;charset=utf-8'})), a = document.createElement('a');
    a.href = url; a.download = 'payasutros-partido.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  /* a blocked new tab (in-app browsers, installed web app) falls back to opening Google Calendar in the same tab */
  function addToCalendar(e) { if (PLAT === 'android' || PLAT === 'gapp') { const u = gcal(e), w = window.open(u, '_blank'); if (w) w.opener = null; else location.href = u; } else saveIcs(e, PLAT); }

  const I = {
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m3 11 18-8-8 18-2-8Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    ck: '<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
    cup: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3Zm0 4H6v1a2 2 0 0 0 1 1.7Zm10 0v2.7A2 2 0 0 0 18 8V7Z"/></svg>',
    upArr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z"/></svg>',
    rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 15h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 6.5 4.3 4.3 0 0 0 7 15Z"/><path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3"/></svg>'
  };
  const rolls = s => [...String(s)].map(c => /\d/.test(c) ? `<span class="rd" data-to="${c}"><span>${'0123456789'.split('').map(x => `<i>${x}</i>`).join('')}</span></span>` : `<span>${esc(c)}</span>`).join('');
  const roll = (el, v) => { el.firstElementChild.style.transform = `translateY(${-v}em)`; el.dataset.d = v; };
  const settle = (host, delay = 0) => host && [...host.querySelectorAll('.rd')].forEach((r, i) => setTimeout(() => roll(r, +r.dataset.to), delay + i * 45));
  const split = s => s.split(' ').map(w => `<span class="wd">${[...w].map(c => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');
  const toast = msg => { const t = R.getElementById('toast'); t.innerHTML = `${I.ck}<span>${esc(msg)}</span>`; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2000); };
  const copyText = async s => { try { if (navigator.clipboard && isSecureContext) { await navigator.clipboard.writeText(s); return true; } } catch (e) {}
    const ta = Object.assign(document.createElement('textarea'), {value: s}); ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, s.length); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok; };

  const WMO = c => c === 0 ? ['Despejado', 'sun'] : c <= 3 ? ['Parcial nublado', 'cloud'] : c <= 48 ? ['Neblina', 'cloud'] : c <= 67 || (c >= 80 && c <= 82) ? ['Lluvia', 'rain'] : c >= 95 ? ['Tormenta', 'rain'] : ['Nublado', 'cloud'];
  async function weather(el, m) {
    if (!el || !m.venue.geo || !m.kick || m.kick - Date.now() > 15 * 864e5 || +m.kick + m.minutes * 6e4 < Date.now()) return;
    const day = ymd(m.kick), h = +m.kick.toLocaleTimeString('en-GB', {timeZone: TZ, hour: '2-digit', hour12: false});
    try { const r = await fetch('https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({latitude: m.venue.geo[0], longitude: m.venue.geo[1], hourly: 'temperature_2m,precipitation_probability,weather_code', timezone: TZ, start_date: day, end_date: day}), {referrerPolicy: 'no-referrer', credentials: 'omit'});
      const j = await r.json(), t = Math.round(j.hourly.temperature_2m[h]), p = j.hourly.precipitation_probability[h], [lab, ic] = WMO(j.hourly.weather_code[h]);
      if (!Number.isFinite(t) || !el.isConnected) return;
      el.innerHTML = `${I[ic]}<b class="tn">${t}°</b><span>${lab}${Number.isFinite(p) ? ` · ${p}% de lluvia` : ''} · ${esc(m.venue.area || m.venue.name)}</span>`; el.hidden = false;
      if (!reduce) el.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], {duration: 500, easing: 'cubic-bezier(.23,1,.32,1)'});
    } catch (e) {}
  }

  /* no match scheduled in either league: say where each league stands (phase over, season over, champions…) and our last
     result there. Everything comes from the data; the next match appears here on its own as soon as a league publishes it. */
  function between() {
    const said = x => ({W: 'Ganamos', L: 'Perdimos', D: 'Empatamos'})[x[3] > x[4] ? 'W' : x[3] < x[4] ? 'L' : 'D'] + ` ${x[3]}–${x[4]}`;
    const col = (L, title, status, note) => { const last = ((L.stats || {}).m || []).slice(-1)[0];
      /* Liga Potrero's fecha 8 and 9 are the semifinal and the final (neutral ground: no "en cancha de") */
      const n = last ? +String(last[0]).replace(/\D/g, '') : 0, cupRound = L.kind === 'cup' && n > (L.regular || 7) ? (n === 8 ? 'Semifinal' : 'Final') : '';
      return `<section><span class="lab">${esc(title)}</span><span class="big-t">${esc(status)}</span><p class="sub">${esc(note)}</p>
        ${last ? `<div class="arr"><b class="tn">${last[3]}&#8288;–&#8288;${last[4]}</b><span>Último partido · ${cupRound || 'Fecha ' + n} · ${last[2] || cupRound ? 'vs' : 'en cancha de'} ${esc(last[1])} · ${said(last).split(' ')[0].toLowerCase()}</span></div>` : ''}</section>`; };
    const cols = [];
    if (B) { const i = (B.rows.find(r => r[0] === ME) || [])[1] ? B.rows.findIndex(r => r[0] === ME) + 1 : 0;   // no games yet: no position
      const up = i && i <= 2 && DIVS.indexOf(B.division) > 0;
      cols.push(col(B, B.name, !B.active ? (up ? `Ascenso a ${DIVS[DIVS.indexOf(B.division) - 1]}` : i === 1 ? 'Campeones' : 'Temporada terminada') : B.phaseDone ? `Fase ${B.phase} terminada` : 'Próxima fecha por anunciar',
        `${i ? `${i}.° en ${B.division}. ` : ''}${!B.active ? ((!P || P.over) ? '' : 'La próxima temporada aparece aquí apenas la liga la publique.') : B.phaseDone ? 'La liga aún no publica la próxima fase.' : 'La liga aún no publica día y hora.'}`)); }
    if (P) { const i = (P.rows.find(r => r[0] === ME) || [])[1] ? P.rows.findIndex(r => r[0] === ME) + 1 : 0, cup = P.cups.find(c => i >= c.from && i <= c.to), fin = P.fx.find(f => f[0] === 'Fecha 9' && f[4] != null), semi = P.fx.find(f => f[0] === 'Fecha 8' && f[4] != null);
      const status = !P.over ? 'Próxima fecha por anunciar' : fin ? (out(fin) === 'W' ? `Campeones · ${cup ? cup.name : 'Copa'}` : `Finalistas · ${cup ? cup.name : 'Copa'}`) : semi ? 'Eliminados en semifinal' : 'Temporada terminada';
      cols.push(col(P, 'Liga Potrero', status, P.over ? ((!B || !B.active) ? `${i ? `${i}.° de la fase regular.` : ''}` : 'La próxima temporada aparece aquí apenas la liga la publique.') : `${i ? `${i}.° de la fase regular. ` : ''}La liga aún no publica el próximo partido.`)); }
    /* both seasons over: the season as a rank-up. The Liga B emblem of the division we played turns into the next one when
       we go up (the club's crystal emblems), then the Liga Potrero cup (medal or trophy, the way to the final, the final on
       video), the goal difference as a line (scrub it to see each game) and the scorers on a podium. Everything comes from the data; it
       goes back to the match view on its own as soon as a league publishes a date. */
    if ((!B || !B.active) && (!P || P.over)) {
      const bi = B ? B.rows.findIndex(r => r[0] === ME) + 1 : 0, bd = B ? DIVS.indexOf(B.division) : -1, brow = B && B.rows[bi - 1];
      const pi = P ? P.rows.findIndex(r => r[0] === ME) + 1 : 0, cup = P && P.cups.find(c => pi >= c.from && pi <= c.to), cn = cup ? cup.name : 'Copa', reg = P ? (P.regular || 7) : 7;
      const ini = nm => esc(String(nm).split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase());
      const cr = (L, nm) => { const u = nm === ME ? 'img/escudo-hd.png' : L && L.logos && L.logos[nm];
        return okSrc(u) ? `<img src="${esc(u)}" alt="" referrerpolicy="no-referrer" decoding="async">` : `<b class="mono">${ini(nm)}</b>`; };
      const pl = (k, one, many) => k === 1 ? one : many, nl = [B, P].filter(Boolean).length;
      const season = esc([B && B.season, P && P.season].filter(Boolean)[0] || 'Temporada');
      const hd = (txt, red) => `${txt ? `<span class="ln">${split(txt)}</span> ` : ''}${red ? `<span class="ln"><em>${split(red)}</em></span>` : ''}`;
      const art = rsArt();
      /* every game of the season in order, Liga B first */
      const games = [];
      [[B, 'Liga B'], [P, 'Liga Potrero']].forEach(([L, nm]) => L && ((L.stats || {}).m || []).forEach(x => { const k = +String(x[0]).replace(/\D/g, ''), rg = L.regular || 7, u = L.logos && L.logos[x[1]];
        games.push({l: nm, rd: L.kind === 'cup' && k > rg ? (k === rg + 1 ? 'Semifinal' : 'Final') : 'Fecha ' + k, r: String(x[1]), f: +x[3] || 0, a: +x[4] || 0, c: okSrc(u) ? u : ''}); }));
      const n = games.length, gf = games.reduce((t, g) => t + g.f, 0), ga = games.reduce((t, g) => t + g.a, 0);
      const won = games.filter(g => g.f > g.a).length, drawn = games.filter(g => g.f === g.a).length, lost = n - won - drawn;

      /* hero: Liga B emblem (and the next one when we change division) */
      let hero = '';
      if (B && bi && bd >= 0) {
        const nr = B.rows.length, up = bi <= 2 && bd > 0, dn = !up && nr > 2 && bi >= nr - 1 && bd < DIVS.length - 1, to = up ? bd - 1 : dn ? bd + 1 : bd;
        const h = up ? hd('Subimos a', DIVS[to]) : dn ? hd('Bajamos a', DIVS[to]) : bi === 1 ? hd('Campeones de', B.division) : hd(`${bi}.° en`, B.division);
        hero = `<div class="rs-up" data-to="${to !== bd ? 1 : 0}">
          <div class="rs-st" aria-hidden="true"><span class="rs-shd"></span>
            <span class="rs-em e0">${art.badge(DIVS[bd])}</span>${to !== bd ? `<span class="rs-em e1">${art.badge(DIVS[to])}</span>` : ''}</div>
          ${to !== bd ? `<span class="rs-tag${up ? '' : ' dn'}" aria-hidden="true">${up ? 'Ascenso' : 'Descenso'}</span>` : ''}
          <div class="rs-tier" aria-hidden="true"><span class="fr"><b>${esc(DIVS[bd])}</b><small>${bd + 1}.ª división</small></span>${to !== bd ? `<span class="tr"><i></i><span class="chv"><svg viewBox="0 0 36 12"><path d="M2 1l5 5-5 5M14 1l5 5-5 5M26 1l5 5-5 5"/></svg></span></span><span class="to"><span class="nm"><b>${esc(DIVS[to])}</b><b class="lit">${esc(DIVS[to])}</b></span><small>${to + 1}.ª división</small>${up ? '<span class="upc"><svg viewBox="0 0 16 18"><path d="M2 8l6-6 6 6"/><path d="M2 16l6-6 6 6"/></svg></span>' : ''}</span>` : ''}</div>
          <h2 class="rs-h">${h}</h2>
          <p class="rs-sub"><span><b>${bi}.° de ${nr}</b>&nbsp;en ${esc(B.division)}</span><span><b>${+brow[7]}</b>&nbsp;${pl(+brow[7], 'punto', 'puntos')}</span><span>${esc(B.name)}</span></p></div>`;
      }

      /* Liga Potrero: medal (final lost) or trophy (won), our way through the cup, the final on video */
      let cupS = '';
      if (P && pi) {
        const ours = m => m && (m[1] === ME || m[2] === ME), po = P.po || [];
        const sm = po.find(m => m[0] === reg + 1 && ours(m)), fm = po.find(m => m[0] === reg + 2 && ours(m));
        const res = m => { const h = m[1] === ME; return [h ? m[3] : m[4], h ? m[4] : m[3]]; }, fw = fm && res(fm)[0] > res(fm)[1];
        const vid = (P.videos || []).find(v => /^final\b/i.test(v.t)), vm = vid && /^https:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})(?:[?&#]|$)/.exec(vid.u);
        const row = (rd, m) => { const [a, b] = res(m), riv = m[1] === ME ? m[2] : m[1];
          return `<li><span class="rs-rd">${rd}</span><span class="rs-tm${a < b ? ' lo' : ''}"><span class="cr">${cr(P, ME)}</span><span>Payasutros</span></span>
            <b class="sc tn"><span class="${a > b ? 'won' : ''}">${+a}</span><i>–</i><span class="${b > a ? 'won' : ''}">${+b}</span></b>
            <span class="rs-tm rgt${b < a ? ' lo' : ''}"><span class="cr">${cr(P, riv)}</span><span>${esc(riv)}</span></span></li>`; };
        const title = fm ? (fw ? ['Campeones', `de la ${cn}`] : ['Subcampeones', `de la ${cn}`]) : sm ? ['Semifinal', `de la ${cn}`] : [`${pi}.° lugar`, 'en la fase regular'];
        const medal = fm ? (fw ? art.trophy(cup ? cup.key : 'plata') : art.medal(cup ? cup.key : 'plata', 2)) : '';
        cupS = `<section class="rs-sec rs-cup"><header><span class="lab">${esc(P.name)}</span></header>
          <div class="rs-two"><div>
            <div class="hd">${medal ? `<span class="rs-med" aria-hidden="true">${medal}</span>` : ''}<h3>${split(title[0])}<small>${esc(title[1])}</small></h3></div>
            ${sm || fm ? `<ol class="rs-way">${sm ? row('Semifinal', sm) : ''}${fm ? row('Final', fm) : ''}</ol>` : ''}</div>
            ${vm ? `<a class="rs-vid" href="https://www.youtube.com/watch?v=${vm[1]}" target="_blank" rel="noopener noreferrer" aria-label="Ver la final en YouTube">
              <img src="https://i.ytimg.com/vi/${vm[1]}/hqdefault.jpg" alt="" referrerpolicy="no-referrer" loading="lazy" decoding="async" width="480" height="360"><span class="pl" aria-hidden="true"></span>
              <span class="cap"><b>Ver la final</b><span>YouTube</span></span></a>` : ''}</div></section>`;
      }

      /* the season as a line: goal difference after each game (Liga B first, then Liga Potrero), a dot per game */
      const grp = [...new Set(games.map(g => g.l))], cum = [0]; games.forEach((g, i) => cum.push(cum[i] + g.f - g.a));
      const lo = Math.min(...cum), hi = Math.max(...cum), pad = Math.max(1, (hi - lo) * .2), ceil = hi + pad, span = hi - lo + 2 * pad;
      const X = i => +(i / Math.max(1, n) * 100).toFixed(2), Y = v => +((ceil - v) / span * 100).toFixed(2);
      const sgn = v => v > 0 ? '+' + v : v < 0 ? '−' + Math.abs(v) : '0', nb = games.filter(g => g.l === 'Liga B').length;
      const line = cum.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v)}`).join('');
      const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
      const ring = n ? `<section class="rs-sec rs-num"><header><span class="lab">La temporada en números</span></header>
        <h3 class="rs-nh">${split(`${won} ${pl(won, 'victoria', 'victorias')}`)} <span class="dm">${split(`en ${n} partidos`)}</span></h3>
        <p class="rs-ns">${drawn} ${pl(drawn, 'empate', 'empates')} y ${lost} ${pl(lost, 'derrota', 'derrotas')} · ${gf} goles a favor y ${ga} en contra</p>
        <div class="rs-ro" aria-hidden="true"><span class="tx">Diferencia de gol, partido a partido<small>${fine ? 'Pasa el cursor por el gráfico para ver cada partido' : 'Desliza el dedo por el gráfico para ver cada partido'}</small></span><span class="gd"><b class="tn">${sgn(cum[n])}</b><small>al final</small></span></div>
        <div class="rs-ch" tabindex="0" role="slider" aria-label="Diferencia de gol, partido a partido" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${n}" aria-valuetext="Diferencia de gol final ${sgn(cum[n])}">
          <div class="rs-plot">
            <span class="rs-zero" style="top:${Y(0)}%" aria-hidden="true"><em>0</em></span>
            ${grp.length > 1 && nb && nb < n ? `<span class="rs-dv" style="left:${X(nb + .5)}%" aria-hidden="true"></span><span class="rs-bl" style="left:${X(nb + .5)}%" aria-hidden="true">Liga Potrero</span>` : ''}
            <span class="rs-bl" style="left:0" aria-hidden="true">${esc(grp[0] || '')}</span>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rsAr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0193A" stop-opacity=".3"/><stop offset="1" stop-color="#E0193A" stop-opacity="0"/></linearGradient></defs>
              <path d="${line}L100 100L0 100Z" fill="url(#rsAr)"/><path class="lin" d="${line}" fill="none"/></svg>
            ${games.map((g, i) => `<i class="dt ${g.f > g.a ? 'won' : g.f < g.a ? 'lost' : 'drw'}" data-i="${i}" style="left:${X(i + 1)}%;top:${Y(cum[i + 1])}%"></i>`).join('')}
            <span class="rs-cv" aria-hidden="true"></span>
            <span class="rs-vh" aria-hidden="true"></span>
            <b class="rs-end tn tk" style="top:${Y(cum[n])}%" aria-hidden="true"><span>${sgn(cum[n])}</span></b>
          </div></div>
        </p></section>` : '';

      /* scorers, both leagues together: a podium for the top three with the club's medals, the rest under it */
      const sc = {}; [[B, 'b'], [P, 'p']].forEach(([L, k]) => ((L && L.stats || {}).scorers || []).forEach(([nm, g]) => { (sc[nm] = sc[nm] || {b: 0, p: 0})[k] += +g || 0; }));
      const tops = Object.entries(sc).map(([nm, v]) => [nm, v, v.b + v.p]).sort((x, z) => z[2] - x[2] || x[0].localeCompare(z[0])).slice(0, 6);
      const rk = g => 1 + tops.filter(t => t[2] > g).length, MK = ['oro', 'plata', 'orob'];
      const nmp = nm => { const w = nm.trim().split(/\s+/); return w.length > 1 ? [w.slice(1).join(' '), w[0]] : [w[0], '']; };
      const where = v => [v.b ? `${v.b} en Liga B` : '', v.p ? `${v.p} en Liga Potrero` : ''].filter(Boolean).join('<br>');
      const pod = tops.slice(0, 3), rest = tops.slice(3);
      const gl = tops.length ? `<section class="rs-sec rs-gl"><header><span class="lab">Goleadores de la temporada</span></header>
        <div class="rs-pod" style="--n:${pod.length}">${pod.map(([nm, v, g], k) => { const r = rk(g), [last, first] = nmp(nm);
          return `<div class="rs-pz p${k + 1}" aria-label="${r}.° ${esc(nm)}: ${g} ${pl(g, 'gol', 'goles')}"><span class="rs-md" aria-hidden="true">${art.medal(MK[Math.min(r, 3) - 1], r)}</span>
            <b class="rs-pn" aria-hidden="true">${esc(last)}</b><span class="rs-pf" aria-hidden="true">${first ? esc(first) : '&nbsp;'}</span>
            <div class="rs-pst" aria-hidden="true"><b class="rs-pc tn tk"><span>${g}</span></b><small>${where(v)}</small></div></div>`; }).join('')}</div>
        ${rest.length ? `<ol class="rs-rest">${rest.map(([nm, v, g]) => `<li><span class="rs-rk tn">${rk(g)}</span><span class="rs-rn">${esc(nm)}</span><b class="tn">${g} <small>${pl(g, 'gol', 'goles')}</small></b></li>`).join('')}</ol>` : ''}</section>` : '';

      between.rs = {games, won};
      return `<h2 class="sr">Resumen de la temporada: ${n} partidos, ${won} ganados, ${gf} goles a favor y ${ga} en contra.</h2>
      <div class="rs">
      <div class="top"><div class="comp"><b>La temporada</b><span>${season} · ${[B && B.name, P && P.name].filter(Boolean).map(esc).join(' y ')}</span></div></div>
      <div class="rs-hero"><figure class="rs-ph"><img src="img/equipo.jpg" alt="El equipo con la copa de la Liga B" width="1200" height="1600" decoding="async" fetchpriority="high"></figure>${hero}</div>
      ${cupS}${ring}${gl}
      <p class="nx">La próxima temporada aparece aquí sola apenas una liga la publique.</p>
      </div>`;
    }
    return `<h2 class="sr">Payasutros no tiene partido programado.</h2>
      <div class="top"><div class="comp"><b>Payasutros</b><span>${esc([B && B.season, P && P.season].filter(Boolean)[0] || 'Temporada')}</span></div></div>
      <figure class="ph" style="margin:0"><div class="im"><img src="img/equipo.jpg" alt="El equipo con la copa de la Liga B" width="1200" height="1600" decoding="async"></div>
        <div class="tags"><span class="tag">Entre partidos</span></div>
        <figcaption class="vsb solo"><div class="tm"><span class="c"><img src="img/escudo-hd.png" alt="" width="84" height="84"></span><div class="nm"><h2>${split('Próximo partido por anunciar')}</h2><small>Aparece aquí solo apenas una liga lo publique</small></div></div></figcaption></figure>
      <div class="info">${cols.join('')}</div>`;
  }

  function render(m) {
    const root = R.getElementById('root'), dock = R.getElementById('dock');
    clearInterval(render.t); root._tick = null; dock.classList.remove('on'); dock.innerHTML = ''; if (render.off) render.off();
    if (!m) { root.innerHTML = between(); return; }
    const ph = phase(m), rival = m.home === ME ? m.away : m.home, weHome = m.home === ME;
    const logo = n => { const u = n === ME ? 'img/escudo-hd.png' : m.logos && m.logos[n]; return okSrc(u) ? u : null; };
    const crest = (n, px = 84) => { const u = logo(n); return u ? `<img src="${esc(u)}" alt="" width="${px}" height="${px}" referrerpolicy="no-referrer" decoding="async">` : `<b class="mono">${esc(String(n).split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase())}</b>`; };
    const pos = n => m.rows.findIndex(r => r[0] === n) + 1, row = n => m.rows.find(r => r[0] === n);
    const side = (n, r) => { const rw = row(n); return `<div class="tm ${r ? 'r' : ''}"><span class="c">${crest(n)}</span><div class="nm">${m.noSide ? '' : `<span class="side">${n === m.home ? 'Local' : 'Visita'}</span>`}<h2 translate="no">${split(n)}</h2>${rw ? `<small>${pos(n)}.° de la tabla · ${+rw[7]}&nbsp;pts</small>` : ''}</div></div>`; };
    const e = m.kick ? evt(m) : null, end = m.kick ? new Date(+m.kick + m.minutes * 6e4) : null, arrive = m.kick ? new Date(m.kick - m.warm * 6e4) : null;
    const updMin = S.updated ? Math.max(0, Math.round((Date.now() - Date.parse(S.updated)) / 6e4)) : null;

    /* WHEN, by moment */
    const cdHtml = units => `<div class="cd tn" aria-label="Cuenta regresiva">${units.map(([u, c]) => `<span class="u ${c || ''}"><span class="n">${rolls('00')}</span>${u}</span>`).join('')}</div>`;
    const when = ph === 'tbd' && m.timeOnly ? `<span class="day">Día por confirmar</span><div class="time"><span class="t tn">${m.timeOnly}</span></div>
           <p class="sub">La liga ya publicó la hora${m.venue.pitch ? ' y la cancha' : ''}; falta el día. Apenas lo publique, aparecen la cuenta regresiva y el calendario.</p>`
      : ph === 'tbd' ? `<span class="big-t">Por confirmar</span><p class="sub">${m.inferred
        ? `La liga aún no publica el cruce, el día ni la hora. El rival sale de la tabla (${pos(m.home)}.° contra ${pos(m.away)}.°); apenas la liga lo confirme, esto se actualiza solo.`
        : m.cruce ? `${esc(m.home === ME ? m.away : m.home)} ganó la otra semifinal: el rival ya está definido. La liga aún no publica día, hora ni quién es local; apenas lo haga, aparece aquí sola.`
        : 'La liga aún no publica día ni hora. Apenas lo haga, aparece aquí sola.'}</p>`
      : ph === 'live' ? `<span class="day"><span class="now">En juego</span>Empezó a las ${hm(m.kick)}</span><div class="live"><span class="min tn" id="liveMin">0<sup>'</sup></span><span>de ${m.minutes} minutos</span></div><div class="prog" id="prog"><i></i></div>`
      : ph === 'done' ? `<span class="big-t">Terminado</span><p class="sub">El resultado aparece aquí apenas la liga lo publique.</p>`
      : `<span class="day">${ph === 'today' ? '<span class="now">Hoy</span>' : ''}${longDay(m.kick)}</span><div class="time"><span class="t tn">${hm(m.kick)}</span>${cdHtml(ph === 'today' ? [['h'], ['min'], ['s', 's']] : [['d'], ['h'], ['min'], ['s', 's']])}</div>
         <p class="sub">${m.format ? m.format + ' · ' : ''}${m.minutes}&nbsp;min de juego · termina a las ${hm(end)}</p><div class="wx" id="wx" hidden></div>`;
    const calOk = ph === 'pre' || ph === 'today';
    const cal = ph === 'tbd' ? `<div class="calw"><button class="big" aria-disabled="true" tabindex="-1">${I.cal}<span class="tx">Agregar al calendario<small>Se activa sola cuando haya hora</small></span></button></div>`
      : calOk ? `<div class="calw"><button class="big" id="calBtn">${I.cal}<span class="tx">${CAL}<small>Con aviso una hora antes</small></span></button>
          <div class="alt">¿Usas otra app? <a href="${esc(gcal(e))}" target="_blank" rel="noopener noreferrer" data-k="g">Google Calendar</a><button data-k="ics">Archivo .ics</button></div></div>` : '';

    const rr = row(rival), mr = row(ME);
    const stats = rr && mr ? [['Puntos', rr[7], mr[7]], ['Ganados', rr[2], mr[2]], ['Goles a favor', rr[5], mr[5]], ['Goles en contra', rr[6], mr[6], true]] : [];
    const tape = stats.map(([l, a, b, low]) => { const mx = Math.max(a, b, 1), lead = a === b ? '' : (low ? a < b : a > b) ? 'lead-l' : 'lead-r';
      return `<li class="${lead}"><span class="a tn rn">${rolls(+a)}</span><span class="bar l" aria-hidden="true"><i style="--v:${(a / mx).toFixed(3)}"></i></span><span class="lb">${l}</span><span class="bar r" aria-hidden="true"><i style="--v:${(b / mx).toFixed(3)}"></i></span><span class="b tn"><span class="rn">${rolls(+b)}</span></span></li>`; }).join('');
    /* form and head-to-head come from EVERY match we played in this league this season (all phases — the fixture list
       only holds the current phase); the match on show never counts */
    const season = ((m.lg === 'b' ? B : P).stats || {}).m || [], cur = 'F' + String(m.fecha).replace(/\D/g, '');
    const played = season.filter(x => x[0] !== cur), last = played.slice(-5), h2h = played.filter(x => x[1] === rival).pop();
    const res = x => x[3] > x[4] ? 'W' : x[3] < x[4] ? 'L' : 'D', fname = f => 'Fecha ' + String(f).replace(/\D/g, '');
    const said = x => ({W: 'ganamos', L: 'perdimos', D: 'empatamos'})[res(x)] + ` ${x[3]}–${x[4]}`;

    const ni = m.road.findIndex(n => n.k === 'now'), n = m.road.length;
    const road = m.road.map(s => `<div class="st ${s.k}${s.up ? ' up' : ''}">
        <span class="dt">${s.k === 'now' ? crest(s.crest, 30) : s.k === 'goal' ? (s.up ? I.upArr : I.cup) : `<span class="${s.r === 'mix' ? 'mix' : s.r ? 'R-' + s.r : ''}">${s.r === 'mix' ? I.flag : s.r ? ({W: 'G', D: 'E', L: 'P'})[s.r] : ''}</span>`}</span>
        <div class="txt"><span class="k">${esc(s.top)}</span><b class="tn">${s.title}</b><span class="s">${s.s}</span>${s.mini ? `<span class="mini" aria-hidden="true">${s.mini.map(r => `<i class="R-${r}"></i>`).join('')}</span>` : ''}</div></div>`).join('');

    root.innerHTML = `
    <h2 class="sr">Próximo partido: ${esc(m.home)} contra ${esc(m.away)}, ${esc(m.round)}, ${esc(m.league)}. ${m.kick ? `${longDay(m.kick)}, ${hm(m.kick)}` : 'Fecha y hora por confirmar'}. ${esc(m.venue.q)}.</h2>
    <div class="top"><div class="comp"><b>${esc(m.league)}</b><span><em>${esc(m.comp)}</em>${m.fecha && m.fecha !== m.round ? ` · ${esc(m.fecha)}` : ''}</span></div>${updMin != null ? `<span class="upd">Actualizado hace ${updMin < 1 ? 'un momento' : updMin < 60 ? updMin + '&nbsp;min' : Math.round(updMin / 60) + '&nbsp;h'}</span>` : ''}</div>

    <figure class="ph" style="margin:0"><div class="im"><img src="img/equipo.jpg" alt="El equipo con la copa de la Liga B" width="1200" height="1600" decoding="async" fetchpriority="high"></div>
      <div class="tags"><span class="tag">${esc(m.round)}</span>${ph === 'live' ? '<span class="tag hot">En juego</span>' : ph === 'today' ? '<span class="tag hot">Hoy</span>' : ''}</div>
      <figcaption class="vsb">${side(m.home, false)}<span class="vs" aria-hidden="true">VS</span>${side(m.away, true)}</figcaption></figure>

    <div class="info">
      <section aria-labelledby="whenL"><span class="lab" id="whenL">Cuándo</span>${when}${cal}</section>
      <section aria-labelledby="whereL"><span class="lab" id="whereL">Dónde</span>
        <h3 class="venue"><span class="w">${esc(m.venue.name)}</span></h3>
        <div class="area">${m.venue.pitch ? `<span class="pitch">${esc(m.venue.pitch)}</span>` : ''}${m.venue.area ? `<b>${esc(m.venue.area)}</b>` : ''}${m.noSide ? '' : `<span>${weHome ? 'Jugamos de local' : 'Jugamos de visita'}</span>`}</div>
        <div class="go"><a class="pill" href="${esc('https://www.google.com/maps/search/?' + new URLSearchParams({api: '1', query: m.venue.q}))}" target="_blank" rel="noopener noreferrer">${I.pin}Google Maps</a><a class="pill" href="${esc('https://waze.com/ul?' + new URLSearchParams({q: m.venue.q, navigate: 'yes'}))}" target="_blank" rel="noopener noreferrer">${I.nav}Waze</a><button class="pill ico" id="copy" aria-label="Copiar dirección">${I.copy}</button></div>
        <div class="arr">${arrive && (ph === 'pre' || ph === 'today') ? `<b class="tn rn">${rolls(hm(arrive))}</b><span>Llegada · ${m.warm}&nbsp;min antes del pitazo</span>` : `<b>${m.warm}&nbsp;min</b><span>antes del pitazo para llegar</span>`}</div>
      </section>
    </div>

    ${tape ? `<section class="sec" aria-labelledby="ttT">
      <div class="sh"><h3 id="ttT"><span class="w">Cara a cara</span></h3><span>${esc(m.tapeSub)}</span></div>
      <div class="tt-k"><span translate="no">${crest(rival, 26)}${esc(rival)}</span><span translate="no">Payasutros${crest(ME, 26)}</span></div>
      <ul class="tt">${tape}</ul>
      <div class="tt-f"><span>Nuestros últimos ${last.length} <span class="form">${last.map(x => `<i class="${res(x)}" title="${fname(x[0])} · vs ${esc(x[1])} · ${x[3]}-${x[4]}">${({W: 'G', D: 'E', L: 'P'})[res(x)]}</i>`).join('')}</span></span>
        <span>${h2h ? `Último cruce · <b>${fname(h2h[0])}, ${said(h2h)}</b>` : `Primer cruce con <b translate="no">${esc(rival)}</b> en la ${esc(m.league)} esta temporada`}</span></div>
    </section>` : ''}

    <section class="sec" aria-labelledby="rdT">
      <div class="sh"><h3 id="rdT"><span class="w">${esc(m.roadTitle)}</span></h3><span>${esc(m.roadSub)}</span></div>
      <div class="road" style="--n:${n};--p:${n > 1 ? (ni / (n - 1)).toFixed(4) : 0}"><div class="rl"></div><div class="fl"></div>${road}</div>
    </section>`;

    /* the clocks: countdown before, minute and progress while it's on */
    if (ph === 'pre' || ph === 'today') { const rs = [...root.querySelectorAll('.cd .rd')], today = ph === 'today';
      root._tick = () => { const ms = Math.max(0, m.kick - Date.now()), parts = today ? [Math.floor(ms / 36e5), Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60] : [Math.min(99, Math.floor(ms / 864e5)), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
        const v = parts.map(x => String(Math.min(99, x)).padStart(2, '0')).join(''); rs.forEach((r, i) => { r.dataset.to = v[i]; if (+r.dataset.d !== +v[i]) roll(r, +v[i]); }); if (ms <= 0) go(false); };
      weather(root.querySelector('#wx'), m); }
    if (ph === 'live') { const mn = root.querySelector('#liveMin'), pr = root.querySelector('#prog');
      root._tick = () => { const k = Math.min(1, (Date.now() - m.kick) / (m.minutes * 6e4)); mn.innerHTML = `${Math.max(1, Math.ceil(k * m.minutes))}<sup>'</sup>`; pr.style.setProperty('--k', k.toFixed(4)); if (k >= 1) go(false); }; }
    if (root._tick) render.t = setInterval(() => root.isConnected && root._tick(), 1000);

    /* calendar: one tap; the small links are there for anyone on a different app */
    const cb = root.querySelector('#calBtn');
    if (cb) {
      const success = () => { if (cb.classList.contains('done')) return; const was = cb.innerHTML; cb.classList.add('done'); cb.innerHTML = `${I.ck}<span class="tx">Agregado<small>Revisa tu calendario</small></span>`;
        setTimeout(() => { cb.classList.remove('done'); cb.innerHTML = was; }, 2600); };
      cb.addEventListener('click', () => { if (cb.classList.contains('done')) return; addToCalendar(e); success(); });
      root.querySelector('.alt [data-k=ics]').addEventListener('click', () => { saveIcs(e, PLAT === 'ios' ? 'ios' : 'file'); success(); });
      root.querySelector('.alt [data-k=g]').addEventListener('click', success);
      /* phones: the calendar floats in once the big button is off screen */
      dock.innerHTML = `<span class="t"><b>${esc(m.round)} vs <span translate="no">${esc(rival)}</span></b>${shortDay(m.kick)} · ${hm(m.kick)} · ${esc(m.venue.name)}</span><button tabindex="-1">${I.cal}Agregar</button>`;
      dock.querySelector('button').addEventListener('click', () => { addToCalendar(e); success(); toast('Partido agregado'); });
      const calw = root.querySelector('.calw'), db = dock.querySelector('button'); let pend = 0;
      const check = () => { pend = 0; const on = calw.getBoundingClientRect().bottom < 0; if (on !== dock.classList.contains('on')) { dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', String(!on)); db.tabIndex = on ? 0 : -1; } };
      const onScroll = () => { if (!pend) pend = requestAnimationFrame(check); };
      addEventListener('scroll', onScroll, {passive: true}); render.off = () => removeEventListener('scroll', onScroll); check();
    }
    root.querySelector('#copy').addEventListener('click', async () => toast(await copyText(m.venue.q) ? 'Dirección copiada' : m.venue.q));
  }

  /* ═════ motion ═════ */
  const OUT = 'cubic-bezier(.23,1,.32,1)', IO = 'cubic-bezier(.77,0,.175,1)';
  const A = (e, k, o) => e && e.animate(k, Object.assign({fill: 'both', easing: OUT}, o));
  function onView(el, fn) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), {threshold: .2}); io.observe(el); return io; }
  function hero(root) {
    const q = s => root.querySelector(s), qa = s => [...root.querySelectorAll(s)]; if (q('.rs')) return recap(root); if (!q('.ph')) return;
    A(q('.top'), [{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 700});
    A(q('.ph'), [{clipPath: 'inset(100% 0 0 0 round 24px)'}, {clipPath: 'inset(0 0 0 0 round 24px)'}], {duration: 1100, delay: 80, easing: IO});
    A(q('.ph .im img'), [{transform: 'scale(1.16)'}, {transform: 'scale(1)'}], {duration: 2000, delay: 80});
    qa('.tags .tag').forEach((t, i) => A(t, [{opacity: 0, transform: 'translateY(-6px)'}, {opacity: 1, transform: 'none'}], {duration: 600, delay: 900 + i * 60}));
    qa('.tm').forEach((tm, s) => { const r = tm.classList.contains('r'), d = 700 + s * 120;
      A(tm.querySelector('.c'), [{opacity: 0, transform: `translateX(${r ? 24 : -24}px) scale(.96)`}, {opacity: 1, transform: 'none'}], {duration: 800, delay: d});
      A(tm.querySelector('.side'), [{opacity: 0}, {opacity: 1}], {duration: 600, delay: d + 80});
      tm.querySelectorAll('h2 .ch').forEach((c, i) => A(c, [{transform: 'translateY(110%)'}, {transform: 'none'}], {duration: 850, delay: d + 100 + i * 30}));
      A(tm.querySelector('small'), [{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], {duration: 700, delay: d + 400}); });
    A(q('.vs'), [{opacity: 0, transform: 'scale(.96) translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 600, delay: 1150});
    qa('.info>section').forEach((s, k) => [...s.children].forEach((e, i) => A(e, [{opacity: 0, transform: 'translateY(14px)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: 1000 + k * 120 + i * 60})));
    A(q('.venue .w'), [{transform: 'translateY(105%)'}, {transform: 'none'}], {duration: 900, delay: 1200});
    settle(q('.arr'), 1500);
    const kp = q('.kp'); if (kp) { const it = [...kp.children]; it.forEach(c => A(c, [{opacity: 0}], {duration: 1}));
      onView(kp, () => { it.forEach((c, i) => A(c, [{opacity: 0, transform: 'translateY(14px)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: 120 + i * 90})); settle(kp, 260); });
      A(q('.nx'), [{opacity: 0}, {opacity: 1}], {duration: 800, delay: 1600}); }
    if (root._tick) setTimeout(() => root._tick(), 1300);
  }
  /* a calm spring (stiffness 170, damping 20), sampled into linear() so the browser runs it on the compositor */
  const SPR = (() => { if (!(window.CSS && CSS.supports('animation-timing-function', 'linear(0, 1)'))) return OUT;
    const k = 170, c = 20, w = Math.sqrt(k), z = c / (2 * w), wd = w * Math.sqrt(1 - z * z), p = [];
    for (let i = 0; i < 48; i++) { const t = .8 * i / 48; p.push((1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t))).toFixed(4)); }
    return `linear(${p.join(',')},1)`; })();
  /* the club's "rango esports" art (same as the season table): crystal division emblems, cup trophy and medal */
  function rsArt() {
    if (rsArt.v) return rsArt.v;
    const TIER = {
      'Ull':    {f: ['#E3E7EC', '#B4BCC7', '#8E98A5', '#5E6773', '#4A525D', '#323840'], core: '#10141A', m: ['#FFFFFF', '#9CA5B1', '#4B525C'], glow: '#C9D1DB', gem: null,      sym: 'bow',    orn: 0},
      'Tyr':    {f: ['#F7D2B0', '#E0A06C', '#C27B45', '#8A4A22', '#70391A', '#4E240C'], core: '#1E0D04', m: ['#FFE3C8', '#C88552', '#5C2D10'], glow: '#F0A877', gem: null,      sym: 'sword',  orn: 1},
      'Ragnar': {f: ['#D2E0EE', '#A6BCD6', '#7C98BA', '#5E7A9C', '#3A5677', '#2B4462'], core: '#0E1A2A', m: ['#FFFFFF', '#B9C6D6', '#5D6E83'], glow: '#E3EAF3', gem: '#EAF4FF', sym: 'axes',   orn: 2},
      'Thor':   {f: ['#B9CAFF', '#7F99FF', '#5774F0', '#2E4BD6', '#233BB0', '#17288A'], core: '#070C2E', m: ['#EEF3FF', '#9FB2F2', '#3A4C9C'], glow: '#8FA6FF', gem: '#4F7BFF', sym: 'hammer', orn: 3},
      'Odín':   {f: ['#FFEDB5', '#FFD978', '#E7B04A', '#D49A2C', '#8C5A12', '#6E430A'], core: '#2A1A03', m: ['#FFF5CF', '#F0C45A', '#8A5A0E'], glow: '#FFD66B', gem: '#E01434', sym: 'eye',    orn: 4}
    };
    const GEM = 'M60 8 102 31v61L60 132 18 92V31Z', FRAME = 'M60 3 107 28.5v66L60 137 13 94.5v-66Z';
    /* white symbols, drawn twice: a dark offset pass (depth) and the white pass */
    const SYM = {
      bow: (c, w) => `<path d="M49 38c12 8 12 48 0 56" fill="none" stroke="${c}" stroke-width="${w + 1}" stroke-linecap="round"/><path d="M49 38v56" stroke="${c}" stroke-width="1.6"/>
        <path d="M40 66h36" stroke="${c}" stroke-width="${w - 1}" stroke-linecap="round"/><path d="M82 66l-9-5v10Z" fill="${c}"/><path d="M40 66l-5-5M40 66l-5 5M45 66l-5-5M45 66l-5 5" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
      sword: (c) => `<path d="M60 30l5.5 7v33h-11V37Z" fill="${c}"/><path d="M44 70h32a3 3 0 0 1 0 6H44a3 3 0 0 1 0-6Z" fill="${c}"/><rect x="56.6" y="76" width="6.8" height="13" rx="1.6" fill="${c}"/><circle cx="60" cy="93" r="4.2" fill="${c}"/>`,
      axes: (c, w) => `<path d="M44 92 74 50M76 92 46 50" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
        <path d="M70 46c5-5 14-4 16 3 1 4 0 9-3 12-1-4-4-7-9-8Z" fill="${c}"/><path d="M50 46c-5-5-14-4-16 3-1 4 0 9 3 12 1-4 4-7 9-8Z" fill="${c}"/>`,
      hammer: (c) => `<path d="M42 40h36l4 4v12l-4 4H42l-4-4V44Z" fill="${c}"/><rect x="56.5" y="60" width="7" height="26" rx="2" fill="${c}"/><circle cx="60" cy="90" r="3.6" fill="none" stroke="${c}" stroke-width="2.6"/>`,
      eye: (c) => `<path d="M38 68s9-14 22-14 22 14 22 14-9 14-22 14-22-14-22-14Z" fill="${c}"/><path d="M60 38v8M47 42l4 6.5M73 42l-4 6.5M60 90v8" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`
    };
    const EYE = '<circle cx="60" cy="68" r="7.4" fill="#C8780C"/><circle cx="60" cy="68" r="3.2" fill="#120A02"/><circle cx="62.2" cy="65.8" r="1.4" fill="#fff"/>';
    const BOLT = '<path d="M80 74l-6 9h5l-5 9" fill="none" stroke="#FFD76A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    let badgeSeq = 0;
    function badgeSvg(name, big) {
      const t = TIER[name], id = 'em' + (badgeSeq++), M = `url(#${id}m)`, [c0, c1, c2, c3, c4, c5] = t.f;
      const mir = s => `${s}<g transform="translate(120 0) scale(-1 1)">${s}</g>`;
      const blades = t.orn >= 1 && t.orn <= 2 ? mir(`<path d="M18 44 1 54l17 8Z" fill="${M}"/><path d="M18 54 1 54l17 8Z" fill="#000" opacity=".22"/>` +
        (t.orn === 2 ? `<path d="M18 68 5 76l13 4Z" fill="${M}"/><path d="M18 76 5 76l13 4Z" fill="#000" opacity=".22"/>` : '')) : '';
      const wingL = t.orn === 3
        ? `<path d="M18 34-6 24l7 15-6 9 23 4Z"/><path d="M18 54-3 54l6 9-4 8 19-3Z"/><path d="M18 72 2 78l5 6 11-2Z"/>`
        : `<path d="M18 28-14 8l9 21-10 12 33 7Z"/><path d="M18 50-13 45l8 12-7 10 30-2Z"/><path d="M18 68-9 71l7 10-4 8 24-7Z"/><path d="M18 86 2 93l6 6 10-5Z"/>`;
      const wings = t.orn >= 3 ? `<g class="wing">${mir(`<g fill="${M}" stroke="rgba(0,0,0,.35)" stroke-width=".8" stroke-linejoin="round">${wingL}</g><g fill="#000" opacity=".18"><path d="M18 44-1 44l18 8Z"/></g>`)}</g>` : '';
      const crown = t.orn >= 4 ? `<path d="M40 24 35 3l13 10L60 0l12 13 13-10-5 21Z" fill="${M}" stroke="rgba(0,0,0,.35)" stroke-width=".8" stroke-linejoin="round"/><path d="M60 0l12 13-12 11Z" fill="#000" opacity=".16"/><circle cx="60" cy="13" r="3" fill="#E01434" stroke="#6E430A" stroke-width=".8"/>` : '';
      const halo = t.orn >= 4 && big ? `<g opacity=".5">${Array.from({length: 12}, (_, i) => `<path d="M60 66 58 -2h4Z" transform="rotate(${i * 30 + 15} 60 66)" fill="url(#${id}ray)"/>`).join('')}</g>` : '';
      const gem = t.gem ? `<path d="M60 121l6 6-6 7-6-7Z" fill="${t.gem}"/><path d="M60 121l6 6h-6Z" fill="#fff" opacity=".7"/><path d="M60 121l6 6-6 7-6-7Z" fill="none" stroke="${t.m[2]}" stroke-width="1"/>` : '';
      return `<svg class="b" viewBox="-14 -4 148 148" aria-hidden="true"><defs>
          <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.m[0]}"/><stop offset=".45" stop-color="${t.m[1]}"/><stop offset=".8" stop-color="${t.m[2]}"/><stop offset="1" stop-color="${t.m[1]}"/></linearGradient>
          <linearGradient id="${id}ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${t.glow}" stop-opacity="0"/><stop offset=".7" stop-color="${t.glow}" stop-opacity=".9"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></linearGradient>
          <clipPath id="${id}c"><path d="${GEM}"/></clipPath></defs>
        ${halo}${wings}${blades}
        <path d="${FRAME}" fill="${M}"/>
        <path d="${FRAME}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="1"/>
        <path d="M60 3 107 28.5" stroke="#fff" stroke-opacity=".8" stroke-width="1.2"/><path d="M60 3 13 28.5" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>
        <g clip-path="url(#${id}c)">
          <path d="M18 31 60 8v58Z" fill="${c0}"/><path d="M60 8 102 31 60 66Z" fill="${c1}"/><path d="M18 92V31l42 35Z" fill="${c2}"/>
          <path d="M102 31v61L60 66Z" fill="${c3}"/><path d="M60 132 18 92 60 66Z" fill="${c4}"/><path d="M102 92 60 132V66Z" fill="${c5}"/>
          <path d="M60 28 84 66 60 104 36 66Z" fill="${t.core}" opacity=".5"/>
          <path d="M60 28 84 66 60 104 36 66Z" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1"/>
          ${big ? `<g transform="skewX(-20)"><rect class="sheen" x="-30" y="-10" width="20" height="160" fill="#fff" opacity=".32"/></g>` : ''}
        </g>
        <path d="${GEM}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1"/>
        ${crown ? `<g transform="translate(0 -6)">${crown}</g>` : ''}
        <g transform="translate(1.2 2.2)" opacity=".55">${SYM[t.sym]('#05080D', 6)}</g>
        <g>${SYM[t.sym]('#fff', 5.6)}</g>
        ${t.sym === 'eye' ? EYE : ''}${t.sym === 'hammer' ? BOLT : ''}
        ${gem}
      </svg>`;
    }
    const FACET = {
      plata: ['#FFFFFF', '#DCE3EC', '#B6C1CE', '#8794A5', '#5E6A7A', '#3E4856', '#1C232C'],
      oro:   ['#FFF6D2', '#FFE08A', '#F3C65C', '#D49A2C', '#A8701A', '#6E430A', '#2A1A03'],
      orob:  ['#FFE9D8', '#F6C29E', '#E3A479', '#C27B45', '#94532A', '#5E2C10', '#241006'],
      gris:  ['#9A96A0', '#827E88', '#6A6670', '#55515B', '#423F48', '#2E2C33', '#141318']
    };
    const METAL = {oro: ['#FFF4C2', '#E6B84D', '#7A4E0B'], plata: ['#FFFFFF', '#C3CBD6', '#4F5865'], orob: ['#FFE0C2', '#C98652', '#5E3014'], gris: ['#8E8A94', '#56525C', '#26242A']};
    let uid = 0;
    const frameGrad = (id, k) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${METAL[k][0]}"/><stop offset=".45" stop-color="${METAL[k][1]}"/><stop offset=".8" stop-color="${METAL[k][2]}"/><stop offset="1" stop-color="${METAL[k][1]}"/></linearGradient>`;
    function trophySvg(kind = 'plata') {
      const id = 'tr' + (uid++), F = FACET[kind], M = `url(#${id}f)`, gemC = kind === 'gris' ? '#5A2630' : '#E0193A';
      // bowl facets: four vertical strips + a faceted underside meeting at the stem
      const T = [[22, 20], [41, 20], [60, 20], [79, 20], [98, 20]], Mi = [[28, 50], [43, 57], [60, 60], [77, 57], [92, 50]], B = [60, 76];
      const strip = [F[2], F[0], F[1], F[3]], under = [F[3], F[2], F[4], F[5]];
      let bowl = '';
      for (let i = 0; i < 4; i++) bowl += `<path d="M${T[i]} ${T[i + 1]} ${Mi[i + 1]} ${Mi[i]}Z" fill="${strip[i]}"/>`;
      for (let i = 0; i < 4; i++) bowl += `<path d="M${Mi[i]} ${Mi[i + 1]} ${B}Z" fill="${under[i]}"/>`;
      const handle = `<path d="M24 26 8 28 6 44l20 10" fill="none" stroke="${M}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 26 8 28 6 44" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" stroke-linejoin="round"/>`;
      return `<svg viewBox="0 0 120 140" aria-hidden="true"><defs>${frameGrad(id + 'f', kind)}
        <radialGradient id="${id}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <clipPath id="${id}k"><path d="M22 20H98L92 50 60 76 28 50Z"/></clipPath></defs>
        <ellipse cx="60" cy="133" rx="38" ry="5" fill="url(#${id}s)"/>
        ${handle}<g transform="translate(120 0) scale(-1 1)">${handle}</g>
        <path d="M20 16H100L98 20H22Z" fill="${M}"/><path d="M20 16H100" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>
        ${bowl}
        <path d="M22 20H98L92 50 60 76 28 50Z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>
        <path d="M60 34 67 43 60 52 53 43Z" fill="${gemC}"/><path d="M60 34 67 43H60Z" fill="#fff" opacity=".55"/><path d="M60 34 67 43 60 52 53 43Z" fill="none" stroke="${F[5]}" stroke-width=".9"/>
        <g clip-path="url(#${id}k)"><g transform="skewX(-18)"><rect class="sheen" x="-30" y="0" width="16" height="90" fill="#fff" opacity=".45"/></g></g>
        <path d="M55 76h10l-2 14h-6Z" fill="${F[2]}"/><path d="M60 76h5l-2 14h-3Z" fill="${F[4]}"/>
        <path d="M60 88l9 4-9 4-9-4Z" fill="${F[1]}"/><path d="M60 92h9l-9 4Z" fill="${F[4]}"/>
        <path d="M53 96h14l9 10H44Z" fill="${F[2]}"/><path d="M60 96h7l9 10H60Z" fill="${F[4]}"/><path d="M44 106h32" stroke="#fff" stroke-opacity=".4" stroke-width=".8"/>
        <path d="M34 108H60V128H28Z" fill="#2A2A31"/><path d="M60 108H86L92 128H60Z" fill="#101014"/><path d="M28 128H92" stroke="#000" stroke-opacity=".5" stroke-width="1"/>
        <path d="M31 117H89" stroke="${M}" stroke-width="2.4"/><path d="M34 108H86" stroke="#fff" stroke-opacity=".25" stroke-width=".8"/>
      </svg>`;
    }
    function medalSvg(kind = 'plata', num = 2) {
      const id = 'md' + (uid++), F = FACET[kind], M = `url(#${id}f)`;
      const c = [60, 126], R = 38, V = [0, 1, 2, 3, 4, 5].map(i => { const a = (-90 + i * 60) * Math.PI / 180; return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)].map(v => +v.toFixed(1)); });
      const shade = [F[1], F[2], F[4], F[5], F[3], F[0]];
      const facets = V.map((v, i) => `<path d="M${c} ${v} ${V[(i + 1) % 6]}Z" fill="${shade[i]}"/>`).join('');
      const O = V.map(([x, y]) => [c[0] + (x - c[0]) * 1.13, c[1] + (y - c[1]) * 1.13].map(v => +v.toFixed(1)));
      return `<svg viewBox="0 0 120 176" aria-hidden="true"><defs>${frameGrad(id + 'f', kind)}
        <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7E0B1F"/><stop offset=".35" stop-color="#C8102E"/><stop offset="1" stop-color="#E0193A"/></linearGradient>
        <clipPath id="${id}k"><path d="M${V.join(' ')}Z"/></clipPath></defs>
        <!-- ribbon: back strap, front strap, both gathered into a metal clasp; a ring hangs the medal from the clasp -->
        <path d="M92 0H72L58 66h14Z" fill="#8E0D24"/><path d="M84 0h-5L65 66h5Z" fill="#D9CFC2" opacity=".8"/>
        <path d="M28 0h20l14 66H48Z" fill="url(#${id}r)"/><path d="M36 0h5l14 66h-5Z" fill="#F6EFE6"/>
        <path d="M28 0h20l1.4 6.5H29.4Z" fill="#000" opacity=".2"/>
        <rect x="45" y="62" width="30" height="11" rx="2.5" fill="${M}"/><rect x="45" y="62" width="30" height="2" rx="1" fill="#fff" opacity=".6"/>
        <circle cx="60" cy="80" r="6" fill="none" stroke="${M}" stroke-width="3"/>
        <path d="M${O.join(' ')}Z" fill="${M}"/><path d="M${O.join(' ')}Z" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="1"/>
        ${facets}
        <path d="M60 104 78 126 60 148 42 126Z" fill="${F[6]}" opacity=".45"/>
        <g clip-path="url(#${id}k)"><g transform="skewX(-18)"><rect class="sheen" x="20" y="80" width="14" height="100" fill="#fff" opacity=".4"/></g></g>
        <path d="M${V.join(' ')}Z" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1"/>
        <text x="61.2" y="140.2" text-anchor="middle" font-size="36" font-weight="900" font-family="Inter Tight,system-ui" fill="#000" opacity=".45">${+num}</text>
        <text x="60" y="138.6" text-anchor="middle" font-size="36" font-weight="900" font-family="Inter Tight,system-ui" fill="#fff">${+num}</text>
      </svg>`;
    }
    return (rsArt.v = {badge: nm => TIER[nm] ? badgeSvg(nm, true) : '', trophy: trophySvg, medal: (k, num) => medalSvg(FACET[k] ? k : 'plata', num)});
  }
  /* the season as a rank-up (only transform and opacity move, each part plays when it comes into view):
     the emblem lands, charges and turns into the next division with a shockwave; the medal drops and swings on its ribbon;
     the line draws itself while the goal difference counts; the podium rises and the medals swing. Numbers change like Apple's
     numeric text: the old value lifts away, the new one rises in. */
  function recap(root) {
    const q = s => root.querySelector(s), qa = s => [...root.querySelectorAll(s)], D = between.rs; if (!D || !q('.rs')) return;
    const kill = el => el.getAnimations().forEach(x => x.cancel());
    const tick = (box, txt, up = true) => { if (!box) return; const k = [...box.children], last = k[k.length - 1]; if (last && last.textContent === String(txt)) return;
      k.slice(0, -1).forEach(o => o.remove()); const s = document.createElement('span'), y = up ? 1 : -1; s.textContent = txt; box.append(s);
      if (last) { kill(last); last.animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: `translateY(${-.2 * y}em) scale(.92)`}], {duration: 180, easing: OUT, fill: 'forwards'}).onfinish = () => last.remove(); }
      s.animate([{opacity: 0, transform: `translateY(${.2 * y}em) scale(.92)`}, {opacity: 1, transform: 'none'}], {duration: 520, easing: SPR}); };
    const hide = els => els.forEach(e => e && A(e, [{opacity: 0}], {duration: 1}));
    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
    A(q('.top'), [{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 700});

    /* the line: slide a finger sideways (or move the cursor, or use the arrows) and the bar above the chart tells the game
       under it. A vertical swipe still scrolls the page: the scrub only starts once the finger moves sideways. While the
       finger moves nothing is animated by script: the hairline and the dot follow through short CSS transitions. */
    const G = D.games, ch = q('.rs-ch'), plot = q('.rs-plot'), dts = qa('.rs-plot .dt'), vh = q('.rs-vh'), ro = q('.rs-ro');
    let sel = -1, ready = reduce;
    const crest = g => g.c ? `<img src="${esc(g.c)}" alt="" referrerpolicy="no-referrer" decoding="async">` : `<b class="mono">${esc(g.r.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase())}</b>`;
    const sg = v => v > 0 ? '+' + v : v < 0 ? '−' + Math.abs(v) : '0', cum = [0]; G.forEach((g, i) => cum.push(cum[i] + g.f - g.a));
    const xs = dts.map(d => parseFloat(d.style.left) / 100), base = ro ? ro.innerHTML : '';
    let W = 0, L = 0;
    const measure = () => { const r = plot.getBoundingClientRect(); W = r.width; L = r.left; };
    const idx = cx => { const f = (cx - L) / (W || 1); let best = 0, bd = 9; xs.forEach((x, i) => { const d = Math.abs(x - f); if (d < bd) { bd = d; best = i; } }); return best; };
    const pick = i => { if (!ready || i === sel || !ch) return;
      if (sel >= 0) dts[sel].classList.remove('on'); const prev = sel; sel = i;
      if (i < 0) { vh.classList.remove('on'); ro.innerHTML = base; ro.classList.remove('sel');
        ch.setAttribute('aria-valuenow', G.length); ch.setAttribute('aria-valuetext', `Diferencia de gol final ${sg(cum[G.length])}`); return; }
      if (!W) measure();
      const g = G[i], out = g.f > g.a ? 'Ganamos' : g.f < g.a ? 'Perdimos' : 'Empatamos';
      dts[i].classList.add('on');
      if (!ro.classList.contains('sel')) { ro.classList.add('sel'); ro.innerHTML = '<span class="cr"></span><span class="tx"><b class="tn"></b> <span class="ds"></span><small></small></span><span class="gd"><b class="tn tk"></b><small>en total</small></span>'; }
      const cr = ro.querySelector('.cr'), ck = g.c || g.r; if (cr.dataset.k !== ck) { cr.dataset.k = ck; cr.innerHTML = crest(g); }
      const sb = ro.querySelector('.tx b'); sb.textContent = `${g.f}–${g.a}`; sb.classList.toggle('won', g.f > g.a);
      ro.querySelector('.ds').textContent = `${out} ${g.f > g.a ? 'a' : 'con'} ${g.r}`; ro.querySelector('.tx small').textContent = `Partido ${i + 1} de ${G.length} · ${g.l} · ${g.rd}`;
      tick(ro.querySelector('.gd b'), sg(cum[i + 1]), i > prev);
      ch.setAttribute('aria-valuenow', i + 1); ch.setAttribute('aria-valuetext', `Partido ${i + 1}: ${out} ${g.f} a ${g.a} con ${g.r}, ${g.l}, ${g.rd}. Diferencia ${sg(cum[i + 1])}`); };
    if (ch) {
      /* a scrubber that follows the finger 1:1: the hairline and a ring ride the line exactly under the finger (no CSS
         transition, written once per frame), the nearest game pops, the readout updates in place and the phone ticks
         (vibrate on Android, the switch-haptic on iOS 18+). On release everything springs onto the chosen game.
         Touch uses touch events: once the finger moves sideways every move is preventDefault-ed, so a slightly diagonal
         drag can never turn into a page scroll and cancel the scrub; a vertical swipe still scrolls the page. */
      const pk = document.createElement('span'); pk.className = 'rs-pk'; pk.setAttribute('aria-hidden', 'true'); plot.append(pk);
      const pts = ((q('.rs-plot .lin') || {}).getAttribute?.('d') || '').match(/-?[\d.]+/g)?.map(Number) || [];
      const P = []; for (let k = 0; k + 1 < pts.length; k += 2) P.push([pts[k] / 100, pts[k + 1] / 100]);
      const n = P.length, tg = new Array(n).fill(0), sl = [];
      for (let k = 0; k < n - 1; k++) sl.push((P[k + 1][1] - P[k][1]) / ((P[k + 1][0] - P[k][0]) || 1e-6));
      for (let k = 1; k < n - 1; k++) tg[k] = sl[k - 1] * sl[k] <= 0 ? 0 : (sl[k - 1] + sl[k]) / 2;
      if (n > 1) { tg[0] = sl[0]; tg[n - 1] = sl[n - 2]; }
      for (let k = 0; k < n - 1; k++) { if (!sl[k]) { tg[k] = tg[k + 1] = 0; continue; } const a = tg[k] / sl[k], b = tg[k + 1] / sl[k], s = a * a + b * b; if (s > 9) { const u = 3 / Math.sqrt(s); tg[k] = u * a * sl[k]; tg[k + 1] = u * b * sl[k]; } }
      const yAt = f => { if (!n) return .5; if (f <= P[0][0]) return P[0][1]; for (let k = 1; k < n; k++) if (f <= P[k][0]) { const [x0, y0] = P[k - 1], [x1, y1] = P[k], h = x1 - x0 || 1e-6, s = (f - x0) / h, s2 = s * s, s3 = s2 * s;
        return (2 * s3 - 3 * s2 + 1) * y0 + (s3 - 2 * s2 + s) * h * tg[k - 1] + (-2 * s3 + 3 * s2) * y1 + (s3 - s2) * h * tg[k]; } return P[n - 1][1]; };
      const svg = q('.rs-plot svg'), ps = svg ? svg.querySelectorAll('path') : [];
      if (n > 1 && ps.length > 1) { const f2 = v => (v * 100).toFixed(2); let c = `M${f2(P[0][0])} ${f2(P[0][1])}`;
        for (let k = 0; k < n - 1; k++) { const [x0, y0] = P[k], [x1, y1] = P[k + 1], h = (x1 - x0) / 3; c += `C${f2(x0 + h)} ${f2(y0 + tg[k] * h)} ${f2(x1 - h)} ${f2(y1 - tg[k + 1] * h)} ${f2(x1)} ${f2(y1)}`; }
        ps[1].setAttribute('d', c); ps[0].setAttribute('d', c + 'L100 100L0 100Z'); }
      /* Robinhood-style focus: a dimmed copy sits under the chart; the bright one is clipped at the cursor */
      const dim = svg ? svg.cloneNode(true) : null; if (dim) { dim.classList.add('dim'); dim.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); svg.before(dim); }
      const clip = f => { if (!svg) return; svg.style.clipPath = f == null ? '' : `inset(-40px ${(100 - f * 100).toFixed(2)}% -40px -40px)`; dts.forEach((d, k) => d.classList.toggle('af', f != null && xs[k] > f + 1e-4)); };
      let H = 0; const meas = () => { measure(); H = plot.getBoundingClientRect().height; };
      const put = f => { f = Math.max(xs[0] ?? 0, Math.min(xs[xs.length - 1] ?? 1, f)); const x = f * W, y = yAt(f) * H;
        vh.style.transform = `translateX(${x.toFixed(1)}px)`; pk.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; };
      const glide = i => { if (i < 0) return; const f = xs[i], x = f * W, y = yAt(f) * H, from = [vh.style.transform, pk.style.transform];
        put(f); clip(f); cur = f; if (reduce) return;
        vh.animate([{transform: from[0] || 'none'}, {transform: `translateX(${x.toFixed(1)}px)`}], {duration: 520, easing: SPR});
        pk.animate([{transform: from[1] || 'none'}, {transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}], {duration: 520, easing: SPR}); };
      const hap = (() => { if (navigator.vibrate && !/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) return () => navigator.vibrate(4);
        const l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.setAttribute('switch', ''); c.tabIndex = -1;
        l.className = 'rs-hp'; l.setAttribute('aria-hidden', 'true'); l.append(c); ch.append(l); return () => l.click(); })();
      const show = on => { vh.classList.toggle('on', on); pk.classList.toggle('on', on); if (!on) { clip(null); cur = null; } };
      const at = cx => (cx - L) / (W || 1);
      let raf = 0, lx = 0, live = false, cur = null, last = 0;
      const lo = () => xs[0] ?? 0, hi = () => xs[xs.length - 1] ?? 1;
      const frame = now => { raf = 0; const tgt = Math.max(lo(), Math.min(hi(), at(lx))), dt = Math.min(48, now - (last || now)); last = now;
        cur = cur == null ? tgt : cur + (tgt - cur) * (1 - Math.exp(-dt / 38)); if (Math.abs(tgt - cur) < .0004) cur = tgt;
        put(cur); clip(cur); const i = idx(L + cur * W); if (i !== sel) { pick(i); if (live) hap(); }
        if (cur !== tgt) raf = requestAnimationFrame(frame); else last = 0; };
      const go = cx => { lx = cx; if (!raf) raf = requestAnimationFrame(frame); };
      /* mouse / pen */
      ch.addEventListener('pointerdown', e => { if (!ready || e.pointerType === 'touch') return; meas(); show(true); go(e.clientX); });
      ch.addEventListener('pointermove', e => { if (!ready || e.pointerType === 'touch') return; if (!W) meas(); show(true); go(e.clientX); });
      ch.addEventListener('pointerleave', e => { if (e.pointerType === 'touch') return; show(false); pick(-1); });
      /* touch */
      let sx = 0, sy = 0, st = 0, mode = '';
      ch.addEventListener('touchstart', e => { if (!ready || e.touches.length > 1) { mode = 'no'; return; } const t = e.touches[0]; meas(); sx = t.clientX; sy = t.clientY; st = performance.now(); mode = ''; }, {passive: true});
      ch.addEventListener('touchmove', e => { if (!ready || mode === 'no' || mode === 'v') return; const t = e.touches[0];
        if (!mode) { const dx = Math.abs(t.clientX - sx), dy = Math.abs(t.clientY - sy); if (dx < 4 && dy < 4) return;
          if (dy > dx * 1.2) { mode = 'v'; return; } mode = 'h'; live = true; show(true); hap(); }
        if (e.cancelable) e.preventDefault(); go(t.clientX); }, {passive: false});
      const end = e => { if (mode === 'h') { live = false; cancelAnimationFrame(raf); raf = 0; last = 0; const i = idx(lx); if (i !== sel) pick(i); glide(sel); }
        else if (!mode && e.type === 'touchend' && performance.now() - st < 500) { const t = e.changedTouches[0], i = idx(t.clientX);
          if (i === sel) { show(false); pick(-1); } else { pick(i); show(true); glide(i); hap(); } }
        mode = ''; };
      ch.addEventListener('touchend', end); ch.addEventListener('touchcancel', end);
      ch.addEventListener('keydown', e => { const k = e.key, n = G.length; if (!W) meas();
        if (k === 'ArrowRight' || k === 'ArrowUp') pick(sel < 0 ? 0 : Math.min(n - 1, sel + 1)); else if (k === 'ArrowLeft' || k === 'ArrowDown') pick(sel < 0 ? n - 1 : Math.max(0, sel - 1));
        else if (k === 'Escape' || k === 'Home') { show(false); pick(-1); return e.preventDefault(); } else return; e.preventDefault(); show(true); glide(sel); });
      ch.addEventListener('blur', () => { show(false); pick(-1); });
      document.addEventListener('pointerdown', e => { if (sel >= 0 && !e.composedPath().includes(ch)) { show(false); pick(-1); } });
      addEventListener('resize', () => { W = 0; if (sel >= 0) { meas(); put(xs[sel]); } }, {passive: true});
    }
    if (reduce) return;

    /* hero: the emblem lands, charges and turns into the next division */
    const hero = q('.rs-hero'), up = q('.rs-up'), st = q('.rs-st'), e0 = q('.rs-em.e0'), e1 = q('.rs-em.e1'), tier = q('.rs-tier'), fr = q('.rs-tier .fr'), bar = q('.rs-tier .tr i'), lit = q('.rs-tier .lit'), dial = q('.rs-dial'), chars = qa('.rs-h .ch');
    const ph = q('.rs-ph'), phi = q('.rs-ph img'), sub = q('.rs-sub'), rng = q('.rs-ring'), wave = q('.rs-wave'), fl = q('.rs-fl'), sp = qa('.rs-sp i');
    const tag = q('.rs-tag'), chv = q('.rs-tier .chv'), upc = q('.rs-tier .upc'), tr = q('.rs-tier .tr');
    hide([ph, e0, e1, sub, rng, tier, dial, tag]); chars.forEach(c => A(c, [{transform: 'translateY(110%)'}], {duration: 1}));
    onView(hero, () => {
      A(ph, [{opacity: 0, transform: 'translateY(24px) scale(.985)'}, {opacity: 1, transform: 'none'}], {duration: 1100, easing: SPR});
      A(phi, [{transform: 'scale(1.14)'}, {transform: 'none'}], {duration: 2600});
      if (!up) return;
      /* rank-up as a coin spin: the emblem lands, lifts a little (anticipation) and spins, Ragnar and Thor taking turns
         face-on while each half-turn gets slower, until Thor settles with a spring. Edge-on the flat emblems disappear, so no
         fades are needed between faces. Then Thor's wings open and a light runs across the crystal. No flashes, no rings. */
      const P3 = 'perspective(800px)', tf = (y, s, r) => `${P3} translateY(${y}px) scale(${s}) rotateY(${r}deg)`, shd = q('.rs-shd');
      A(e0, [{opacity: 0, transform: tf(40, .6, 0)}, {opacity: 1, transform: tf(0, 1, 0)}], {duration: 1100, delay: 320, easing: SPR});
      A(shd, [{opacity: 0, transform: 'scaleX(.5)'}, {opacity: 1, transform: 'none'}], {duration: 1100, delay: 320, easing: SPR});
      A(tier, [{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 700, delay: 650});
      let t = 1000;
      if (e1) {
        const T = 1750, F = {fill: 'forwards'};
        A(e0, [{transform: tf(0, 1, 0)}, {transform: tf(-12, 1.05, 0)}], {duration: 420, delay: T - 420, easing: IO, ...F});
        A(shd, [{opacity: 1, transform: 'none'}, {opacity: .55, transform: 'scaleX(.82)'}], {duration: 420, delay: T - 420, easing: IO, ...F});
        const half = [[e0, 0, 90, 170, 'cubic-bezier(.55,0,1,.45)'], [e1, -90, 90, 220, 'linear'], [e0, -90, 90, 290, 'linear']];
        let at = T; half.forEach(([el, a, b, d, ez]) => { A(el, [{opacity: 1, transform: tf(-12, 1.05, a)}, {opacity: 1, transform: tf(-12, 1.05, b)}], {duration: d, delay: at, easing: ez, ...F}); at += d; });
        A(e1, [{opacity: 1, transform: tf(-12, 1.05, -90)}, {opacity: 1, transform: tf(0, 1, 0)}], {duration: 1300, delay: at, easing: SPR, ...F});
        A(shd, [{opacity: .55, transform: 'scaleX(.82)'}, {opacity: 1, transform: 'none'}], {duration: 900, delay: at, easing: SPR, ...F});
        const land = at + 260, wing = e1.querySelector('.wing'), shn = e1.querySelector('.sheen');
        if (wing) A(wing, [{opacity: .2, transform: 'scale(.55)'}, {opacity: 1, transform: 'none'}], {duration: 1000, delay: land, easing: SPR, fill: 'backwards'});
        if (shn) A(shn, [{transform: 'translateX(0)'}, {transform: 'translateX(170px)'}], {duration: 1000, delay: land + 250, easing: IO});
        /* the rank bar fills while it spins; when Thor lands the new division lights up */
        if (bar) A(bar, [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {duration: at - T + 200, delay: T - 200, easing: IO, ...F});
        if (lit) A(lit, [{opacity: 0, transform: 'scale(1.4)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: land - 120, easing: SPR, ...F});
        if (fr) A(fr, [{opacity: 1}, {opacity: .4}], {duration: 600, delay: land - 120, ...F});
        /* arrows run along the line towards the new division while it spins; on landing the label pops and the chevrons pulse upwards */
        if (chv && tr) { const w = tr.offsetWidth; A(chv, [{opacity: 0, transform: 'translateX(-34px)'}, {opacity: 1, offset: .25}, {opacity: 1, offset: .75}, {opacity: 0, transform: `translateX(${w + 4}px)`}], {duration: 560, delay: T - 200, iterations: 3, easing: 'linear', fill: 'none'}); }
        if (tag) A(tag, [{opacity: 0, transform: 'translateY(10px) scale(.6)'}, {opacity: 1, transform: 'none'}], {duration: 950, delay: land - 60, easing: SPR});
        if (upc) { A(upc, [{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: land, easing: SPR});
          [...upc.querySelectorAll('path')].forEach((p, k) => A(p, [{opacity: 1}, {opacity: .2, offset: .45}, {opacity: 1}], {duration: 640, delay: land + 500 + (1 - k) * 160, iterations: 3, easing: 'ease-in-out', fill: 'none'})); }
        t = land + 120;
      }
      chars.forEach((c, i) => A(c, [{transform: 'translateY(110%)'}, {transform: 'none'}], {duration: 950, delay: t + i * 30, easing: SPR}));
      A(sub, [{opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: t + chars.length * 30 + 200});
    });

    /* cup: the medal drops and swings on its ribbon, a light runs over it; the way and the video come in */
    const cs = q('.rs-cup');
    if (cs) { const med = q('.rs-med'), hc = qa('.rs-cup h3 .ch'), sm = q('.rs-cup h3 small'), rows = qa('.rs-way li'), vid = q('.rs-vid'), shn = q('.rs-med .sheen');
      hide([med, sm, vid, ...rows]); hc.forEach(c => A(c, [{transform: 'translateY(110%)'}], {duration: 1}));
      onView(cs, () => {
        const sw = [[-70, -24, 0], [0, 15, .28], [0, -9, .46], [0, 5, .63], [0, -2.5, .8], [0, 1, .91], [0, 0, 1]];
        A(med, sw.map(([y, r, o], k) => ({opacity: k ? 1 : 0, transform: `translateY(${y}px) rotate(${r}deg)`, offset: o, easing: k ? 'ease-in-out' : 'cubic-bezier(.3,0,.6,1)'})), {duration: 2100, easing: 'linear'});
        if (shn) A(shn, [{transform: 'translateX(-50px)'}, {transform: 'translateX(110px)'}], {duration: 1100, delay: 1300, easing: IO});
        hc.forEach((c, i) => A(c, [{transform: 'translateY(110%)'}, {transform: 'none'}], {duration: 950, delay: 300 + i * 32, easing: SPR}));
        A(sm, [{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 700, delay: 700});
        rows.forEach((r, i) => A(r, [{opacity: 0, transform: 'translateY(16px)'}, {opacity: 1, transform: 'none'}], {duration: 900, delay: 850 + i * 120, easing: SPR}));
        if (vid) { A(vid, [{opacity: 0, transform: 'translateY(30px) scale(.97)'}, {opacity: 1, transform: 'none'}], {duration: 1100, delay: 500, easing: SPR});
          A(vid.querySelector('img'), [{transform: 'scale(1.14)'}, {transform: 'none'}], {duration: 2200, delay: 500});
          A(vid.querySelector('.pl'), [{opacity: 0, transform: 'scale(.5)'}, {opacity: 1, transform: 'none'}], {duration: 900, delay: 1100, easing: SPR}); }
      }); }

    /* the line draws itself from left to right (a cover slides away), each dot pops as the line reaches it
       and the number at the end counts the goal difference game by game */
    const ns = q('.rs-num');
    if (ns && ch) { const hc = qa('.rs-nh .ch'), sub = q('.rs-ns'), cv = q('.rs-cv'), end = q('.rs-end'), lab = qa('.rs-bl,.rs-zero,.rs-hint');
      plot.classList.add('pre'); hide([sub, end, ro, ...lab]); hc.forEach(c => A(c, [{transform: 'translateY(110%)'}], {duration: 1}));
      onView(ns, () => {
        hc.forEach((c, i) => A(c, [{transform: 'translateY(110%)'}, {transform: 'none'}], {duration: 950, delay: i * 26, easing: SPR}));
        A(sub, [{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 700, delay: 380});
        A(ro, [{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 700, delay: 460});
        lab.forEach(l => A(l, [{opacity: 0}, {opacity: 1}], {duration: 700, delay: 500}));
        const T0 = 650, DUR = 2100, W = plot.offsetWidth; plot.classList.remove('pre');
        A(cv, [{transform: 'translateX(0)'}, {transform: `translateX(${W + 80}px)`}], {duration: DUR, delay: T0, easing: 'linear'});
        A(end, [{opacity: 0, transform: 'translateX(-8px)'}, {opacity: 1, transform: 'none'}], {duration: 600, delay: T0});
        tick(end, '0');
        dts.forEach((d, i) => { const t = T0 + (d.offsetLeft + 40) / (W + 80) * DUR;
          A(d, [{opacity: 0, transform: 'scale(0)'}, {opacity: 1, transform: 'scale(1.6)', offset: .35}, {opacity: 1, transform: 'none'}], {duration: 650, delay: t, easing: OUT, fill: 'backwards'});
          setTimeout(() => { tick(end, sg(cum[i + 1]), cum[i + 1] >= cum[i]); if (i === dts.length - 1) ready = true; }, t + 60); });
      }); }

    /* podium: the steps rise from the floor (third, second, first), the counts run up, the medals drop and swing on their ribbons */
    const gs = q('.rs-gl');
    if (gs) { const pz = qa('.rs-pz'), rows = qa('.rs-rest li');
      pz.forEach(p => { hide([p.querySelector('.rs-md'), p.querySelector('.rs-pn'), p.querySelector('.rs-pf'), p.querySelector('.rs-pst small')]); A(p.querySelector('.rs-pst'), [{transform: 'scaleY(0)'}], {duration: 1}); tick(p.querySelector('.rs-pc'), 0); });
      hide(rows);
      onView(gs, () => {
        const ord = [...pz].sort((a, b) => b.className.localeCompare(a.className));   // p3, p2, p1
        ord.forEach((p, k) => { const d = 120 + k * 190, st = p.querySelector('.rs-pst'), c = p.querySelector('.rs-pc');
          const goal = +(p.getAttribute('aria-label').match(/: (\d+)/) || [0, 0])[1];
          A(st, [{transform: 'scaleY(0)'}, {transform: 'none'}], {duration: 1100, delay: d, easing: SPR});
          for (let v = 1; v <= goal; v++) setTimeout(() => tick(c, v), d + 200 + v * Math.min(70, 600 / goal));
          A(p.querySelector('.rs-pst small'), [{opacity: 0}, {opacity: 1}], {duration: 600, delay: d + 800});
          A(p.querySelector('.rs-pn'), [{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: d + 500, easing: SPR});
          A(p.querySelector('.rs-pf'), [{opacity: 0}, {opacity: 1}], {duration: 600, delay: d + 600});
          const sw = [[-60, -20, 0], [0, 13, .3], [0, -8, .48], [0, 4.5, .65], [0, -2, .81], [0, .8, .92], [0, 0, 1]];
          A(p.querySelector('.rs-md'), sw.map(([y, r, o], j) => ({opacity: j ? 1 : 0, transform: `translateY(${y}px) rotate(${r}deg)`, offset: o, easing: j ? 'ease-in-out' : 'cubic-bezier(.3,0,.6,1)'})), {duration: 1900, delay: d + 650, easing: 'linear'});
          const sh = p.querySelector('.rs-md .sheen'); if (sh) A(sh, [{transform: 'translateX(-50px)'}, {transform: 'translateX(110px)'}], {duration: 1000, delay: d + 1700, easing: IO}); });
        rows.forEach((r, i) => A(r, [{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'none'}], {duration: 800, delay: 900 + i * 90, easing: SPR}));
      }); }
    const nx = q('.rs .nx'); if (nx) { hide([nx]); onView(nx, () => A(nx, [{opacity: 0}, {opacity: 1}], {duration: 800})); }
  }
  function below(root) {
    const obs = [];
    root.querySelectorAll('.sec').forEach(sec => {
      const head = sec.querySelector('.sh'), w = head.querySelector('h3 .w'), sub = head.querySelector(':scope>span'), v = innerWidth <= 900;
      const rows = [...sec.querySelectorAll('.tt-k,.tt li,.tt-f')], bars = [...sec.querySelectorAll('.bar i')], fl = sec.querySelector('.fl'), steps = [...sec.querySelectorAll('.st')];
      A(w, [{transform: 'translateY(105%)'}], {duration: 1}); A(head, [{transform: 'scaleX(0)'}], {duration: 1, pseudoElement: '::after'});
      [sub, ...rows].forEach(e => A(e, [{opacity: 0}], {duration: 1})); bars.forEach(b => A(b, [{transform: 'scaleX(0)'}], {duration: 1}));
      steps.forEach(s => { A(s.querySelector('.dt'), [{opacity: 0, transform: 'scale(.6)'}], {duration: 1}); A(s.querySelector('.txt'), [{opacity: 0}], {duration: 1}); });
      if (fl) A(fl, [{transform: v ? 'scaleY(0)' : 'scaleX(0)'}], {duration: 1});
      obs.push(onView(sec, () => {
        A(w, [{transform: 'translateY(105%)'}, {transform: 'none'}], {duration: 900});
        A(head, [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {duration: 1100, easing: IO, pseudoElement: '::after'});
        A(sub, [{opacity: 0}, {opacity: 1}], {duration: 600, delay: 200});
        rows.forEach((e, i) => A(e, [{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'none'}], {duration: 700, delay: 160 + i * 60}));
        bars.forEach((b, i) => A(b, [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {duration: 1000, delay: 380 + Math.floor(i / 2) * 60, easing: IO}));
        settle(sec.querySelector('.tt'), 380);
        /* the road: the line runs to today and each stop lands as the line reaches it; the stops after today fade in quietly */
        if (steps.length) { const road = sec.querySelector('.road'), n = steps.length, ni = Math.max(0, steps.findIndex(s => s.classList.contains('now'))), run = 260 * Math.max(1, ni);
          if (fl) A(fl, [{transform: v ? 'scaleY(0)' : 'scaleX(0)'}, {transform: 'none'}], {duration: run, delay: 350, easing: 'cubic-bezier(.45,0,.25,1)'});
          steps.forEach((s, i) => { const t = 350 + (i <= ni ? (ni ? run * i / ni : 0) : run + 140 + (i - ni) * 110), now = i === ni;
            A(s.querySelector('.dt'), [{opacity: 0, transform: 'scale(.6)'}, {opacity: 1, transform: now ? 'scale(1.08)' : 'none', offset: now ? .7 : 1}, ...(now ? [{opacity: 1, transform: 'none'}] : [])], {duration: now ? 700 : 520, delay: t});
            A(s.querySelector('.txt'), [{opacity: 0, transform: v ? 'translateX(-8px)' : 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 600, delay: t + 80}); }); }
      }));
    });
    return obs;
  }
  let raf = 0; addEventListener('scroll', () => { if (raf || reduce) return; raf = requestAnimationFrame(() => { raf = 0; const im = R.querySelector('.ph .im'); if (!im) return;
    const r = im.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const k = Math.max(0, Math.min(1, -r.top / r.height));
    im.style.transform = `translate3d(0,${((r.top + r.height / 2 - innerHeight / 2) * -.06).toFixed(1)}px,0) scale(${(1 + k * .06).toFixed(4)})`; }); }, {passive: true});

  const scn = (location.search.match(/[?&]partido=(b|p|hoy|vivo)/) || [0, 'auto'])[1];
  let obs = [], io = null;
  function mount() {
    const root = R.getElementById('root'); obs.forEach(o => o && o.disconnect()); if (io) io.disconnect();
    root.getAnimations({subtree: true}).forEach(a => a.cancel()); render(scenario(scn));
    if (reduce) { root.querySelectorAll('.rd').forEach(r => roll(r, +r.dataset.to)); root._tick && root._tick(); return; }
    root.querySelectorAll('.info .rd').forEach(r => roll(r, +r.dataset.to)); root._tick && root._tick();
    obs = below(root);
    host.style.visibility = 'hidden';
    io = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect(); io = null; host.style.visibility = ''; hero(root); }, {threshold: 0, rootMargin: '0px 0px -12% 0px'});
    io.observe(host);
  }
  const go = () => mount();
  addEventListener('view', e => { if (e.detail === 'partido' || e.detail === 'inicio') mount(); });
  let started = false; const start = () => { if (!started) { started = true; mount(); } };
  if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(start); setTimeout(start, 700); } else start();
})();

})();
