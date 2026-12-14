// Coordinates are in the scene's local space. Each model sits on the same
// diamond-shaped plinth so the connector ports align across different scenes.
const repeat = (n: number, draw: (i: number) => string) => Array.from({ length: n }, (_, i) => draw(i)).join("");
const path = (d: string, fill: string, stroke = "none", width = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
const group = (x: number, y: number, body: string, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
const light = "#85f6ff";
const gold = "#ffb85a";
const cyan = "#21cbff";
const dot = (x: number, y: number, r: number, fill = light) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
function block(x: number, y: number, w: number, h: number, metal = false) {
  const d = w * 0.48;
  return group(x, y,
    path(`M0 0l${-w} ${-d}v${h}l${w} ${d}Z`, metal ? "url(#alloy)" : "url(#left)", "#47789c") +
    path(`M0 0l${w} ${-d}v${h}l${-w} ${d}Z`, metal ? "#437292" : "url(#right)", "#30638b") +
    path(`M0 0L${-w} ${-d} 0 ${-2*d} ${w} ${-d}Z`, metal ? "url(#ice)" : "url(#top)", metal ? "#daffff" : "#76b9dc"));
}

function rack(x: number, y: number, n: number) {
  return group(x, y, repeat(n, i => group(0, -i*30,
    block(0, 0, 66, 26, i === n-1) +
    '<g transform="matrix(1 .48 0 1 -60 -24)"><rect width="54" height="16" rx="3" fill="#031121"/>' +
    repeat(7, j => path(`M${5+j*4} 4v8`, "none", "#5885a0", 2)) +
    dot(40, 8, 2, i%2 ? gold : cyan) + dot(48,8,2) + '</g>' +
    path("M5 9l54 -26M5 15l38 -18", "none", i===n-1 ? "#22476c" : "#438ab0", 2))));
}

function store(x: number, y: number) {
  return group(x,y, repeat(3, i => group(0, -34*i,
    path("M-60 0v25a60 25 0 0 0 120 0V0", "url(#drum)", "#598cbb") +
    '<ellipse rx="60" ry="25" fill="url(#ice)" stroke="#defaff"/>' +
    '<ellipse rx="50" ry="19" fill="url(#top)" stroke="#548bb7"/>' +
    path("M-59 22a59 24 0 0 0 118 0","none",cyan,2) + dot(25,32,2) + dot(33,30,2,gold))) +
    '<ellipse cy="-68" rx="35" ry="13" fill="none" stroke="#45d5ff" stroke-width="2"/>');
}

function screen(x: number, y: number) {
  return group(x,y,block(0,54,42,6,true) + block(0,24,12,32,true) +
    '<g transform="matrix(1 .38 0 1 -90 -128)">' +
    '<rect x="6" y="-4" width="184" height="122" rx="9" fill="url(#alloy)" stroke="#cdf6ff"/>' +
    '<rect width="184" height="122" rx="9" fill="#071728" stroke="#6ba9dd" stroke-width="2"/>' +
    '<rect x="8" y="8" width="168" height="105" rx="4" fill="url(#display)"/>' +
    repeat(3,i=>dot(17+i*7,16,2,i===0?gold:cyan)) +
    repeat(4,i=>path(`M16 ${33+i*16}h151`,"none","#21577c")) +
    path("M17 74l21 -18 16 7 16 -19 24 10 25 -24 17 10 30 -14","none",light,3) +
    repeat(14,i=>path(`M${20+i*11} 105v-${7+(i*11)%24}`,"none",i%4===0?gold:cyan,6)) + '</g>');
}

function documentModel() {
  return repeat(3,i=>group(-54+i*13,-130+i*12,
    '<g transform="skewY(22)"><rect width="106" height="134" rx="7" fill="url(#ice)" stroke="#5985a9" stroke-width="2"/>' +
    path("M14 21h44","none","#087fab",8) +
    repeat(5,j=>path(`M14 ${43+j*12}h${j===4?40:76}`,"none","#577da3",4)) +
    path("M65 111l7 7 18 -21","none","#00778b",5) + "</g>"));
}

function processor() {
  return block(0,33,90,12) + repeat(8,i=> {
    const x=12+i*9;
    return path(`M${x} ${33-x*.48}l-10 -5M${-x} ${33-x*.48}l10 -5`, "none",gold,4);
  }) + block(0,9,65,14,true) + block(0,-7,54,12) +
    repeat(3,i=>block(0,-30-i*33,31,22,i===2)) +
    repeat(3,i=>path(`M-25 ${-26-i*33}l25 12 25 -12`,"none",light,2));
}

function machine() {
  return group(-42,0,rack(0,0,4),.8) + group(44,6,
    block(0,0,57,45,true) +
    '<g transform="matrix(1 .48 0 1 -60 -79)">' +
    '<rect width="94" height="65" rx="10" fill="url(#alloy)" stroke="#d1f5ff"/>' +
    repeat(9,i=>path(`M${10+i*8} 5v55`,"none","#153c62",4)) +
    '<ellipse cx="96" cy="32" rx="23" ry="34" fill="url(#top)" stroke="#7eafcb" stroke-width="3"/>' +
    '<ellipse cx="97" cy="32" rx="13" ry="21" fill="#061324" stroke="#ffb85a" stroke-width="3"/></g>' +
    block(0,-69,19,24,true) + dot(-11,-62,3,gold));
}

function gateway() {
  return rack(0,13,2) + group(0,-66,
    path("M0 -71L56 -50V-5Q56 39 0 66Q-56 39 -56 -5V-50Z","url(#top)",light,3) +
    path("M0 -61L46 -43V-6Q46 29 0 55Z","#14679b") +
    path("M-25 -6l18 19 32 -37","none",light,8));
}

function network() {
  return path("M-69 -4L0 -91 69 -4 0 31Z M0 -91V31M-69 -4H69","none",cyan,3) +
    [[0,-91],[-69,-4],[69,-4],[0,31]].map(([x,y],i)=>
      block(x,y,32,22,i===0)+dot(x,y-15,7,i===0?gold:light)).join("");
}

function parcels() {
  const parcel = (x: number, y: number) => group(x, y,
    block(0, 0, 43, 40, true) +
    path("M-26 -29l43 21v21l10 -5v-21l-43 -21Z", gold) +
    path("M-35 -4l19 9v14l-19 -9Z", "#174369") +
    path("M-32 1l13 6m-13 -1l8 4", "none", light, 2));
  return parcel(0, -52) + parcel(-45, -29) + parcel(45, -29) + parcel(0, -6);
}

function phone() {
  return '<g transform="skewY(18)">' +
    '<rect x="-42" y="-142" width="96" height="171" rx="14" fill="url(#alloy)" stroke="#cef3ff"/>' +
    '<rect x="-49" y="-137" width="96" height="171" rx="14" fill="#07162a" stroke="#81d9fa" stroke-width="2"/>' +
    '<rect x="-42" y="-120" width="82" height="132" rx="6" fill="url(#display)"/>' +
    path("M-28 -100h54M-28 -88h30M-28 -76h42", "none", cyan, 5) +
    dot(0, -34, 23, "#126581") + path("M-13 -34l9 9 17 -19","none",light,5) +
    path("M-12 22h24","none","#9bcfe3",3) + "</g>";
}

function gridPanel(calendar: boolean) {
  const cols = calendar ? 5 : 3;
  const step = 120 / cols;
  return '<g transform="translate(-74 -133) skewY(19)">' +
    '<rect x="6" y="-4" width="148" height="123" rx="10" fill="url(#alloy)"/>' +
    '<rect width="148" height="123" rx="9" fill="url(#ice)" stroke="#90d9ff" stroke-width="2"/>' +
    path("M0 8Q0 0 8 0H140Q148 0 148 8V29H0Z", calendar ? "#ed942f" : "#008472") +
    (calendar ? repeat(4, i => path(`M${26+i*32} -7v22`, "none", "#16304a", 7))
      : path("M15 15h51", "none", light, 5)) +
    repeat(cols*4, i => {
      const x = 14 + (i%cols)*step;
      const y = 39 + Math.floor(i/cols)*19;
      return `<rect x="${x}" y="${y}" width="${step-4}" height="15" rx="2" fill="${i===8?"#0c7a96":"#769ebc"}"/>`;
    }) + "</g>";
}

const models = {
  calendar: () => gridPanel(true), sheet: () => gridPanel(false),
  parcels, phone,
  machine, screen: () => screen(0,0), document: documentModel, gateway, processor, network,
  database: () => store(0,-14), servers: () => rack(0,12,4),
  cluster: () => group(-41,-17,rack(0,0,4),.79)+group(44,18,store(0,0),.82),
  analytics: () => screen(-15,-3)+group(68,23,store(0,0),.58),
};

export type Model = keyof typeof models;

export function isometric(model: Model) {
  return '<ellipse cy="34" rx="130" ry="58" fill="#000917" opacity=".7" filter="url(#blur)"/>' +
    block(0,53,127,19) + path("M-125 4L0 64 125 4","none",cyan,2) +
    block(0,48,123,6) + path("M-105 -11L0 39 105 -11 0 -61Z","none","#4888aa") +
    models[model]();
}

export function gradients() {
  const ramps = {
    top: ["#173351","#3b6386","#0a2038"], left:["#153e62","#071329"],
    right:["#0b1d31","#204267"], ice:["#f4fdff","#a6cbe9","#f1fffe"],
    alloy:["#6793b9","#d9efff","#719ac0"], display:["#0e3857","#041727"],
    drum:["#0a1930","#35618c","#112f4e","#061226","#265b89"],
    backdrop:["#050f20","#0d2840","#041225"], panel:["#10283e","#08172c"],
  };
  return Object.entries(ramps).map(([id,colors]) =>
    `<linearGradient id="${id}" y2="${id==="drum"?"0%":"90%"}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join("")}</linearGradient>`).join("");
}
