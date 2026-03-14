import { useState, useEffect } from "react";

// ─── DATA ─────────────────────────────────────────────────
const SK = "foncim-listings-v3";
const SN = "foncim-news-v3";

const DEF_LIST = [
  { id:"1", title:"Coeur des Crêtes PA7", cat:"logements", city:"Bretteville-sur-Odon", dept:"14", price:169000, sMin:38.88, sMax:281.44, status:"travaux_en_cours", tags:["Locaux d'activité","Logements neufs","tertiaire"], types:["Appartement","Bureau","Cave","Commerce","Stationnement"], img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80", desc:"Résidence idéalement positionnée dans le quartier des Crêtes. Appartements, bureaux et commerces dans un cadre contemporain haut de gamme.", featured:true, date:"2026-01-10" },
  { id:"2", title:"Le Clos du Marronnier", cat:"logements", city:"Ifs", dept:"14", price:204900, sMin:59.37, sMax:63.63, status:"nouveauté", tags:["Nouveauté"], types:["Appartement","Stationnement"], img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80", desc:"Petite résidence de charme au cœur du bourg d'Ifs. Appartements T3 lumineux avec stationnement privatif.", featured:true, date:"2026-01-20" },
  { id:"3", title:"Allée Vasarely", cat:"logements", city:"Blainville-sur-Orne", dept:"14", price:299000, sMin:84.38, sMax:84.38, status:"travaux_en_cours", tags:["Travaux en cours"], types:["Appartement"], img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80", desc:"Appartements T4 de grand standing avec vue dégagée, à proximité des commerces et transports en commun.", featured:true, date:"2026-02-01" },
  { id:"4", title:"Epilogue", cat:"logements", city:"Carpiquet", dept:"14", price:175900, sMin:38.34, sMax:84.44, status:"travaux_en_cours", tags:["Travaux en cours"], types:["Appartement"], img:"https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&q=80", desc:"Résidence contemporaine en entrée de bourg. Du T2 au T4, finitions soignées et espaces optimisés.", featured:false, date:"2026-02-10" },
  { id:"5", title:"Mélisande", cat:"logements", city:"Ifs", dept:"14", price:311000, sMin:85.55, sMax:92.11, status:"dernières_opportunités", tags:["Dernières opportunités"], types:["Appartement"], img:"https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80", desc:"Dernières opportunités dans cette belle résidence. T4 spacieux avec terrasse ou jardin privatif.", featured:false, date:"2025-11-01" },
  { id:"6", title:"Les Audacieuses — Tranche 2", cat:"terrains", city:"Saint-Vigor-le-Grand", dept:"14", price:60000, sMin:328, sMax:723, status:"nouveauté", tags:["Nouveauté"], types:["Terrain individuel"], img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80", desc:"Terrains viabilisés dans un cadre verdoyant, idéals pour la construction individuelle. Toutes orientations disponibles.", featured:true, date:"2026-01-05" },
  { id:"7", title:"Zac Le Grand Clos 4", cat:"terrains", city:"Bretteville-sur-Laize", dept:"14", price:59000, sMin:350, sMax:452, status:"nouveauté", tags:["Nouveauté"], types:["Terrain individuel"], img:"https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=600&q=80", desc:"Lotissement aménagé dans un cadre calme et résidentiel. Terrains plats, tout à l'égout, fibre optique.", featured:true, date:"2026-01-25" },
  { id:"8", title:"Les Allées de l'Harmonie 1", cat:"terrains", city:"Bretteville-l'Orgueilleuse", dept:"14", price:79000, sMin:333, sMax:547, status:"nouveauté", tags:["Nouveauté"], types:["Terrain individuel"], img:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80", desc:"Parcelles viabilisées avec accès direct aux commodités dans un environnement résidentiel qualitatif.", featured:false, date:"2026-02-05" },
  { id:"9", title:"Le Triangle des Crêtes ML A8", cat:"entreprise", city:"Bretteville-sur-Odon", dept:"14", price:468000, sMin:306, sMax:306, status:"travaux_en_cours", tags:["Locaux d'activité"], types:["Local activités"], img:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", desc:"Local d'activité neuf dans la ZAC des Crêtes. Accès poids lourds, hauteur sous plafond 7m, quai de chargement.", featured:true, date:"2026-01-15" },
  { id:"10", title:"Epure", cat:"entreprise", city:"Fleury-sur-Orne", dept:"14", price:null, sMin:89, sMax:302, status:"travaux_en_cours", tags:["tertiaire","Locaux d'activité"], types:["Bureau","Commerce","Stationnement"], img:"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80", desc:"Ensemble tertiaire de standing avec bureaux modulables et commerces en pied d'immeuble. Certifié HQE.", featured:false, date:"2026-01-30" },
  { id:"11", title:"A9 Goodwood", cat:"entreprise", city:"Bretteville-sur-Odon", dept:"14", price:null, sMin:481, sMax:481, status:"nouveauté", tags:["Locaux d'activité"], types:["Local commercial"], img:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80", desc:"Local commercial neuf en rez-de-chaussée d'une résidence mixte. Vitrine sur avenue passante.", featured:false, date:"2026-02-08" },
];

const DEF_NEWS = [
  { id:"n1", title:"Salon Home Days 2025", date:"2025-11-21", exc:"Retrouvons-nous au salon Home Days du 21 au 23 novembre pour parler de votre projet immobilier !", img:"https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&q=80" },
  { id:"n2", title:"Inauguration de l'aire de jeux des Terrasses de Fleury", date:"2025-09-10", exc:"Un nouvel espace de jeux convivial vient d'être inauguré au cœur du quartier des Terrasses à Fleury-sur-Orne.", img:"https://images.unsplash.com/photo-1535572290543-960a8046f5af?w=500&q=80" },
  { id:"n3", title:"Journée de cohésion 2025", date:"2025-06-27", exc:"Le 27 juin, toute l'équipe s'est retrouvée pour une journée de cohésion mêlant jeu de piste et découvertes culturelles.", img:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80" },
  { id:"n4", title:"Pose de la première pierre — résidence Epilogue", date:"2025-05-15", exc:"Un nouveau chapitre qui vient finaliser un nouveau quartier d'entrée de bourg à Carpiquet.", img:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&q=80" },
];

const REFS = [
  { id:"r1", t:"Le Parthénon", cat:"Logements neufs", city:"Blainville-sur-Orne (14)", desc:"38 appartements du 2 au 4 pièces, avec balcon, terrasse ou jardin privatif.", img:"https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&q=80" },
  { id:"r2", t:"Le Val", cat:"Logements neufs", city:"Carpiquet (14)", desc:"Les appartements ont fait l'objet de toutes les attentions pour offrir un cadre de vie convivial.", img:"https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=400&q=80" },
  { id:"r3", t:"Les Terrasses de l'étang", cat:"Logements neufs", city:"Fleury-sur-Orne (14)", desc:"110 logements collectifs répartis dans 4 bâtiments et 18 maisons de ville.", img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { id:"r4", t:"Le Haras", cat:"Logements neufs", city:"Marly-la-Ville (95)", desc:"Appartements et maisons dans un cadre verdoyant à moins de 30km de Paris.", img:"https://images.unsplash.com/photo-1596452741313-8f0f81a9de71?w=400&q=80" },
];

// ─── UTILS ────────────────────────────────────────────────
function load(key, def) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : def;
  } catch { return def; }
}
function save(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}

const STATUS_MAP = {
  nouveauté: { label:"Nouveauté", bg:"#27ae60" },
  travaux_en_cours: { label:"Travaux en cours", bg:"#e67e22" },
  dernières_opportunités: { label:"Dernières opportunités", bg:"#e74c3c" },
  livré: { label:"Livré", bg:"#95a5a6" },
  démarrage_travaux: { label:"Démarrage travaux", bg:"#f1c40f", col:"#333" },
};
const TAG_BG = { "Nouveauté":"#27ae60","Travaux en cours":"#e67e22","Dernières opportunités":"#e74c3c","Locaux d'activité":"#e67e22","tertiaire":"#2c3e50","Logements neufs":"#27ae60" };
const CATS = [{ key:"logements",label:"Logements neufs"},{ key:"terrains",label:"Terrains à bâtir"},{ key:"entreprise",label:"Immobilier d'Entreprise"}];
const BUDGETS = [{ l:"100 000 € – 150 000 €",mn:100000,mx:150000},{l:"150 000 € – 200 000 €",mn:150000,mx:200000},{l:"200 000 € – 300 000 €",mn:200000,mx:300000},{l:"+ 300 000 €",mn:300000,mx:Infinity}];
const ALL_TYPES = ["Appartement","Maison","Bureau","Local commercial","Cave","Stationnement","Terrain individuel","Service","Entrepôt","Duplex","Local activités"];

const fp = p => p ? new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(p) : "Prix sur demande";
const fd = s => new Date(s).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});

// ─── CSS ──────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Montserrat',sans-serif;color:#1a1a2e;background:#fff;font-size:14px;line-height:1.5}
button,a{cursor:pointer;font-family:inherit}
img{display:block}
input,select,textarea{font-family:inherit}

/* HEADER */
.H{position:sticky;top:0;z-index:999;background:#fff;border-bottom:1px solid #e5e5e5;box-shadow:0 1px 3px rgba(0,0,0,.05)}
.Hi{max-width:1280px;margin:0 auto;padding:0 20px;height:68px;display:flex;align-items:center}
.Hlogo{display:flex;align-items:center;gap:9px;cursor:pointer;margin-right:32px;flex-shrink:0;border:none;background:none}
.Hlbox{width:40px;height:40px;background:#1c3a2d;border-radius:5px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:12px;flex-shrink:0}
.Hlname{font-size:16px;font-weight:900;color:#1c3a2d;letter-spacing:.3px;white-space:nowrap}
.Hnav{display:flex;align-items:center;gap:2px;flex:1;overflow:visible}
.Hni{position:relative}
.Hnl{padding:8px 11px;font-size:12.5px;font-weight:600;color:#333;border-radius:4px;cursor:pointer;display:flex;align-items:center;gap:4px;white-space:nowrap;border:none;background:none;transition:color .15s}
.Hnl:hover{color:#1c3a2d}
.Harr{font-size:8px;opacity:.5}
.Hdd{display:none;position:absolute;top:calc(100% + 4px);left:0;background:#fff;border:1px solid #e0e0e0;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.09);min-width:200px;padding:5px 0;z-index:1000}
.Hni:hover .Hdd{display:block}
.Hdd a{display:block;padding:9px 16px;font-size:12.5px;color:#333;font-weight:500;cursor:pointer;transition:background .12s,color .12s;white-space:nowrap}
.Hdd a:hover{background:#f4f9f6;color:#1c3a2d}
.Hr{display:flex;align-items:center;gap:0;margin-left:auto;flex-shrink:0}
.Hbtn{display:flex;align-items:center;gap:6px;padding:7px 12px;font-size:12.5px;font-weight:600;color:#2c2c2c;border:none;background:none;cursor:pointer;white-space:nowrap;border-radius:4px;transition:color .15s}
.Hbtn:hover{color:#1c3a2d}
.Hdot{width:20px;height:20px;border-radius:50%;background:#e8e8e8;display:flex;align-items:center;justify-content:center;font-size:9px;flex-shrink:0}
.Hdot.g{background:#27ae60;color:#fff}
.Hcbtn{background:#1c3a2d;color:#fff;border:none;padding:9px 18px;border-radius:4px;font-size:12.5px;font-weight:700;cursor:pointer;transition:opacity .15s;white-space:nowrap;margin-left:4px}
.Hcbtn:hover{opacity:.88}
.Hpro{position:relative}
.Hpro-panel{display:none;position:absolute;top:calc(100% + 4px);right:0;background:#fff;border:1px solid #e0e0e0;border-radius:7px;box-shadow:0 10px 28px rgba(0,0,0,.11);width:280px;padding:16px;z-index:1000}
.Hpro:hover .Hpro-panel{display:block}
.Plab{font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}
.Ptit{font-size:13px;font-weight:700;color:#1a1a2e;margin-bottom:9px;line-height:1.3}
.Plink{display:block;padding:8px 14px;background:#1c3a2d;color:#fff;border-radius:4px;font-size:12.5px;font-weight:700;text-align:center;cursor:pointer;transition:opacity .15s;border:2px solid #1c3a2d}
.Plink:hover{opacity:.88}
.Plink.o{background:#fff;color:#1c3a2d}
.Plink.o:hover{background:#f4f9f6;opacity:1}
.Pdiv{height:1px;background:#f0f0f0;margin:12px 0}

/* HERO */
.hero{background:#fff;padding:40px 0 0}
.herow{max-width:1280px;margin:0 auto;padding:0 20px}
.herot{font-size:28px;font-weight:900;color:#1a1a2e;line-height:1.22;margin-bottom:24px;max-width:660px}
.herogg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.hc{position:relative;height:240px;border-radius:7px;overflow:hidden;cursor:pointer}
.hc img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.hc:hover img{transform:scale(1.04)}
.hcov{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.68) 0%,rgba(0,0,0,.05) 55%,transparent 100%)}
.hcb{position:absolute;bottom:0;left:0;right:0;padding:16px 14px}
.hct{font-size:15px;font-weight:800;color:#fff;line-height:1.25;margin-bottom:4px}
.hctx{font-size:11px;color:rgba(255,255,255,.75);line-height:1.5;margin-bottom:9px}
.hcbtn{display:inline-block;background:#fff;color:#1c3a2d;font-size:10.5px;font-weight:800;padding:4px 12px;border-radius:3px;text-transform:uppercase;letter-spacing:.06em;transition:background .15s}
.hc:hover .hcbtn{background:#e4f2ea}

/* SECTIONS */
.sec{max-width:1280px;margin:0 auto;padding:44px 20px 0}
.sechd{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:18px}
.sect{font-size:22px;font-weight:800;color:#1a1a2e;line-height:1.2}
.secm{font-size:12.5px;font-weight:700;color:#1c3a2d;text-decoration:underline;cursor:pointer;flex-shrink:0;margin-left:14px}
.secm:hover{color:#27ae60}

/* PROG GRID */
.pg4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}

/* PROG CARD */
.pcard{border:1px solid #e3e3e3;border-radius:6px;overflow:hidden;cursor:pointer;background:#fff;transition:box-shadow .2s,transform .2s}
.pcard:hover{box-shadow:0 6px 22px rgba(0,0,0,.1);transform:translateY(-3px)}
.pcimg{height:162px;overflow:hidden}
.pcimg img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.pcard:hover .pcimg img{transform:scale(1.05)}
.pcbody{padding:10px 11px 13px}
.tags{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px}
.tag{display:inline-block;padding:2px 7px;border-radius:2px;font-size:9px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:.04em}
.pctypes{font-size:10.5px;color:#999;margin-bottom:2px;font-weight:500}
.pccity{font-size:11px;color:#555;margin-bottom:3px}
.pccity strong{color:#1a1a2e;font-weight:700}
.pcname{font-size:14.5px;font-weight:800;color:#1a1a2e;line-height:1.2;margin-bottom:5px}
.pcsurf{font-size:11px;color:#888;margin-bottom:3px}
.pcprice{font-size:13px;font-weight:800;color:#1c3a2d}
.pcprice.na{color:#bbb;font-weight:500;font-size:12px}

/* NEWS */
.newsg{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.nf{display:grid;grid-template-columns:1fr 1fr;border:1px solid #e3e3e3;border-radius:7px;overflow:hidden;cursor:pointer;transition:box-shadow .2s}
.nf:hover{box-shadow:0 6px 18px rgba(0,0,0,.09)}
.nfimg{overflow:hidden}
.nfimg img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.nf:hover .nfimg img{transform:scale(1.04)}
.nfb{padding:20px 16px;display:flex;flex-direction:column;justify-content:center}
.ndate{font-size:10px;color:#aaa;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px}
.ntitle{font-size:16px;font-weight:800;color:#1a1a2e;line-height:1.3;margin-bottom:7px}
.nexc{font-size:12px;color:#777;line-height:1.6}
.nsl{display:flex;flex-direction:column;gap:11px}
.ns{display:flex;gap:11px;border:1px solid #e3e3e3;border-radius:7px;overflow:hidden;cursor:pointer;transition:box-shadow .18s;background:#fff}
.ns:hover{box-shadow:0 3px 12px rgba(0,0,0,.07)}
.nsimg{width:100px;flex-shrink:0;overflow:hidden}
.nsimg img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.ns:hover .nsimg img{transform:scale(1.05)}
.nsb{padding:11px 11px 11px 0;display:flex;flex-direction:column;justify-content:center}
.nst{font-size:13px;font-weight:700;color:#1a1a2e;line-height:1.3;margin-bottom:4px}
.nse{font-size:11px;color:#888;line-height:1.5}

/* INSTAGRAM */
.igg{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.igi{aspect-ratio:1;overflow:hidden;border-radius:5px;cursor:pointer}
.igi img{width:100%;height:100%;object-fit:cover;transition:transform .3s,opacity .3s}
.igi:hover img{transform:scale(1.06);opacity:.88}

/* CTA */
.cta{background:#1c3a2d;padding:50px 20px;text-align:center;margin-top:54px}
.ctat{font-size:23px;font-weight:900;color:#fff;margin-bottom:8px}
.ctas{font-size:13.5px;color:rgba(255,255,255,.6);margin-bottom:20px}
.ctabtn{background:#fff;color:#1c3a2d;border:none;padding:10px 28px;border-radius:4px;font-size:13.5px;font-weight:800;cursor:pointer;transition:opacity .15s}
.ctabtn:hover{opacity:.9}

/* FOOTER */
.ftr{background:#1a2b3a;padding:46px 20px 24px}
.ftrg{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:2fr 1fr 1fr 1fr 1.2fr;gap:32px;margin-bottom:32px}
.ftrlogo{display:flex;align-items:center;gap:8px;margin-bottom:13px}
.ftrlb{width:36px;height:36px;background:#27ae60;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:11px}
.ftrlname{font-size:16px;font-weight:900;color:#fff}
.ftrdesc{font-size:11.5px;color:rgba(255,255,255,.38);line-height:1.65;max-width:240px}
.ftrcolt{font-size:10px;font-weight:800;color:rgba(255,255,255,.8);text-transform:uppercase;letter-spacing:.1em;margin-bottom:11px}
.ftrlink{display:block;font-size:12px;color:rgba(255,255,255,.42);margin-bottom:6px;cursor:pointer;transition:color .15s}
.ftrlink:hover{color:#fff}
.ftrph{font-size:15px;font-weight:900;color:#fff;margin-bottom:6px}
.ftrbot{max-width:1280px;margin:0 auto;border-top:1px solid rgba(255,255,255,.07);padding-top:16px;display:flex;justify-content:space-between;font-size:11px;color:rgba(255,255,255,.28)}

/* PAGE HERO */
.ph{background:#f4f8f5;padding:24px 20px;border-bottom:1px solid #d9ece0}
.phw{max-width:1280px;margin:0 auto}
.bc{font-size:11px;color:#aaa;margin-bottom:5px}
.bc span{color:#1c3a2d;cursor:pointer;font-weight:700}
.pht{font-size:24px;font-weight:900;color:#1a1a2e;margin-bottom:5px}
.phs{font-size:13px;color:#777;max-width:700px;line-height:1.6}

/* LISTINGS */
.llay{max-width:1280px;margin:0 auto;padding:22px 20px 56px;display:grid;grid-template-columns:240px 1fr;gap:26px}
.filt{background:#fff;border:1px solid #e3e3e3;border-radius:7px;padding:16px;height:fit-content;position:sticky;top:80px}
.filt-t{font-size:13px;font-weight:800;color:#1a1a2e;margin-bottom:13px;padding-bottom:10px;border-bottom:1px solid #f0f0f0}
.fl{font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.07em;margin-bottom:4px;margin-top:11px}
.fsel{width:100%;padding:8px 10px;border:1.5px solid #ddd;border-radius:4px;font-size:12px;color:#333;cursor:pointer;background:#fff;outline:none;transition:border-color .15s;font-family:inherit;appearance:none}
.fsel:focus{border-color:#1c3a2d}
.sbtn{width:100%;background:#1c3a2d;color:#fff;border:none;padding:10px;border-radius:4px;font-size:12px;font-weight:800;cursor:pointer;margin-top:14px;transition:opacity .15s;letter-spacing:.04em;font-family:inherit}
.sbtn:hover{opacity:.88}
.reshd{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.resct{font-size:13px;font-weight:700;color:#444}
.vt{display:flex;border:1px solid #ddd;border-radius:4px;overflow:hidden}
.vbtn{padding:5px 12px;font-size:11.5px;font-weight:700;border:none;background:#fff;cursor:pointer;transition:background .15s,color .15s;font-family:inherit}
.vbtn.on{background:#1c3a2d;color:#fff}
.pg3{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}

/* REFS */
.refg{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.refc{border:1px solid #e3e3e3;border-radius:6px;overflow:hidden;cursor:pointer;transition:box-shadow .2s}
.refc:hover{box-shadow:0 4px 14px rgba(0,0,0,.09)}
.refimg{height:150px;overflow:hidden}
.refimg img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.refc:hover .refimg img{transform:scale(1.05)}
.refb{padding:11px 13px}
.reftag{font-size:9.5px;font-weight:800;color:#1c3a2d;text-transform:uppercase;letter-spacing:.06em;margin-bottom:2px}
.reftit{font-size:13.5px;font-weight:800;color:#1a1a2e;margin-bottom:2px}
.refcity{font-size:10.5px;color:#aaa;margin-bottom:6px}
.refdesc{font-size:11px;color:#888;line-height:1.5}
.refmore{font-size:11px;font-weight:800;color:#1c3a2d;margin-top:6px}

/* AUTRES */
.aag{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.aac{position:relative;border-radius:6px;overflow:hidden;height:168px;cursor:pointer}
.aac img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.aac:hover img{transform:scale(1.05)}
.aaov{position:absolute;inset:0;background:rgba(0,0,0,.42)}
.aab{position:absolute;bottom:0;left:0;right:0;padding:16px 14px}
.aat{font-size:16px;font-weight:800;color:#fff;margin-bottom:4px}
.aatx{font-size:11px;color:rgba(255,255,255,.72);margin-bottom:7px}
.aabtn{display:inline-block;background:#fff;color:#1c3a2d;font-size:10px;font-weight:800;padding:4px 12px;border-radius:3px;text-transform:uppercase;letter-spacing:.06em}

/* VALEURS */
.valg{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.valc{text-align:center;padding:20px 12px}
.valic{width:48px;height:48px;border-radius:50%;background:#e8f4ee;display:flex;align-items:center;justify-content:center;margin:0 auto 11px;font-size:19px}
.valt{font-size:13.5px;font-weight:800;color:#1a1a2e;margin-bottom:5px}
.valx{font-size:11px;color:#888;line-height:1.6}

/* OUTILS */
.outg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
.outc{border:1.5px solid #e3e3e3;border-radius:6px;padding:20px;text-align:center;cursor:pointer;transition:border-color .15s,box-shadow .15s;background:#fff}
.outc:hover{border-color:#1c3a2d;box-shadow:0 4px 14px rgba(28,58,45,.09)}
.outi{font-size:26px;margin-bottom:9px}
.outt{font-size:13px;font-weight:800;color:#1c3a2d}

/* QUI SOMMES NOUS */
.chg{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:32px 0}
.chc{background:#fff;border:1px solid #e3e3e3;border-radius:6px;padding:22px 14px;text-align:center}
.chn{font-size:38px;font-weight:900;color:#1c3a2d;line-height:1}
.chu{font-size:12.5px;font-weight:700;color:#aaa;margin-top:3px}
.chl{font-size:11.5px;color:#777;margin-top:4px}
.tl{position:relative;padding-left:24px}
.tl::before{content:'';position:absolute;left:7px;top:0;bottom:0;width:2px;background:#dce8e0}
.tli{position:relative;margin-bottom:22px}
.tli::before{content:'';position:absolute;left:-18px;top:4px;width:11px;height:11px;border-radius:50%;background:#1c3a2d;border:2px solid #fff;box-shadow:0 0 0 2px #1c3a2d}
.tly{font-size:15px;font-weight:900;color:#1c3a2d;margin-bottom:3px}
.tltx{font-size:12px;color:#777;line-height:1.6}
.engg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.engc{border:1px solid #e3e3e3;border-radius:6px;overflow:hidden;cursor:pointer;transition:box-shadow .2s}
.engc:hover{box-shadow:0 4px 14px rgba(0,0,0,.09)}
.engimg{height:145px;overflow:hidden}
.engimg img{width:100%;height:100%;object-fit:cover}
.engb{padding:13px 14px}
.engt{font-size:13.5px;font-weight:800;color:#1a1a2e;margin-bottom:4px}
.engtx{font-size:11px;color:#888;line-height:1.5}
.engm{font-size:11px;font-weight:800;color:#1c3a2d;margin-top:6px}

/* ACTU PAGE */
.npg{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.npc{border:1px solid #e3e3e3;border-radius:7px;overflow:hidden;cursor:pointer;transition:box-shadow .2s,transform .2s;background:#fff}
.npc:hover{box-shadow:0 5px 18px rgba(0,0,0,.1);transform:translateY(-3px)}
.npimg{height:185px;overflow:hidden}
.npimg img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.npc:hover .npimg img{transform:scale(1.05)}
.npb{padding:15px}

/* CONTACT */
.cntg{display:grid;grid-template-columns:1fr 1.6fr;gap:32px;max-width:1280px;margin:0 auto;padding:32px 20px 56px}
.cnti{background:#f4f8f5;border-radius:7px;padding:26px}
.cntit{font-size:17px;font-weight:900;color:#1a1a2e;margin-bottom:18px}
.cntitem{display:flex;gap:11px;margin-bottom:15px;align-items:flex-start}
.cnticon{width:36px;height:36px;background:#1c3a2d;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;flex-shrink:0}
.cntlab{font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.07em;margin-bottom:2px}
.cntval{font-size:13px;font-weight:700;color:#1a1a2e}
.fcard{background:#fff;border:1px solid #e3e3e3;border-radius:7px;padding:26px}
.f2{display:grid;grid-template-columns:1fr 1fr;gap:13px}
.fg{margin-bottom:13px}
.flab{font-size:10px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px;display:block}
.fi{width:100%;padding:9px 11px;border:1.5px solid #ddd;border-radius:4px;font-size:12.5px;transition:border-color .15s;outline:none;font-family:inherit}
.fi:focus{border-color:#1c3a2d}
.fta{width:100%;padding:9px 11px;border:1.5px solid #ddd;border-radius:4px;font-size:12.5px;resize:vertical;min-height:110px;outline:none;font-family:inherit;transition:border-color .15s}
.fta:focus{border-color:#1c3a2d}
.sbtn2{background:#1c3a2d;color:#fff;border:none;padding:10px 28px;border-radius:4px;font-size:13px;font-weight:800;cursor:pointer;transition:opacity .15s;font-family:inherit}
.sbtn2:hover{opacity:.88}

/* DETAIL */
.detlay{max-width:1280px;margin:0 auto;padding:24px 20px 56px;display:grid;grid-template-columns:1fr 340px;gap:26px;align-items:start}
.detgal{border-radius:8px;overflow:hidden;margin-bottom:20px;height:390px}
.detgal img{width:100%;height:100%;object-fit:cover}
.dett{font-size:27px;font-weight:900;color:#1a1a2e;margin-bottom:4px}
.detloc{font-size:13px;color:#aaa;margin-bottom:13px}
.detsp{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-bottom:20px}
.detspc{background:#f4f8f5;border-radius:5px;padding:11px;text-align:center}
.detspl{font-size:9.5px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px}
.detspv{font-size:13.5px;font-weight:800;color:#1c3a2d}
.detsect{font-size:14px;font-weight:800;color:#1a1a2e;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid #f0f0f0}
.detdesc{font-size:13px;color:#777;line-height:1.7;margin-bottom:20px}
.detsb{position:sticky;top:80px}
.detprice{background:#f4f8f5;border-radius:6px;padding:13px;margin-bottom:14px;text-align:center}
.detpf{font-size:10.5px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:.06em;margin-bottom:2px}
.detpa{font-size:23px;font-weight:900;color:#1c3a2d}
.detcc{background:#fff;border:1px solid #e3e3e3;border-radius:6px;padding:18px;margin-bottom:12px}
.detcct{font-size:13.5px;font-weight:800;color:#1a1a2e;margin-bottom:14px}

/* LOGIN */
.lw{min-height:calc(100vh - 68px);background:#f4f8f5;display:flex;align-items:center;justify-content:center;padding:32px 20px}
.lcard{background:#fff;border:1.5px solid #e3e3e3;border-radius:9px;padding:34px;width:100%;max-width:390px;box-shadow:0 8px 26px rgba(0,0,0,.07)}
.licon{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:21px;margin:0 auto 16px}
.ltit{font-size:19px;font-weight:900;color:#1a1a2e;text-align:center;margin-bottom:4px}
.lsub{font-size:12px;color:#aaa;text-align:center;margin-bottom:22px;line-height:1.5}
.lerr{background:#fef2f2;border:1px solid #fecaca;border-radius:4px;padding:9px 12px;font-size:12px;color:#dc2626;margin-bottom:13px;text-align:center}
.ldiv{height:1px;background:#f0f0f0;margin:13px 0}

/* ADMIN */
.adm{display:grid;grid-template-columns:220px 1fr;min-height:calc(100vh - 68px)}
.asb{background:#1a2b3a;padding:20px 0}
.asblogo{padding:0 16px 18px;border-bottom:1px solid rgba(255,255,255,.07);margin-bottom:12px}
.asbln{font-size:13.5px;font-weight:900;color:#fff}
.asbls{font-size:10.5px;color:rgba(255,255,255,.3);margin-top:1px}
.ani{display:flex;align-items:center;gap:10px;padding:9px 16px;font-size:12px;font-weight:600;color:rgba(255,255,255,.48);cursor:pointer;transition:background .15s,color .15s;border:none;background:none;width:100%;text-align:left;font-family:inherit}
.ani:hover,.ani.on{background:rgba(255,255,255,.05);color:#fff}
.anic{font-size:14px}
.asep{height:1px;background:rgba(255,255,255,.06);margin:8px 16px}
.act{background:#f3f4f6;padding:26px}
.ahd{display:flex;justify-content:space-between;align-items:center;margin-bottom:22px}
.apt{font-size:19px;font-weight:900;color:#1a1a2e}
.statg{display:grid;grid-template-columns:repeat(5,1fr);gap:11px;margin-bottom:22px}
.statc{background:#fff;border:1px solid #e3e3e3;border-radius:6px;padding:14px 16px}
.statn{font-size:26px;font-weight:900;color:#1c3a2d}
.statl{font-size:11px;color:#aaa;font-weight:600;margin-top:3px}
.tblw{background:#fff;border:1px solid #e3e3e3;border-radius:7px;overflow:hidden}
.tblhd{display:flex;justify-content:space-between;align-items:center;padding:13px 16px;border-bottom:1px solid #f5f5f5}
table{width:100%;border-collapse:collapse}
thead tr{background:#f9fafb}
th{padding:9px 12px;text-align:left;font-size:10px;font-weight:800;color:#aaa;text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid #f0f0f0;white-space:nowrap}
td{padding:11px 12px;border-bottom:1px solid #f8f8f8;vertical-align:middle}
tr:last-child td{border-bottom:none}
tr:hover td{background:#fafffe}
.tdimg{display:flex;align-items:center;gap:9px}
.tdth{width:36px;height:36px;object-fit:cover;border-radius:4px;flex-shrink:0}
.tdt{font-size:12px;font-weight:700;color:#1a1a2e}
.tds{font-size:10.5px;color:#bbb;margin-top:1px}
.bs{padding:4px 10px;border-radius:3px;font-size:11px;font-weight:700;border:1.5px solid #ddd;background:#fff;cursor:pointer;transition:all .15s;font-family:inherit}
.bs:hover{border-color:#1c3a2d;color:#1c3a2d}
.bs.d:hover{border-color:#e74c3c;color:#e74c3c}
.bs.p{background:#1c3a2d;color:#fff;border-color:#1c3a2d}
.bs.p:hover{opacity:.88}

/* FORM */
.fmp{background:#fff;border:1px solid #e3e3e3;border-radius:7px;padding:22px;max-width:840px}
.fmpt{font-size:15px;font-weight:900;color:#1a1a2e;margin-bottom:18px;padding-bottom:13px;border-bottom:1px solid #f0f0f0}
.f2c{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.fgc{margin-bottom:0}
.fgc.full{grid-column:1/-1}
.iprv{width:100%;height:135px;object-fit:cover;border-radius:5px;margin-top:6px;border:1px solid #e3e3e3}
.tsel{display:flex;flex-wrap:wrap;gap:6px}
.tp{padding:4px 11px;border-radius:20px;font-size:11px;font-weight:700;border:1.5px solid #ddd;background:#fff;cursor:pointer;transition:all .15s;font-family:inherit}
.tp.on{background:#1c3a2d;color:#fff;border-color:#1c3a2d}

/* CLIENT */
.clw{max-width:1040px;margin:0 auto;padding:26px 20px 52px}
.clwb{background:linear-gradient(135deg,#1c3a2d,#2d6b45);border-radius:9px;padding:22px 26px;margin-bottom:22px;color:#fff}
.clwn{font-size:19px;font-weight:900;margin-bottom:2px}
.clws{font-size:12.5px;opacity:.72}
.prjg{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:22px}
.prjc{background:#fff;border:1px solid #e3e3e3;border-radius:6px;overflow:hidden}
.prji{height:140px;overflow:hidden}
.prji img{width:100%;height:100%;object-fit:cover}
.prjb{padding:11px 13px}
.prjst{font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;padding:2px 7px;border-radius:2px;color:#fff;display:inline-block;margin-bottom:6px}
.prjn{font-size:13.5px;font-weight:800;color:#1a1a2e;margin-bottom:2px}
.prjinfo{font-size:11px;color:#aaa;margin-bottom:2px}
.docl{background:#fff;border:1px solid #e3e3e3;border-radius:6px}
.doci{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;border-bottom:1px solid #f5f5f5}
.doci:last-child{border-bottom:none}
.docn{font-size:12.5px;font-weight:700;color:#1a1a2e}
.docd{font-size:10.5px;color:#ccc;margin-top:1px}
.dlbtn{padding:5px 13px;background:#1c3a2d;color:#fff;border:none;border-radius:3px;font-size:11px;font-weight:800;cursor:pointer;font-family:inherit}

/* MODAL */
.modback{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px}
.modbox{background:#fff;border-radius:9px;padding:30px;max-width:420px;width:100%;box-shadow:0 20px 52px rgba(0,0,0,.16)}
.modt{font-size:16px;font-weight:900;color:#1a1a2e;margin-bottom:6px}
.mods{font-size:12.5px;color:#888;margin-bottom:18px}
.modbtns{display:flex;gap:9px;justify-content:flex-end;margin-top:16px}
.mbcancel{padding:8px 16px;border:1.5px solid #ddd;background:#fff;border-radius:4px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit}
.mbdel{padding:8px 16px;border:none;background:#e74c3c;color:#fff;border-radius:4px;font-size:12.5px;font-weight:800;cursor:pointer;font-family:inherit}

/* MISC */
.back{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#1c3a2d;cursor:pointer;padding:6px 0;margin-bottom:18px;border:none;background:none;font-family:inherit}
.back:hover{opacity:.7}
.empty{text-align:center;padding:60px 20px;color:#ccc}
.emptyic{font-size:42px;margin-bottom:11px}
.ok{background:#ecfdf5;border:1px solid #a7f3d0;border-radius:4px;padding:9px 13px;font-size:12px;color:#065f46;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:6px}
.infotip{background:#fffbe6;border:1px solid #fde68a;border-radius:4px;padding:9px 13px;font-size:11.5px;color:#92400e;margin-bottom:16px}

/* ══════════════════════════════════
   RESPONSIVE MOBILE
══════════════════════════════════ */

/* ── Tablet (≤ 1024px) ── */
@media (max-width: 1024px) {
  .herogg { grid-template-columns: 1fr 1fr; }
  .herogg .hc:last-child { grid-column: 1 / -1; height: 200px; }
  .pg4 { grid-template-columns: repeat(2, 1fr); }
  .ftrg { grid-template-columns: 1fr 1fr; gap: 24px; }
  .valg { grid-template-columns: repeat(2, 1fr); }
  .chg { grid-template-columns: repeat(2, 1fr); }
  .engg { grid-template-columns: 1fr 1fr; }
  .npg { grid-template-columns: 1fr 1fr; }
  .refg { grid-template-columns: repeat(2, 1fr); }
  .detlay { grid-template-columns: 1fr; }
  .detsb { position: static; }
  .llay { grid-template-columns: 1fr; }
  .filt { position: static; }
  .pg3 { grid-template-columns: repeat(2, 1fr); }
  .adm { grid-template-columns: 200px 1fr; }
  .statg { grid-template-columns: repeat(3, 1fr); }
  .prjg { grid-template-columns: 1fr; }
  .cntg { grid-template-columns: 1fr; }
}

/* ── Mobile (≤ 768px) ── */
@media (max-width: 768px) {

  /* HEADER */
  .Hi { padding: 0 14px; height: 58px; }
  .Hlname { display: none; }
  .Hnav { display: none; }
  .Hbtn span:not(.Hdot) { display: none; }
  .Hbtn { padding: 6px 8px; }
  .Hcbtn { padding: 8px 12px; font-size: 11.5px; margin-left: 2px; }
  .Hpro-panel { right: -60px; width: 260px; }

  /* HERO */
  .hero { padding: 24px 0 0; }
  .herow { padding: 0 14px; }
  .herot { font-size: 20px; margin-bottom: 18px; }
  .herogg { grid-template-columns: 1fr; gap: 10px; }
  .herogg .hc:last-child { grid-column: auto; height: 200px; }
  .hc { height: 200px; }
  .hct { font-size: 14px; }
  .hctx { display: none; }

  /* SECTIONS */
  .sec { padding: 30px 14px 0; }
  .sechd { flex-direction: column; align-items: flex-start; gap: 6px; margin-bottom: 14px; }
  .sect { font-size: 18px; }
  .secm { margin-left: 0; }

  /* PROG GRID */
  .pg4 { grid-template-columns: 1fr 1fr; gap: 10px; }
  .pg3 { grid-template-columns: 1fr 1fr; gap: 10px; }
  .pcimg { height: 140px; }
  .pcname { font-size: 13px; }

  /* NEWS */
  .newsg { grid-template-columns: 1fr; }
  .nf { grid-template-columns: 1fr; }
  .nfimg { height: 180px; }
  .ntitle { font-size: 15px; }
  .nsimg { width: 85px; }

  /* INSTAGRAM */
  .igg { grid-template-columns: repeat(3, 1fr); gap: 5px; }
  .igg .igi:nth-child(n+4) { display: none; }

  /* CTA */
  .cta { padding: 36px 16px; }
  .ctat { font-size: 19px; }

  /* FOOTER */
  .ftr { padding: 32px 14px 20px; }
  .ftrg { grid-template-columns: 1fr 1fr; gap: 20px; }
  .ftrg > div:first-child { grid-column: 1 / -1; }
  .ftrbot { flex-direction: column; gap: 6px; text-align: center; }

  /* PAGE HERO */
  .ph { padding: 18px 14px; }
  .pht { font-size: 20px; }
  .phs { font-size: 12px; }

  /* LISTINGS */
  .llay { padding: 16px 14px 40px; grid-template-columns: 1fr; gap: 16px; }
  .filt { padding: 14px; }
  .reshd { flex-direction: column; align-items: flex-start; gap: 8px; }

  /* DETAIL */
  .detlay { padding: 16px 14px 40px; grid-template-columns: 1fr; gap: 16px; }
  .detgal { height: 240px; border-radius: 6px; }
  .dett { font-size: 22px; }
  .detsp { grid-template-columns: 1fr 1fr; }
  .detsb { position: static; }

  /* QUI SOMMES NOUS */
  .chg { grid-template-columns: 1fr 1fr; gap: 10px; }
  .chn { font-size: 30px; }
  .engg { grid-template-columns: 1fr; }
  .valg { grid-template-columns: 1fr 1fr; }

  /* CONTACT */
  .cntg { grid-template-columns: 1fr; padding: 20px 14px 40px; gap: 16px; }
  .f2 { grid-template-columns: 1fr; }

  /* ACTUALITÉS */
  .npg { grid-template-columns: 1fr; }
  .npimg { height: 180px; }

  /* REFS */
  .refg { grid-template-columns: 1fr 1fr; gap: 10px; }

  /* AUTRES ACTIVITÉS */
  .aag { grid-template-columns: 1fr; }
  .aac { height: 150px; }

  /* OUTILS */
  .outg { grid-template-columns: 1fr; gap: 10px; }

  /* ADMIN */
  .adm { grid-template-columns: 1fr; }
  .asb { display: flex; flex-direction: row; overflow-x: auto; padding: 10px 0; gap: 0; }
  .asblogo { display: none; }
  .ani { padding: 8px 14px; font-size: 11px; white-space: nowrap; flex-shrink: 0; }
  .asep { width: 1px; height: auto; margin: 8px 0; }
  .act { padding: 16px; }
  .ahd { flex-direction: column; align-items: flex-start; gap: 12px; }
  .statg { grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .statn { font-size: 22px; }
  table { font-size: 12px; }
  th, td { padding: 8px 9px; }
  .fmp { padding: 16px; }
  .f2c { grid-template-columns: 1fr; }

  /* CLIENT */
  .clw { padding: 16px 14px 40px; }
  .prjg { grid-template-columns: 1fr; }

  /* LOGIN */
  .lw { padding: 24px 14px; }
  .lcard { padding: 26px 20px; }

  /* MISC */
  .deux-col { grid-template-columns: 1fr !important; }
}

/* ── Small Mobile (≤ 480px) ── */
@media (max-width: 480px) {
  .pg4 { grid-template-columns: 1fr; }
  .pg3 { grid-template-columns: 1fr; }
  .refg { grid-template-columns: 1fr; }
  .igg { grid-template-columns: repeat(3, 1fr); }
  .chg { grid-template-columns: 1fr 1fr; }
  .herot { font-size: 18px; }
  .sect { font-size: 17px; }
  .statg { grid-template-columns: repeat(2, 1fr); }
  .ftrg { grid-template-columns: 1fr; }
  .Hcbtn { display: none; }
}
`;

// ─── PROG CARD ────────────────────────────────────────────
function PCard({ l, onClick }) {
  const st = STATUS_MAP[l.status] || {};
  return (
    <div className="pcard" onClick={() => onClick?.(l)}>
      <div className="pcimg">
        <img src={l.img || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=60"} alt={l.title} loading="lazy" />
      </div>
      <div className="pcbody">
        <div className="tags">
          {l.tags?.map(t => <span key={t} className="tag" style={{ background: TAG_BG[t] || "#888" }}>{t}</span>)}
          {st.label && !l.tags?.includes(st.label) && (
            <span className="tag" style={{ background: st.bg, color: st.col || "#fff" }}>{st.label}</span>
          )}
        </div>
        <p className="pctypes">{l.types?.join(", ")}</p>
        <p className="pccity"><strong>{l.city}</strong> ({l.dept})</p>
        <p className="pcname">{l.title}</p>
        <p className="pcsurf">Surface de {l.sMin}m² à {l.sMax}m²</p>
        {l.price ? <p className="pcprice">À partir de {fp(l.price)}</p>
          : <p className="pcprice na">Prix sur demande</p>}
      </div>
    </div>
  );
}

// ─── HEADER ───────────────────────────────────────────────
function Header({ go, proUser, clientUser, onProLogin, onClientLogin, onProLogout, onClientLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = (fn) => { fn && fn(); setMenuOpen(false); };

  return (
    <header className="H">
      <style>{`
        .burger{display:none;flex-direction:column;justify-content:center;gap:5px;width:38px;height:38px;border:none;background:none;cursor:pointer;padding:4px;margin-left:8px;flex-shrink:0}
        .burger span{display:block;height:2px;background:#1c3a2d;border-radius:2px;transition:all .25s}
        .burger.open span:nth-child(1){transform:translateY(7px) rotate(45deg)}
        .burger.open span:nth-child(2){opacity:0}
        .burger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
        .mob-menu{display:none;position:fixed;top:58px;left:0;right:0;bottom:0;background:#fff;z-index:998;overflow-y:auto;padding:16px 0 40px}
        .mob-menu.open{display:block}
        .mob-nav-item{display:block;padding:14px 20px;font-size:15px;font-weight:700;color:#1a1a2e;border-bottom:1px solid #f0f0f0;cursor:pointer;width:100%;text-align:left;border-left:none;border-right:none;border-top:none;background:none;font-family:inherit}
        .mob-nav-item:hover{color:#1c3a2d;background:#f9fdf9}
        .mob-nav-sub{padding:10px 20px;font-size:13px;font-weight:600;color:#888;background:#fafafa;cursor:pointer;display:block;width:100%;text-align:left;border:none;font-family:inherit}
        .mob-nav-sub:hover{color:#1c3a2d}
        .mob-nav-section{font-size:10px;font-weight:800;color:#bbb;text-transform:uppercase;letter-spacing:.1em;padding:16px 20px 6px;display:block}
        .mob-nav-cta{margin:16px 20px 0;background:#1c3a2d;color:#fff;border:none;width:calc(100% - 40px);padding:13px;border-radius:5px;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit}
        .mob-nav-cta.g{background:#27ae60;margin-top:10px}
        @media(max-width:768px){.burger{display:flex}}
      `}</style>

      <div className="Hi">
        <button className="Hlogo" onClick={() => closeMenu(() => go("home"))}>
          <div className="Hlbox">IPN</div>
          <span className="Hlname">IMMOPRO NEUF</span>
        </button>

        {/* NAV DESKTOP */}
        <nav className="Hnav">
          <div className="Hni"><button className="Hnl" onClick={() => go("logements")}>Logements neufs</button></div>
          <div className="Hni"><button className="Hnl" onClick={() => go("terrains")}>Terrains à bâtir</button></div>
          <div className="Hni"><button className="Hnl" onClick={() => go("entreprise")}>Immobilier d'Entreprise</button></div>
          <div className="Hni">
            <button className="Hnl">Qui sommes-nous ? <span className="Harr">▼</span></button>
            <div className="Hdd">
              <a onClick={() => go("qui-sommes-nous")}>Présentation générale</a>
              <a>Nos métiers</a><a>L'équipe</a><a>Nos références</a>
            </div>
          </div>
          <div className="Hni">
            <button className="Hnl">Actualités <span className="Harr">▼</span></button>
            <div className="Hdd">
              <a onClick={() => go("actualites")}>Actualités</a>
              <a>Nos conseils d'expert</a>
            </div>
          </div>
        </nav>

        {/* DROITE DESKTOP */}
        <div className="Hr">
          <div className="Hpro">
            <button className="Hbtn"><span className="Hdot">👤</span>{proUser ? proUser.name : "Espace Pro"}</button>
            <div className="Hpro-panel">
              {proUser ? (
                <>
                  <p className="Plab">Connecté</p>
                  <p className="Ptit">{proUser.name}</p>
                  <a className="Plink" onClick={() => go("admin")}>Mon tableau de bord</a>
                  <div className="Pdiv" />
                  <a className="Plink o" onClick={onProLogout}>Se déconnecter</a>
                </>
              ) : (
                <>
                  <div style={{ marginBottom:12 }}>
                    <p className="Plab">Espace pro promotion</p>
                    <p className="Ptit">Se connecter à l'espace pro promotion</p>
                    <a className="Plink" onClick={() => onProLogin("Promotion")}>Accéder à mon espace</a>
                  </div>
                  <div className="Pdiv" />
                  <div>
                    <p className="Plab">Espace pro aménagement</p>
                    <p className="Ptit">Se connecter à l'espace pro aménagement</p>
                    <a className="Plink o" onClick={() => onProLogin("Aménagement")}>Accéder à mon espace</a>
                  </div>
                </>
              )}
            </div>
          </div>
          {clientUser ? (
            <button className="Hbtn" onClick={() => go("client")}><span className="Hdot g">✓</span><span style={{ color:"#27ae60" }}>Mon Projet</span></button>
          ) : (
            <button className="Hbtn" onClick={onClientLogin}><span className="Hdot g">👤</span><span style={{ color:"#27ae60", fontWeight:700 }}>Espace clients</span></button>
          )}
          <button className="Hcbtn" onClick={() => go("contact")}>Nous contacter</button>
        </div>

        {/* BURGER MOBILE */}
        <button className={`burger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>

      {/* MENU MOBILE DÉROULANT */}
      <div className={`mob-menu${menuOpen ? " open" : ""}`}>
        <span className="mob-nav-section">Nos programmes</span>
        <button className="mob-nav-item" onClick={() => closeMenu(() => go("logements"))}>🏠 Logements neufs</button>
        <button className="mob-nav-item" onClick={() => closeMenu(() => go("terrains"))}>🌿 Terrains à bâtir</button>
        <button className="mob-nav-item" onClick={() => closeMenu(() => go("entreprise"))}>🏢 Immobilier d'Entreprise</button>

        <span className="mob-nav-section">Qui sommes-nous ?</span>
        <button className="mob-nav-sub" onClick={() => closeMenu(() => go("qui-sommes-nous"))}>Présentation générale</button>
        <button className="mob-nav-sub">Nos métiers</button>
        <button className="mob-nav-sub">L'équipe</button>
        <button className="mob-nav-sub">Nos références</button>

        <span className="mob-nav-section">Infos & Conseils</span>
        <button className="mob-nav-sub" onClick={() => closeMenu(() => go("actualites"))}>Actualités</button>
        <button className="mob-nav-sub">Nos conseils d'expert</button>

        <span className="mob-nav-section">Espaces</span>
        {proUser ? (
          <button className="mob-nav-item" onClick={() => closeMenu(() => go("admin"))}>👔 Mon espace Pro</button>
        ) : (
          <button className="mob-nav-item" onClick={() => closeMenu(() => onProLogin("Promotion"))}>👔 Espace Pro</button>
        )}
        {clientUser ? (
          <button className="mob-nav-item" onClick={() => closeMenu(() => go("client"))} style={{ color:"#27ae60" }}>✓ Mon Projet</button>
        ) : (
          <button className="mob-nav-item" onClick={() => closeMenu(onClientLogin)} style={{ color:"#27ae60" }}>🏠 Espace Clients</button>
        )}

        <div style={{ padding:"16px 20px 0" }}>
          <button className="mob-nav-cta" onClick={() => closeMenu(() => go("contact"))}>Nous contacter</button>
        </div>
      </div>
    </header>
  );
}

// ─── FOOTER ───────────────────────────────────────────────
function Footer({ go }) {
  return (
    <footer className="ftr">
      <div className="ftrg">
        <div>
          <div className="ftrlogo">
            <div className="ftrlb">IPN</div>
            <span className="ftrlname">IMMOPRO NEUF</span>
          </div>
          <p className="ftrdesc">Promoteur immobilier engagé pour des programmes de qualité. Logements neufs, terrains et locaux professionnels sur tout le territoire.</p>
        </div>
        <div>
          <p className="ftrcolt">Nos programmes</p>
          <a className="ftrlink" onClick={() => go("logements")}>Logements neufs</a>
          <a className="ftrlink" onClick={() => go("terrains")}>Terrains à bâtir</a>
          <a className="ftrlink" onClick={() => go("entreprise")}>Immobilier d'Entreprise</a>
        </div>
        <div>
          <p className="ftrcolt">Qui sommes-nous ?</p>
          <a className="ftrlink" onClick={() => go("qui-sommes-nous")}>Présentation générale</a>
          <a className="ftrlink">Nos métiers</a>
          <a className="ftrlink">L'équipe</a>
          <a className="ftrlink">Nos références</a>
        </div>
        <div>
          <p className="ftrcolt">Espace réservé</p>
          <a className="ftrlink">Espace Pro</a>
          <a className="ftrlink" onClick={() => go("login-client")}>Espace Clients</a>
          <p className="ftrcolt" style={{ marginTop:14 }}>Infos & Conseils</p>
          <a className="ftrlink" onClick={() => go("actualites")}>Actualités</a>
          <a className="ftrlink">Conseils d'expert</a>
        </div>
        <div>
          <p className="ftrcolt">Nous contacter</p>
          <p className="ftrph">02.31.38.94.94</p>
          <a className="ftrlink" onClick={() => go("contact")}>Formulaire de contact</a>
          <p className="ftrcolt" style={{ marginTop:14 }}>Newsletter</p>
          <div style={{ display:"flex", gap:6, marginTop:7 }}>
            <input placeholder="Votre email" style={{ flex:1, padding:"7px 9px", border:"1px solid rgba(255,255,255,.13)", borderRadius:3, background:"rgba(255,255,255,.07)", color:"#fff", fontSize:11.5, outline:"none", fontFamily:"inherit" }} />
            <button style={{ background:"#27ae60", color:"#fff", border:"none", padding:"7px 12px", borderRadius:3, fontSize:11.5, fontWeight:800, cursor:"pointer", fontFamily:"inherit" }}>OK</button>
          </div>
        </div>
      </div>
      <div className="ftrbot">
        <span>© 2026 IMMOPRO NEUF — Tous droits réservés</span>
        <a className="ftrlink" style={{ display:"inline" }}>Mentions légales</a>
      </div>
    </footer>
  );
}

// ─── HOME ─────────────────────────────────────────────────
function HomePage({ listings, news, go }) {
  const bycat = c => listings.filter(l => l.cat === c).slice(0, 4);
  const [n0, ...nrest] = news;
  return (
    <div>
      {/* HERO */}
      <div className="hero">
        <div className="herow">
          <h1 className="herot">IMMOPRO NEUF — Promoteur Immobilier et Aménageur depuis plus de 30 ans</h1>
          <div className="herogg">
            {[
              { t:"Maisons et Appartements neufs", x:"Découvrez tous nos programmes de logements neufs et nos conseils d'experts. Que ce soit pour habiter ou pour investir.", img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=80", p:"logements" },
              { t:"Terrains à Bâtir", x:"Consultez nos terrains en vente pour la construction de logements individuels ou collectifs et pour l'implantation de zone d'activité.", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80", p:"terrains" },
              { t:"Bureaux, Commerces, Locaux d'activités", x:"Trouvez dès à présent vos futurs locaux professionnels dans le neuf, commerce ou entrepôt.", img:"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80", p:"entreprise" },
            ].map(c => (
              <div key={c.p} className="hc" onClick={() => go(c.p)}>
                <img src={c.img} alt={c.t} loading="lazy" />
                <div className="hcov" />
                <div className="hcb">
                  <p className="hct">{c.t}</p>
                  <p className="hctx">{c.x}</p>
                  <span className="hcbtn">Découvrir</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LOGEMENTS */}
      {bycat("logements").length > 0 && (
        <div className="sec">
          <div className="sechd">
            <h2 className="sect">Achetez votre logement neuf</h2>
            <span className="secm" onClick={() => go("logements")}>Tous nos programmes neufs →</span>
          </div>
          <div className="pg4">{bycat("logements").map(l => <PCard key={l.id} l={l} onClick={() => go("detail", l.id)} />)}</div>
        </div>
      )}

      {/* TERRAINS */}
      {bycat("terrains").length > 0 && (
        <div className="sec">
          <div className="sechd">
            <h2 className="sect">Trouvez votre terrain à bâtir</h2>
            <span className="secm" onClick={() => go("terrains")}>Tous nos terrains à bâtir →</span>
          </div>
          <div className="pg4">{bycat("terrains").map(l => <PCard key={l.id} l={l} onClick={() => go("detail", l.id)} />)}</div>
        </div>
      )}

      {/* ENTREPRISE */}
      {bycat("entreprise").length > 0 && (
        <div className="sec">
          <div className="sechd">
            <h2 className="sect">Recherchez un bien neuf pour votre entreprise</h2>
            <span className="secm" onClick={() => go("entreprise")}>Tous nos locaux neufs →</span>
          </div>
          <div className="pg4">{bycat("entreprise").map(l => <PCard key={l.id} l={l} onClick={() => go("detail", l.id)} />)}</div>
        </div>
      )}

      {/* ACTUALITÉS */}
      {news.length > 0 && (
        <div className="sec">
          <div className="sechd">
            <h2 className="sect">Actualités IMMOPRO NEUF</h2>
            <span className="secm" onClick={() => go("actualites")}>Tous nos actualités →</span>
          </div>
          <div className="newsg">
            {n0 && (
              <div className="nf" onClick={() => go("actualites")}>
                <div className="nfimg"><img src={n0.img} alt={n0.title} loading="lazy" /></div>
                <div className="nfb">
                  <p className="ndate">{fd(n0.date)}</p>
                  <h3 className="ntitle">{n0.title}</h3>
                  <p className="nexc">{n0.exc}</p>
                </div>
              </div>
            )}
            <div className="nsl">
              {nrest.slice(0, 3).map(n => (
                <div key={n.id} className="ns" onClick={() => go("actualites")}>
                  <div className="nsimg"><img src={n.img} alt={n.title} loading="lazy" /></div>
                  <div className="nsb">
                    <p className="ndate">{fd(n.date)}</p>
                    <p className="nst">{n.title}</p>
                    <p className="nse">{n.exc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* INSTAGRAM */}
      <div className="sec" style={{ paddingTop:34 }}>
        <div className="sechd"><h2 className="sect">IMMOPRO NEUF sur Instagram</h2></div>
        <div className="igg">
          {["https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&q=80","https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=300&q=80","https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=300&q=80","https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80","https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&q=80"].map((src,i) => (
            <div key={i} className="igi"><img src={src} alt="" loading="lazy" /></div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="cta">
        <h2 className="ctat">Envie de vendre votre terrain ?</h2>
        <p className="ctas">IMMOPRO NEUF vous accompagne dans votre projet.</p>
        <button className="ctabtn" onClick={() => go("contact")}>Proposer mon terrain</button>
      </div>
    </div>
  );
}

// ─── LISTINGS PAGE ────────────────────────────────────────
function ListingsPage({ cat, listings, go }) {
  const cities = [...new Set(listings.filter(l => l.cat === cat).map(l => l.city))];
  const [fc, setFc] = useState(""); const [fb, setFb] = useState(""); const [fs, setFs] = useState("");
  const [ap, setAp] = useState({ c:"", b:"", s:"" });

  const SUBTITLES = {
    logements:"IMMOPRO NEUF vous propose de nombreux programmes immobiliers neufs. Que ce soit pour habiter ou pour investir, nous vous accompagnons dans tous vos projets.",
    terrains:"Consultez nos terrains en vente pour la construction de logements individuels ou collectifs et pour l'implantation de zone d'activité.",
    entreprise:"Trouvez dès à présent vos futurs locaux professionnels dans le neuf, commerce ou entrepôt."
  };
  const TITLES = { logements:"Programmes immobiliers neufs", terrains:"Terrains à bâtir", entreprise:"Immobilier d'Entreprise" };

  let filtered = listings.filter(l => l.cat === cat);
  if (ap.c) filtered = filtered.filter(l => l.city === ap.c);
  if (ap.b) { const b = BUDGETS.find(x => x.l === ap.b); if (b) filtered = filtered.filter(l => l.price && l.price >= b.mn && l.price <= b.mx); }
  if (ap.s) filtered = filtered.filter(l => l.status === ap.s);

  const OtherCats = CATS.filter(c => c.key !== cat);
  const OTHER_IMGS = { logements:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80", terrains:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80", entreprise:"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80" };

  return (
    <div>
      <div className="ph"><div className="phw">
        <p className="bc"><span onClick={() => go("home")}>Accueil</span> › {CATS.find(c => c.key === cat)?.label}</p>
        <h1 className="pht">{TITLES[cat]}</h1>
        <p className="phs">{SUBTITLES[cat]}</p>
      </div></div>

      <div className="llay">
        {/* FILTERS */}
        <aside>
          <div className="filt">
            <p className="filt-t">Affiner</p>
            <p className="fl">Où cherchez-vous ?</p>
            <select className="fsel" value={fc} onChange={e => setFc(e.target.value)}>
              <option value="">Sélectionner</option>
              {cities.map(c => <option key={c}>{c}</option>)}
            </select>
            <p className="fl">Budget</p>
            <select className="fsel" value={fb} onChange={e => setFb(e.target.value)}>
              <option value="">Sélectionner</option>
              {BUDGETS.map(b => <option key={b.l}>{b.l}</option>)}
            </select>
            {cat === "logements" && (
              <>
                <p className="fl">Que cherchez-vous ?</p>
                <select className="fsel"><option value="">Sélectionner</option>{["T1","T2","T3","T4","T5","Bureau"].map(t => <option key={t}>{t}</option>)}</select>
              </>
            )}
            <p className="fl">Stade d'avancement</p>
            <select className="fsel" value={fs} onChange={e => setFs(e.target.value)}>
              <option value="">Sélectionner</option>
              {Object.entries(STATUS_MAP).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <button className="sbtn" onClick={() => setAp({ c:fc, b:fb, s:fs })}>Rechercher</button>
          </div>
        </aside>

        <div>
          <div className="reshd">
            <p className="resct">{filtered.length} programme{filtered.length > 1 ? "s" : ""} disponible{filtered.length > 1 ? "s" : ""}</p>
            <div className="vt">
              <button className="vbtn on">Liste</button>
              <button className="vbtn">Carte</button>
            </div>
          </div>

          {filtered.length === 0
            ? <div className="empty"><div className="emptyic">🏠</div><p>Aucun programme ne correspond à votre recherche.</p></div>
            : <div className="pg3">{filtered.map(l => <PCard key={l.id} l={l} onClick={() => go("detail", l.id)} />)}</div>
          }

          {/* NOS RÉFÉRENCES */}
          {cat === "logements" && (
            <div style={{ marginTop:42 }}>
              <div className="sechd"><h2 className="sect" style={{ fontSize:19 }}>Nos références</h2><span className="secm">Toutes nos références →</span></div>
              <div className="refg">
                {REFS.map(r => (
                  <div key={r.id} className="refc">
                    <div className="refimg"><img src={r.img} alt={r.t} loading="lazy" /></div>
                    <div className="refb">
                      <p className="reftag">{r.cat}</p><p className="reftit">{r.t}</p>
                      <p className="refcity">{r.city}</p><p className="refdesc">{r.desc}</p>
                      <p className="refmore">Découvrir →</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AUTRES ACTIVITÉS */}
          <div style={{ marginTop:42 }}>
            <h2 className="sect" style={{ fontSize:19, marginBottom:14 }}>Découvrir nos autres activités</h2>
            <div className="aag">
              {OtherCats.map(c => (
                <div key={c.key} className="aac" onClick={() => go(c.key)}>
                  <img src={OTHER_IMGS[c.key]} alt={c.label} loading="lazy" />
                  <div className="aaov" /><div className="aab">
                    <p className="aat">{c.label}</p>
                    <p className="aatx">{c.key === "terrains" ? "Consultez nos terrains en vente pour la construction." : c.key === "entreprise" ? "Trouvez vos futurs locaux professionnels dans le neuf." : "Découvrez tous nos programmes de logements neufs."}</p>
                    <span className="aabtn">Découvrir</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* VALEURS */}
          <div style={{ marginTop:42 }}>
            <h2 className="sect" style={{ fontSize:19, marginBottom:20 }}>La valeur ajoutée d'IMMOPRO NEUF</h2>
            <div className="valg">
              {[{i:"📍",t:"Proximité",x:"Un accompagnement personnalisé par une Chargée de clientèle dédiée tout au long de votre parcours."},{i:"🏆",t:"Savoir-faire",x:"Expertise reconnue et connaissance approfondie du marché de la promotion immobilière locale."},{i:"⭐",t:"Qualité",x:"Des bâtiments modernes, confortables et économes en énergie pour votre bien-être au quotidien."},{i:"🌱",t:"Acteur local",x:"Partenariats avec des entreprises et associations locales pour contribuer au dynamisme des territoires."}].map(v => (
                <div key={v.t} className="valc"><div className="valic">{v.i}</div><p className="valt">{v.t}</p><p className="valx">{v.x}</p></div>
              ))}
            </div>
          </div>

          {/* OUTILS */}
          <div style={{ marginTop:42, paddingBottom:8 }}>
            <h2 className="sect" style={{ fontSize:19 }}>Vos outils pour investir</h2>
            <div className="outg">
              {[{i:"🐷",t:"Calculer son prêt immobilier"},{i:"📊",t:"Calculer ses mensualités"},{i:"%",t:"Calculer les frais de notaires"}].map(o => (
                <div key={o.t} className="outc"><div className="outi">{o.i}</div><p className="outt">{o.t}</p></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DETAIL ───────────────────────────────────────────────
function DetailPage({ l, go }) {
  if (!l) return <div className="empty"><p>Programme introuvable.</p></div>;
  const st = STATUS_MAP[l.status] || {};
  return (
    <div>
      <div className="ph"><div className="phw">
        <p className="bc"><span onClick={() => go("home")}>Accueil</span> › <span onClick={() => go(l.cat)}>{CATS.find(c => c.key === l.cat)?.label}</span> › {l.title}</p>
      </div></div>
      <div className="detlay">
        <div>
          <div className="detgal"><img src={l.img || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80"} alt={l.title} /></div>
          <div className="tags" style={{ marginBottom:12 }}>
            {l.tags?.map(t => <span key={t} className="tag" style={{ background: TAG_BG[t] || "#888" }}>{t}</span>)}
            {st.label && <span className="tag" style={{ background:st.bg, color:st.col||"#fff" }}>{st.label}</span>}
          </div>
          <p className="detloc">{l.types?.join(" · ")} · {l.city} ({l.dept})</p>
          <h1 className="dett">{l.title}</h1>
          <div className="detsp">
            <div className="detspc"><p className="detspl">Surface</p><p className="detspv">{l.sMin}m² — {l.sMax}m²</p></div>
            <div className="detspc"><p className="detspl">Localisation</p><p className="detspv">{l.city}</p></div>
            <div className="detspc"><p className="detspl">Statut</p><p className="detspv">{st.label || "—"}</p></div>
          </div>
          <p className="detsect">Description du programme</p>
          <p className="detdesc">{l.desc || "Description complète disponible sur demande."}</p>
          <p className="detsect">Types de biens disponibles</p>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {l.types?.map(t => <span key={t} style={{ padding:"5px 12px", background:"#f4f8f5", border:"1px solid #c8e6d4", borderRadius:3, fontSize:12, fontWeight:700, color:"#1c3a2d" }}>{t}</span>)}
          </div>
          <button className="back" style={{ marginTop:18 }} onClick={() => go(l.cat)}>← Retour aux programmes</button>
        </div>
        <div className="detsb">
          <div className="detprice"><p className="detpf">À partir de</p><p className="detpa">{l.price ? fp(l.price) : "Prix sur demande"}</p></div>
          <div className="detcc">
            <p className="detcct">Intéressé par ce programme ?</p>
            <div className="fg"><label className="flab">Votre nom</label><input className="fi" placeholder="Jean Dupont" /></div>
            <div className="fg"><label className="flab">Email</label><input className="fi" placeholder="jean@email.fr" /></div>
            <div className="fg"><label className="flab">Téléphone</label><input className="fi" placeholder="06 00 00 00 00" /></div>
            <div className="fg"><label className="flab">Message</label><textarea className="fta" rows={3} placeholder="Votre message..." /></div>
            <button className="sbtn2" style={{ width:"100%" }}>Prendre contact</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── QUI SOMMES NOUS ──────────────────────────────────────
function QuiSommesNous({ go }) {
  return (
    <div>
      <div className="ph"><div className="phw"><p className="bc"><span onClick={() => go("home")}>Accueil</span> › Qui sommes-nous ?</p><h1 className="pht">Présentation d'IMMOPRO NEUF</h1><p className="phs">Promoteur immobilier et aménageur depuis plus de 30 ans.</p></div></div>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"40px 20px 56px" }}>
        <div className="chg">
          {[{n:"30",u:"ans",l:"d'expérience"},{n:"250",u:"logements",l:"livrés par an"},{n:"250",u:"terrains",l:"aménagés par an"},{n:"5 000",u:"m²",l:"de bureaux par an"}].map(c => (
            <div key={c.n} className="chc"><p className="chn">{c.n}</p><p className="chu">{c.u}</p><p className="chl">{c.l}</p></div>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, marginBottom:46 }}>
          <div>
            <h2 className="sect" style={{ fontSize:19, marginBottom:22 }}>Nos valeurs</h2>
            <div className="valg" style={{ gridTemplateColumns:"1fr 1fr" }}>
              {[{i:"📍",t:"Proximité",x:"Accompagnement personnalisé tout au long de votre parcours."},{i:"🏆",t:"Savoir-faire",x:"Expertise reconnue sur le marché immobilier local."},{i:"⭐",t:"Qualité",x:"Bâtiments modernes, confortables et économes en énergie."},{i:"🌱",t:"Acteur local",x:"Partenariats locaux pour le dynamisme des territoires."}].map(v => (
                <div key={v.t} className="valc" style={{ textAlign:"left", padding:"13px 0" }}>
                  <div className="valic" style={{ margin:"0 0 9px" }}>{v.i}</div>
                  <p className="valt">{v.t}</p><p className="valx">{v.x}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="sect" style={{ fontSize:19, marginBottom:22 }}>Les dates clés</h2>
            <div className="tl">
              {[{y:"1988",t:"Création d'IMMOPRO NEUF. L'entreprise développe principalement des projets d'aménagement, en proposant des terrains à bâtir."},{y:"2010",t:"Rachat de la société. Développement accéléré des activités commerciales et territoriales."},{y:"2015",t:"Création de la branche Promotion Immobilière. Premier programme de logements collectifs livré en 2017."},{y:"2020",t:"Nouveau siège social moderne au cœur d'une ZAC aménagée par nos soins. Ouverture d'une antenne en Île-de-France."}].map(t => (
                <div key={t.y} className="tli"><p className="tly">{t.y}</p><p className="tltx">{t.t}</p></div>
              ))}
            </div>
          </div>
        </div>
        <h2 className="sect" style={{ fontSize:19, marginBottom:18 }}>IMMOPRO NEUF s'engage</h2>
        <div className="engg">
          {[{t:"Partenariat sportif local",x:"Soutien actif aux clubs sportifs dans les communes où nous réalisons nos programmes.",img:"https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80"},{t:"Éco-construction",x:"Membre fondateur d'une agence valorisant les matériaux biosourcés et les isolants naturels.",img:"https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=80"},{t:"Culture & Patrimoine",x:"Partenaire de festivals culturels et d'événements locaux pour renforcer le lien social.",img:"https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80"}].map(e => (
            <div key={e.t} className="engc"><div className="engimg"><img src={e.img} alt={e.t} loading="lazy" /></div><div className="engb"><p className="engt">{e.t}</p><p className="engtx">{e.x}</p><p className="engm">Lire plus →</p></div></div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ACTUALITÉS ───────────────────────────────────────────
function ActuPage({ news, go }) {
  return (
    <div>
      <div className="ph"><div className="phw"><p className="bc"><span onClick={() => go("home")}>Accueil</span> › Actualités</p><h1 className="pht">Actualités IMMOPRO NEUF</h1></div></div>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"28px 20px 52px" }}>
        <div className="npg">
          {news.map(n => (
            <div key={n.id} className="npc">
              <div className="npimg"><img src={n.img} alt={n.title} loading="lazy" /></div>
              <div className="npb">
                <p className="ndate">{fd(n.date)}</p>
                <p className="ntitle" style={{ fontSize:14.5 }}>{n.title}</p>
                <p className="nexc">{n.exc}</p>
                <p style={{ marginTop:9, fontSize:11.5, fontWeight:800, color:"#1c3a2d", cursor:"pointer" }}>Lire la suite →</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT ──────────────────────────────────────────────
function ContactPage({ go }) {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <div className="ph"><div className="phw"><p className="bc"><span onClick={() => go("home")}>Accueil</span> › Contact</p><h1 className="pht">Nous contacter</h1></div></div>
      <div className="cntg">
        <div><div className="cnti">
          <p className="cntit">Nos coordonnées</p>
          {[{i:"📞",l:"Téléphone",v:"02.31.38.94.94"},{i:"✉️",l:"Email",v:"contact@immoproneuf.fr"},{i:"📍",l:"Adresse",v:"123 avenue du Promoteur, 14000 Caen"},{i:"🕘",l:"Horaires",v:"Lun–Ven : 9h–18h"}].map(c => (
            <div key={c.l} className="cntitem"><div className="cnticon">{c.i}</div><div><p className="cntlab">{c.l}</p><p className="cntval">{c.v}</p></div></div>
          ))}
        </div></div>
        <div className="fcard">
          {sent && <div className="ok">✅ Votre message a bien été envoyé. Nous vous recontacterons sous 24h.</div>}
          <h2 style={{ fontSize:17, fontWeight:900, marginBottom:18 }}>Envoyez-nous un message</h2>
          <div className="f2">
            <div className="fg"><label className="flab">Nom *</label><input className="fi" placeholder="Votre nom" /></div>
            <div className="fg"><label className="flab">Prénom *</label><input className="fi" placeholder="Votre prénom" /></div>
          </div>
          <div className="f2">
            <div className="fg"><label className="flab">Email *</label><input className="fi" placeholder="email@exemple.fr" /></div>
            <div className="fg"><label className="flab">Téléphone</label><input className="fi" placeholder="06 00 00 00 00" /></div>
          </div>
          <div className="fg"><label className="flab">Sujet</label><select className="fi"><option>Renseignement programme</option><option>Proposition de terrain</option><option>Autre demande</option></select></div>
          <div className="fg"><label className="flab">Message *</label><textarea className="fta" placeholder="Votre message..." /></div>
          <button className="sbtn2" onClick={() => setSent(true)}>Envoyer le message</button>
        </div>
      </div>
    </div>
  );
}

// ─── LOGIN PRO ────────────────────────────────────────────
function LoginPro({ type, onLogin, go }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  function doLogin() {
    if (email === "admin@immo.fr" && pw === "admin123") onLogin({ name:"Admin Pro", type, email });
    else setErr("Identifiants incorrects. Démo : admin@immo.fr / admin123");
  }
  return (
    <div className="lw"><div className="lcard">
      <div className="licon" style={{ background:"#1c3a2d", color:"#fff" }}>👔</div>
      <p className="ltit">Espace Pro {type}</p>
      <p className="lsub">Connectez-vous pour accéder à votre tableau de bord professionnel.</p>
      <div className="infotip">💡 Démo : <strong>admin@immo.fr</strong> / <strong>admin123</strong></div>
      {err && <div className="lerr">{err}</div>}
      <div className="fg"><label className="flab">Email</label><input className="fi" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@immo.fr" /></div>
      <div className="fg"><label className="flab">Mot de passe</label><input className="fi" type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key==="Enter"&&doLogin()} /></div>
      <button className="sbtn2" style={{ width:"100%", marginTop:6 }} onClick={doLogin}>Se connecter</button>
      <div className="ldiv" />
      <p style={{ textAlign:"center", fontSize:11.5, color:"#aaa", cursor:"pointer" }} onClick={() => go("home")}>← Retour au site</p>
    </div></div>
  );
}

// ─── LOGIN CLIENT ─────────────────────────────────────────
function LoginClient({ onLogin, go }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  function doLogin() {
    if (email === "client@immo.fr" && pw === "client123") onLogin({ name:"Marie Dupont", email });
    else setErr("Identifiants incorrects. Démo : client@immo.fr / client123");
  }
  return (
    <div className="lw"><div className="lcard">
      <div className="licon" style={{ background:"#27ae60", color:"#fff" }}>🏠</div>
      <p className="ltit">Espace Clients</p>
      <p className="lsub">Accédez à votre projet immobilier en cours et suivez son avancement.</p>
      <div className="infotip">💡 Démo : <strong>client@immo.fr</strong> / <strong>client123</strong></div>
      {err && <div className="lerr">{err}</div>}
      <div className="fg"><label className="flab">Email</label><input className="fi" value={email} onChange={e => setEmail(e.target.value)} placeholder="client@immo.fr" /></div>
      <div className="fg"><label className="flab">Mot de passe</label><input className="fi" type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key==="Enter"&&doLogin()} /></div>
      <button className="sbtn2" style={{ width:"100%", marginTop:6, background:"#27ae60" }} onClick={doLogin}>Se connecter</button>
      <div className="ldiv" />
      <p style={{ textAlign:"center", fontSize:11.5, color:"#aaa", cursor:"pointer" }} onClick={() => go("home")}>← Retour au site</p>
    </div></div>
  );
}

// ─── ESPACE CLIENT ────────────────────────────────────────
function EspaceClient({ user, listings, go, onLogout }) {
  const prog = listings[0];
  const docs = [
    { n:"Contrat de réservation", d:"15/01/2026" },
    { n:"Plan de l'appartement T3 — 3ème étage", d:"20/01/2026" },
    { n:"Attestation de dépôt de garantie", d:"22/01/2026" },
    { n:"Notice descriptive", d:"25/01/2026" },
    { n:"Appel de fonds n°1", d:"10/02/2026" },
  ];
  const steps = [
    { l:"Réservation signée", done:true },
    { l:"Dépôt de garantie versé", done:true },
    { l:"Acte notarié", done:true },
    { l:"Travaux en cours", done:true, active:true },
    { l:"Livraison prévue T4 2026", done:false },
  ];
  return (
    <div className="clw">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h1 style={{ fontSize:20, fontWeight:900 }}>Mon Espace Client</h1>
        <button className="bs d" onClick={onLogout}>Se déconnecter</button>
      </div>
      <div className="clwb">
        <p className="clwn">Bonjour {user.name} 👋</p>
        <p className="clws">Bienvenue dans votre espace client. Retrouvez ici l'ensemble de votre projet immobilier.</p>
      </div>

      <h2 style={{ fontSize:16, fontWeight:900, marginBottom:16 }}>Mon programme</h2>
      {prog && (
        <div className="prjg">
          <div className="prjc">
            <div className="prji"><img src={prog.img} alt={prog.title} /></div>
            <div className="prjb">
              <span className="prjst" style={{ background: STATUS_MAP[prog.status]?.bg || "#27ae60" }}>{STATUS_MAP[prog.status]?.label || "En cours"}</span>
              <p className="prjn">{prog.title}</p>
              <p className="prjinfo">📍 {prog.city} ({prog.dept})</p>
              <p className="prjinfo">📐 Appartement T3 — {prog.sMin}m²</p>
              <p className="prjinfo" style={{ color:"#1c3a2d", fontWeight:700 }}>💶 {fp(prog.price)}</p>
            </div>
          </div>
          <div>
            <div style={{ background:"#f4f8f5", borderRadius:7, padding:16, marginBottom:13 }}>
              <p style={{ fontSize:13, fontWeight:800, marginBottom:13 }}>Avancement du projet</p>
              {steps.map(s => (
                <div key={s.l} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:9 }}>
                  <span style={{ width:18, height:18, borderRadius:"50%", background:s.done?"#27ae60":"#e8e8e8", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:"#fff", flexShrink:0 }}>{s.done?"✓":""}</span>
                  <span style={{ fontSize:12.5, fontWeight:s.active?800:400, color:s.active?"#1c3a2d":s.done?"#333":"#bbb" }}>{s.l}</span>
                  {s.active && <span style={{ fontSize:9, background:"#27ae60", color:"#fff", padding:"2px 7px", borderRadius:20, fontWeight:800 }}>Actuel</span>}
                </div>
              ))}
            </div>
            <div style={{ background:"#fff", border:"1px solid #e3e3e3", borderRadius:7, padding:14 }}>
              <p style={{ fontSize:12.5, fontWeight:800, marginBottom:9 }}>Mon interlocuteur</p>
              <div style={{ display:"flex", alignItems:"center", gap:11 }}>
                <div style={{ width:40, height:40, borderRadius:"50%", background:"#1c3a2d", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:15 }}>S</div>
                <div>
                  <p style={{ fontSize:13, fontWeight:700 }}>Sophie Martin</p>
                  <p style={{ fontSize:11, color:"#aaa" }}>Chargée de clientèle</p>
                  <p style={{ fontSize:12, color:"#1c3a2d", fontWeight:700 }}>02.31.38.94.94</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <h2 style={{ fontSize:16, fontWeight:900, marginBottom:14 }}>Mes documents</h2>
      <div className="docl">
        {docs.map(d => (
          <div key={d.n} className="doci">
            <div style={{ display:"flex", alignItems:"center", gap:11 }}>
              <span style={{ fontSize:20 }}>📄</span>
              <div><p className="docn">{d.n}</p><p className="docd">Ajouté le {d.d}</p></div>
            </div>
            <button className="dlbtn">Télécharger</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN ────────────────────────────────────────────────
function AdminPanel({ listings, news, onSave, onDelete, onSaveNews, proUser, go, onLogout }) {
  const [pg, setPg] = useState("backlog");
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [conf, setConf] = useState(null);
  const [ok, setOk] = useState("");

  const BLANK = { title:"", cat:"logements", city:"", dept:"14", price:"", sMin:"", sMax:"", status:"nouveauté", tags:[], types:[], img:"", desc:"", featured:false, date:new Date().toISOString().slice(0,10) };
  const [form, setForm] = useState(BLANK);

  function startNew() { setForm(BLANK); setIsNew(true); setEditing(null); setPg("form"); }
  function startEdit(l) { setForm({ ...l, price:l.price||"" }); setEditing(l); setIsNew(false); setPg("form"); }
  function saveOk(msg) { setOk(msg); setTimeout(() => setOk(""), 4000); }

  function doSave() {
    if (!form.title || !form.city) return;
    const data = { ...form, id: editing?.id || Date.now().toString(), price: form.price ? Number(form.price) : null, sMin: Number(form.sMin), sMax: Number(form.sMax) };
    onSave(data);
    saveOk(isNew ? "Annonce publiée avec succès !" : "Annonce modifiée avec succès !");
    setPg("backlog");
  }

  function toggleArr(key, val) {
    setForm(f => ({ ...f, [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val] }));
  }

  const stats = { total:listings.length, log:listings.filter(l=>l.cat==="logements").length, ter:listings.filter(l=>l.cat==="terrains").length, ent:listings.filter(l=>l.cat==="entreprise").length, feat:listings.filter(l=>l.featured).length };

  const ALL_TAGS = Object.keys(TAG_BG);

  return (
    <div className="adm">
      {/* SIDEBAR */}
      <aside className="asb">
        <div className="asblogo"><p className="asbln">IMMOPRO NEUF</p><p className="asbls">Espace Professionnel</p></div>
        {[{k:"backlog",i:"📋",l:"Backlog annonces"},{k:"news",i:"📰",l:"Actualités"},{k:"stats",i:"📊",l:"Statistiques"}].map(item => (
          <button key={item.k} className={`ani${pg===item.k||pg==="form"&&item.k==="backlog"?" on":""}`} onClick={() => setPg(item.k)}>
            <span className="anic">{item.i}</span>{item.l}
          </button>
        ))}
        <div className="asep" />
        <button className="ani" onClick={() => go("home")}><span className="anic">🌐</span>Voir le site</button>
        <button className="ani" onClick={onLogout}><span className="anic">🚪</span>Se déconnecter</button>
      </aside>

      {/* CONTENT */}
      <main className="act">
        {ok && <div className="ok">✅ {ok}</div>}

        {/* BACKLOG */}
        {pg === "backlog" && (
          <>
            <div className="ahd">
              <div><p className="apt">Backlog des annonces</p><p style={{ fontSize:12, color:"#aaa", marginTop:2 }}>Gérez l'ensemble de vos programmes immobiliers</p></div>
              <button className="bs p" style={{ padding:"8px 18px", fontSize:12.5 }} onClick={startNew}>+ Nouvelle annonce</button>
            </div>
            <div className="statg">
              {[{n:stats.total,l:"Total",c:"#1c3a2d"},{n:stats.log,l:"Logements",c:"#27ae60"},{n:stats.ter,l:"Terrains",c:"#f39c12"},{n:stats.ent,l:"Entreprise",c:"#6366f1"},{n:stats.feat,l:"À la une",c:"#e74c3c"}].map(s => (
                <div key={s.l} className="statc"><p className="statn" style={{ color:s.c }}>{s.n}</p><p className="statl">{s.l}</p></div>
              ))}
            </div>
            <div className="tblw">
              <div className="tblhd"><p style={{ fontSize:13.5, fontWeight:800 }}>{listings.length} annonce{listings.length>1?"s":""}</p></div>
              <table>
                <thead><tr><th>Programme</th><th>Catégorie</th><th>Ville</th><th>Prix</th><th>Statut</th><th>Une</th><th>Actions</th></tr></thead>
                <tbody>
                  {listings.map(l => (
                    <tr key={l.id}>
                      <td><div className="tdimg">
                        <img className="tdth" src={l.img||"https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=80&q=60"} alt="" />
                        <div><p className="tdt">{l.title}</p><p className="tds">{l.types?.slice(0,2).join(", ")}</p></div>
                      </div></td>
                      <td><span style={{ fontSize:11.5, fontWeight:600, color:"#666" }}>{CATS.find(c=>c.key===l.cat)?.label}</span></td>
                      <td><span style={{ fontSize:12 }}>{l.city} ({l.dept})</span></td>
                      <td><span style={{ fontSize:12.5, fontWeight:800, color:"#1c3a2d" }}>{l.price ? fp(l.price) : "—"}</span></td>
                      <td><span className="tag" style={{ background:STATUS_MAP[l.status]?.bg||"#888" }}>{STATUS_MAP[l.status]?.label||l.status}</span></td>
                      <td><span style={{ fontSize:16, opacity:l.featured?1:.2, cursor:"pointer" }} onClick={() => onSave({...l,featured:!l.featured})}>⭐</span></td>
                      <td><div style={{ display:"flex", gap:7 }}>
                        <button className="bs" onClick={() => startEdit(l)}>Modifier</button>
                        <button className="bs d" onClick={() => setConf(l)}>Supprimer</button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {listings.length === 0 && <div className="empty"><div className="emptyic">📋</div><p>Aucune annonce. Créez votre première annonce.</p></div>}
            </div>
          </>
        )}

        {/* FORM */}
        {pg === "form" && (
          <>
            <div className="ahd">
              <div>
                <p className="apt">{isNew ? "Nouvelle annonce" : "Modifier l'annonce"}</p>
                <p style={{ fontSize:12, color:"#aaa", marginTop:2, cursor:"pointer" }} onClick={() => setPg("backlog")}>← Retour au backlog</p>
              </div>
              <div style={{ display:"flex", gap:9 }}>
                <button className="bs" onClick={() => setPg("backlog")}>Annuler</button>
                <button className="bs p" style={{ padding:"7px 18px" }} onClick={doSave}>{isNew ? "Publier" : "Enregistrer"}</button>
              </div>
            </div>
            <div className="fmp">
              <p className="fmpt">Informations du programme</p>
              {!form.title && <div className="lerr" style={{ display:"flex", alignItems:"center", gap:6, fontSize:11.5, marginBottom:14 }}>⚠️ Le titre et la ville sont obligatoires</div>}
              <div className="f2c">
                <div className="fgc full"><label className="flab">Titre *</label><input className="fi" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="Ex: Le Clos du Marronnier" /></div>
                <div className="fgc"><label className="flab">Catégorie *</label><select className="fi" value={form.cat} onChange={e=>setForm(f=>({...f,cat:e.target.value}))}>{CATS.map(c=><option key={c.key} value={c.key}>{c.label}</option>)}</select></div>
                <div className="fgc"><label className="flab">Statut *</label><select className="fi" value={form.status} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>{Object.entries(STATUS_MAP).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select></div>
                <div className="fgc"><label className="flab">Ville *</label><input className="fi" value={form.city} onChange={e=>setForm(f=>({...f,city:e.target.value}))} placeholder="Ex: Caen" /></div>
                <div className="fgc"><label className="flab">Département</label><input className="fi" value={form.dept} onChange={e=>setForm(f=>({...f,dept:e.target.value}))} placeholder="14" /></div>
                <div className="fgc"><label className="flab">Prix de départ (€)</label><input className="fi" type="number" value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))} placeholder="169000" /></div>
                <div className="fgc" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:9 }}>
                  <div><label className="flab">Surface min (m²)</label><input className="fi" type="number" value={form.sMin} onChange={e=>setForm(f=>({...f,sMin:e.target.value}))} placeholder="42" /></div>
                  <div><label className="flab">Surface max (m²)</label><input className="fi" type="number" value={form.sMax} onChange={e=>setForm(f=>({...f,sMax:e.target.value}))} placeholder="120" /></div>
                </div>
                <div className="fgc full"><label className="flab">URL de l'image</label><input className="fi" value={form.img} onChange={e=>setForm(f=>({...f,img:e.target.value}))} placeholder="https://..." />{form.img&&<img className="iprv" src={form.img} alt="" onError={e=>e.target.style.display="none"} />}</div>
                <div className="fgc full"><label className="flab">Description</label><textarea className="fta" value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))} placeholder="Description du programme..." rows={4} /></div>
                <div className="fgc full"><p className="flab" style={{ marginBottom:8 }}>Badges / Tags</p><div className="tsel">{ALL_TAGS.map(t=><button key={t} className={`tp${form.tags.includes(t)?" on":""}`} onClick={()=>toggleArr("tags",t)}>{t}</button>)}</div></div>
                <div className="fgc full"><p className="flab" style={{ marginBottom:8 }}>Types de biens</p><div className="tsel">{ALL_TYPES.map(t=><button key={t} className={`tp${form.types.includes(t)?" on":""}`} onClick={()=>toggleArr("types",t)}>{t}</button>)}</div></div>
                <div className="fgc full" style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <input type="checkbox" id="feat" checked={form.featured} onChange={e=>setForm(f=>({...f,featured:e.target.checked}))} style={{ width:15, height:15, accentColor:"#1c3a2d", cursor:"pointer" }} />
                  <label htmlFor="feat" style={{ fontSize:13, fontWeight:700, cursor:"pointer" }}>⭐ Mettre en avant sur la homepage</label>
                </div>
              </div>
              <div style={{ display:"flex", gap:9, marginTop:20, justifyContent:"flex-end" }}>
                <button className="bs" onClick={() => setPg("backlog")}>Annuler</button>
                <button className="bs p" style={{ padding:"8px 22px", fontSize:13 }} onClick={doSave}>{isNew ? "Publier l'annonce" : "Enregistrer les modifications"}</button>
              </div>
            </div>
          </>
        )}

        {/* ACTUALITÉS */}
        {pg === "news" && (
          <>
            <div className="ahd"><p className="apt">Gestion des actualités</p><button className="bs p" style={{ padding:"7px 16px" }}>+ Nouvelle actualité</button></div>
            <div className="tblw">
              <table>
                <thead><tr><th>Actualité</th><th>Date</th><th>Actions</th></tr></thead>
                <tbody>
                  {news.map(n => (
                    <tr key={n.id}>
                      <td><div className="tdimg"><img className="tdth" src={n.img} alt="" /><div><p className="tdt">{n.title}</p><p className="tds">{n.exc?.slice(0,55)}...</p></div></div></td>
                      <td><span style={{ fontSize:12 }}>{fd(n.date)}</span></td>
                      <td><div style={{ display:"flex", gap:7 }}><button className="bs">Modifier</button><button className="bs d">Supprimer</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* STATS */}
        {pg === "stats" && (
          <>
            <p className="apt" style={{ marginBottom:22 }}>Statistiques</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
              {[{t:"Programmes actifs",v:listings.length,i:"🏢"},{t:"À la une",v:listings.filter(l=>l.featured).length,i:"⭐"},{t:"Logements",v:listings.filter(l=>l.cat==="logements").length,i:"🏠"},{t:"Terrains",v:listings.filter(l=>l.cat==="terrains").length,i:"🌿"},{t:"Locaux entreprise",v:listings.filter(l=>l.cat==="entreprise").length,i:"🏭"},{t:"Actualités",v:news.length,i:"📰"}].map(s => (
                <div key={s.t} style={{ background:"#fff", border:"1px solid #e3e3e3", borderRadius:7, padding:"20px 22px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                    <p style={{ fontSize:12.5, fontWeight:600, color:"#888" }}>{s.t}</p>
                    <span style={{ fontSize:22 }}>{s.i}</span>
                  </div>
                  <p style={{ fontSize:32, fontWeight:900, color:"#1c3a2d" }}>{s.v}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* MODAL SUPPRESSION */}
      {conf && (
        <div className="modback">
          <div className="modbox">
            <p style={{ fontSize:32, marginBottom:11 }}>🗑️</p>
            <p className="modt">Supprimer cette annonce ?</p>
            <p className="mods">"{conf.title}" sera définitivement supprimée. Cette action est irréversible.</p>
            <div className="modbtns">
              <button className="mbcancel" onClick={() => setConf(null)}>Annuler</button>
              <button className="mbdel" onClick={() => { onDelete(conf.id); setConf(null); saveOk("Annonce supprimée."); }}>Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────
export default function App() {
  const [listings, setListings] = useState([]);
  const [news, setNews] = useState([]);
  const [ready, setReady] = useState(false);
  const [page, setPage] = useState("home");
  const [pageData, setPageData] = useState(null);
  const [proUser, setProUser] = useState(null);
  const [clientUser, setClientUser] = useState(null);
  const [proLoginType, setProLoginType] = useState("Promotion");

  useEffect(() => {
    const l = load(SK, DEF_LIST);
    const n = load(SN, DEF_NEWS);
    setListings(l); setNews(n); setReady(true);
  }, []);

  function go(p, data = null) {
    setPage(p); setPageData(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSave(data) {
    const updated = listings.find(l => l.id === data.id) ? listings.map(l => l.id === data.id ? data : l) : [data, ...listings];
    setListings(updated); save(SK, updated);
  }
  function handleDelete(id) {
    const updated = listings.filter(l => l.id !== id);
    setListings(updated); save(SK, updated);
  }

  if (!ready) return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:"#f4f8f5", fontFamily:"Montserrat,sans-serif" }}>
      <div style={{ width:48, height:48, background:"#1c3a2d", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:13, marginBottom:14 }}>IPN</div>
      <p style={{ fontSize:14, color:"#1c3a2d", fontWeight:700 }}>Chargement...</p>
    </div>
  );

  const isAdmin = page === "admin";
  const isLogin = page === "login-pro" || page === "login-client";
  const isClient = page === "client";
  const currentListing = pageData ? listings.find(l => l.id === pageData) : null;

  return (
    <>
      <style>{CSS}</style>

      {/* HEADER — masqué côté admin */}
      {!isAdmin && (
        <Header
          go={go}
          proUser={proUser}
          clientUser={clientUser}
          onProLogin={(type) => { setProLoginType(type); go("login-pro"); }}
          onClientLogin={() => go("login-client")}
          onProLogout={() => { setProUser(null); go("home"); }}
          onClientLogout={() => { setClientUser(null); go("home"); }}
        />
      )}

      <main>
        {page === "home"       && <HomePage listings={listings} news={news} go={go} />}
        {page === "logements"  && <ListingsPage cat="logements" listings={listings} go={go} />}
        {page === "terrains"   && <ListingsPage cat="terrains" listings={listings} go={go} />}
        {page === "entreprise" && <ListingsPage cat="entreprise" listings={listings} go={go} />}
        {page === "detail"     && <DetailPage l={currentListing} go={go} />}
        {page === "qui-sommes-nous" && <QuiSommesNous go={go} />}
        {page === "actualites" && <ActuPage news={news} go={go} />}
        {page === "contact"    && <ContactPage go={go} />}
        {page === "login-pro"  && <LoginPro type={proLoginType} onLogin={u => { setProUser(u); go("admin"); }} go={go} />}
        {page === "login-client" && <LoginClient onLogin={u => { setClientUser(u); go("client"); }} go={go} />}
        {page === "client" && clientUser && <EspaceClient user={clientUser} listings={listings} go={go} onLogout={() => { setClientUser(null); go("home"); }} />}
        {page === "admin" && proUser && (
          <AdminPanel
            listings={listings}
            news={news}
            onSave={handleSave}
            onDelete={handleDelete}
            onSaveNews={() => {}}
            proUser={proUser}
            go={go}
            onLogout={() => { setProUser(null); go("home"); }}
          />
        )}
      </main>

      {/* FOOTER — masqué sur login/admin/client */}
      {!isAdmin && !isLogin && !isClient && <Footer go={go} />}
    </>
  );
}
