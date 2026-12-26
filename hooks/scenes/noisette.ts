// Noisette : un chaton caramel original (yeux verts, foulard framboise) assis en bas à droite, avec sa pelote.
// Tout est vectoriel, animé en CSS. Le milieu reste vide pour laisser lire la conversation.

const FLOWER = `<g id="fl"><circle cx="0" cy="-11" r="9"/><circle cx="10" cy="-3" r="9"/><circle cx="6" cy="9" r="9"/><circle cx="-6" cy="9" r="9"/><circle cx="-10" cy="-3" r="9"/><circle r="6" fill="#ffd66b"/></g>`

// [x, y, échelle, couleur, durée, retard]
const FLOWERS: [number, number, number, string, number, number][] = [
  [110, 150, 1.3, '#f7b3c2', 11, 0],
  [300, 760, 0.9, '#c9b8f0', 14, -3],
  [190, 470, 0.7, '#a8dcc9', 12, -6],
  [520, 110, 0.8, '#ffd0a6', 15, -2],
  [1010, 90, 1.0, '#c9b8f0', 13, -8],
  [1430, 190, 1.4, '#f7b3c2', 16, -5],
  [1510, 480, 0.7, '#a8dcc9', 12, -1],
  [620, 900, 1.1, '#ffd0a6', 17, -9],
]

const flowers = FLOWERS.map(
  ([x, y, k, color, t, d]) =>
    `<g transform="translate(${x} ${y}) scale(${k})" opacity="0.6"><g style="animation:float ${t}s ease-in-out ${d}s infinite alternate"><use href="#fl" fill="${color}"/></g></g>`,
).join('\n')

const EYE = (x: number) =>
  `<g class="eye" style="transform-origin:${x}px 0px"><ellipse cx="${x}" cy="0" rx="17" ry="21" fill="#4f9d6b"/><ellipse cx="${x}" cy="1" rx="8" ry="16" fill="#33241d"/><circle cx="${x - 5}" cy="-8" r="5" fill="#fff"/></g>`

export const NOISETTE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><style>
  .eye{animation:blink 6s linear infinite}
  .tail{transform-origin:70px 120px;animation:wag 4s ease-in-out infinite alternate}
  .body{transform-origin:0px 150px;animation:breathe 4s ease-in-out infinite alternate}
  .ear{transform-origin:66px -62px;animation:flick 9s linear infinite}
  .ball{transform-origin:0px 0px;animation:roll 7s ease-in-out infinite alternate}
  @keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(0.08)}}
  @keyframes wag{from{transform:rotate(-7deg)}to{transform:rotate(12deg)}}
  @keyframes breathe{from{transform:scale(1,1)}to{transform:scale(1.012,1.022)}}
  @keyframes flick{0%,90%,96%,100%{transform:rotate(0deg)}93%{transform:rotate(9deg)}}
  @keyframes roll{from{transform:rotate(-25deg)}to{transform:rotate(35deg)}}
  @keyframes float{from{transform:translate(0px,-14px) rotate(-12deg)}to{transform:translate(8px,16px) rotate(14deg)}}
  @media (prefers-reduced-motion: reduce){*{animation:none !important}}
</style>
<defs>${FLOWER}</defs>
<rect width="1600" height="1000" fill="#fffdfc"/>
<ellipse cx="1380" cy="820" rx="430" ry="330" fill="#ffe3d3" opacity="0.6"/>
<ellipse cx="140" cy="140" rx="380" ry="260" fill="#f3e6fb" opacity="0.6"/>
<ellipse cx="800" cy="1090" rx="1200" ry="190" fill="#fbdfc9" opacity="0.7"/>
${flowers}
<g transform="translate(1365 780)">
  <ellipse cx="0" cy="152" rx="170" ry="22" fill="#8a5a3c" opacity="0.14"/>
  <g class="tail"><path d="M70 120C170 150 205 60 160 10" fill="none" stroke="#e29a5b" stroke-width="38" stroke-linecap="round"/><path d="M172 38C171 27 167 18 160 10" fill="none" stroke="#fff3e2" stroke-width="38" stroke-linecap="round"/></g>
  <g class="body">
    <path d="M-86 150C-112 60 -66 -30 0 -30C66 -30 112 60 86 150Z" fill="#eda965"/>
    <ellipse cx="0" cy="84" rx="46" ry="62" fill="#fff3e2"/>
    <ellipse cx="-34" cy="145" rx="30" ry="18" fill="#fff3e2"/>
    <ellipse cx="34" cy="145" rx="30" ry="18" fill="#fff3e2"/>
  </g>
  <g transform="translate(0 -92)">
    <path d="M-104 -30L-96 -130Q-90 -142 -78 -132L-26 -86Z" fill="#eda965"/>
    <path d="M-90 -55L-86 -112L-48 -80Z" fill="#f6a9a9"/>
    <g class="ear"><path d="M104 -30L96 -130Q90 -142 78 -132L26 -86Z" fill="#eda965"/><path d="M90 -55L86 -112L48 -80Z" fill="#f6a9a9"/></g>
    <ellipse cx="0" cy="0" rx="118" ry="96" fill="#eda965"/>
    <path d="M-22 -92L-14 -58M0 -96L0 -54M22 -92L14 -58" stroke="#c9763c" stroke-width="10" stroke-linecap="round" fill="none"/>
    <ellipse cx="0" cy="42" rx="58" ry="40" fill="#fff3e2"/>
    <g transform="translate(0 -4)">${EYE(-46)}${EYE(46)}</g>
    <path d="M-10 24Q0 18 10 24L0 36Z" fill="#d9776f"/>
    <path d="M0 36Q-8 52 -22 44M0 36Q8 52 22 44" fill="none" stroke="#7a4b35" stroke-width="4" stroke-linecap="round"/>
    <path d="M-66 30L-142 18M-66 44L-138 52M66 30L142 18M66 44L138 52" stroke="#b98a6c" stroke-width="3" stroke-linecap="round" fill="none"/>
    <circle cx="-78" cy="32" r="13" fill="#f6a9a9" opacity="0.6"/>
    <circle cx="78" cy="32" r="13" fill="#f6a9a9" opacity="0.6"/>
    <path d="M-68 76Q0 106 68 76L62 100Q0 126 -62 100Z" fill="#e11d3f"/>
    <path d="M30 100L62 96L58 146L38 134Z" fill="#be1833"/>
  </g>
</g>
<path d="M1150 918C1190 948 1230 900 1280 930" fill="none" stroke="#e83a56" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(1135 892)"><g class="ball"><circle r="38" fill="#e83a56"/><path d="M-34 -14Q0 8 34 -12M-36 8Q0 30 30 22M-12 -35Q14 0 4 36M14 -34Q34 -4 26 27" fill="none" stroke="#b91f3a" stroke-width="4" stroke-linecap="round"/></g></g>
</svg>`
