// Données partagées par le site (site.html) et Mon QG (index.html). Démonstration : tout reste dans le navigateur.
// Carte relevée sur la photo de la carte (janvier 2025) ; prix null = à demander à la boutique.
const CARTE=[
 {id:'rotisserie',titre:'La rôtisserie',sous:'Sortis de la broche le matin.',cartes:true,plats:[
  ['poulet','Poulet fermier rôti','Poulet fermier du Sud-Ouest.',null,0],
  ['travers','L\'incroyable travers de porc','Environ 250 g avant cuisson.',9.5,7],
  ['jambonneau','Le bon jambonneau','Environ 300 g avant cuisson.',13,4],
  ['saucisse','La brasse saucisse de Toulouse','Environ 100 g avant cuisson.',4],
  ['epaule','Épaule de cochon de lait','Vendue au poids : comptez par kilo.',24,null,'/kg']]},
 {id:'accompagnements',titre:'Les accompagnements',sous:'Faits maison.',cartes:true,plats:[
  ['gratin','Gratin dauphinois','Doré au four.',null,8],
  ['pdt','Pommes de terre rôties','Cuites sous les poulets.',null,2],
  ['champi','Champignons persillés','',null,3],
  ['ratatouille','Ratatouille','',null]]},
 {id:'plaisirs',titre:'Petits plaisirs',sous:'Pour compléter le repas.',plats:[
  ['oeufs','Œufs bio des Landes en mimosa','',2.9],['tarte','Tarte du moment','',4],['croquette','Croquette du « Roi Henry »','',7],
  ['croustillant','Croustillant de Marie','',7],['cesar','La Royal César','',10],['pate','Pâté en croûte','',6]]},
 {id:'surcommande',titre:'Sur commande',sous:'La boutique vous rappelle pour le prix et le jour.',plats:[
  ['landes','Poulet fermier des Landes bio','',null],['bresse','Poulet fermier AOC de Bresse','',null],['gigot','Gigot d\'agneau','',null],['lait','Cochon de lait','Pour les grandes tablées.',null]]}
];
const TOUS={};CARTE.forEach(c=>c.plats.forEach(p=>TOUS[p[0]]=p));

const hpcLire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const hpcEcrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const hpcJour=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
// stock : {id:{q,off}} ; les plats « sur commande » ne sont pas comptés
const hpcStock=()=>hpcLire('hpc.stock',{});
const hpcReste=id=>{const s=hpcStock()[id];return !s?99:s.off?0:s.q};
function hpcBouger(ids,sens){const s=hpcStock();(ids||[]).forEach(([id,q])=>{if(s[id])s[id].q=Math.max(0,s[id].q+sens*q)});hpcEcrire('hpc.stock',s)}

function hpcDemo(force){
 if(!force&&hpcLire('hpc.demo','')===hpcJour())return;
 const q={poulet:28,travers:9,jambonneau:3,saucisse:22,epaule:6,gratin:14,pdt:25,champi:2,ratatouille:11,oeufs:18,tarte:0,croquette:8,croustillant:7,cesar:5,pate:4};
 const s={};for(const k in q)s[k]={q:q[k],off:false};hpcEcrire('hpc.stock',s);
 // numéros 06 39 98 .. .. : réservés à la fiction, ils n'appartiennent à personne
 const C=[
  ['Camille R.','06 39 98 12 40','11h00','nouvelle',[['poulet',1],['gratin',2],['oeufs',4]],'Sans ail si possible'],
  ['Julien M.','06 39 98 27 05','11h30','preparation',[['jambonneau',2],['pdt',2]],''],
  ['Sophie L.','06 39 98 33 18','12h00','preparation',[['travers',3],['ratatouille',1],['tarte',2]],''],
  ['Marc D.','06 39 98 45 62','10h30','prete',[['poulet',2],['pdt',3],['pate',1]],'Passe en voiture'],
  ['Nadia B.','06 39 98 51 77','10h00','retiree',[['saucisse',6],['champi',2]],''],
  ['Thomas G.','06 39 98 64 09','10h00','retiree',[['cesar',2],['croquette',2]],''],
  ['Élodie P.','06 39 98 78 93','9h30','retiree',[['jambonneau',1],['croustillant',2],['oeufs',6]],'']];
 hpcEcrire('hpc.commandes',C.map(([nom,tel,heure,statut,ids,mot],i)=>{
  const montant=ids.reduce((t,[k,n])=>t+(TOUS[k][3]||0)*n,0),nc=ids.some(([k])=>TOUS[k][3]==null);
  return{id:'demo'+i,num:i+1,nom,tel,mot,jour:hpcJour(),heure,statut,ids,montant,lignes:ids.map(([k,n])=>[TOUS[k][1],n]),
   total:montant?montant.toLocaleString('fr-FR',{style:'currency',currency:'EUR'})+(nc?' + à confirmer':''):'à confirmer'}}));
 hpcEcrire('hpc.courses',[{t:'Barquettes 1 kg',ok:false},{t:'Sacs kraft',ok:false},{t:'Crème pour le gratin',ok:false},{t:'Herbes de Provence',ok:true}]);
 hpcEcrire('hpc.pause',0);
 try{localStorage.removeItem('hpc.suivi');localStorage.removeItem('hpc.panier');localStorage.removeItem('hpc.pubs');localStorage.removeItem('hpc.annonce')}catch(e){}
 hpcEcrire('hpc.demo',hpcJour());
}
hpcDemo();
