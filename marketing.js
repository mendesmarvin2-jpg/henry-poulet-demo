// Publications, clients et annonce du site. Démonstration : rien n'est publié, les retours sont inventés.
const PH=['ALf8eb6-_0p4mOrC44fmnML877kg7o5TUoxdindYX_Yc8Xn0b51uOupM-ULJKwIxWXOdRlZcvpvqbZHFadIEJi0nK8T44h6ruVvW-5hiO3O3DbnjbZ9y0DmfA-I5xQUgio8dKsqIsylfpQWMKCSP','ALf8eb6lh1DNqfi6XfL5FENQl9JAc4xFbqJsZJXxMtY0r1PU5i5Qfgfo-Va1wIHd_3mBt5Ri08vBNPEG0ZvG9nIVLh9Gt7sdgueKkk4x5tY-i0-g9OwMtw37NPCvUTOCPInpuRwVnZJBVerfbXMV','ALf8eb4FpM_FiC_yPI0-zsRIGe16oEBhjUEVK0sOjvVKzq9YbgUMrKHSzy-jHNrlc31H37MH5amDl8LFzT_N37CqqYGuySzOVmYtTEgN3rYb5LRaOAO4w4B_rbkF6n66xO2ZnG-loAdFbW7RYlY','ALf8eb7NNZXD2l5VeGPNJCJnoSEQqi5bZKQVQ-IOfoHh9yBf_1U80WYI1KWcMJoLboGAgm8HRABpOS-ZN0J-t6DOhSLz3sm6-JRreDWbWee8DCoo-PxyfATTfSacTKgJWMwluNY9g2669LvZouI','ALf8eb58U7nbpJVkzbIIQ-bVGWRdlr70Z19c07to5DkYqqGsN1-sI4-SR2Kyc46Xk5J0EymMt_OA6OAX1wX9Pzk-43Pim9W_OlJ40t2uMEwB076TklhgEf8cJ-uPbUIfU59fgo7put51RYrPqnEU','ALf8eb4jsej4StaRaFLqkXC-zYhjFS8MrgU63v4a86zj9lLIft87f-ertNW80dzt4AFr-c4TkyRw3_QZBtNaTemUq_1R_WWEWPiOyp0xIKR8G7-vfsBoZBggjVyreY6w88vgFSlT2mogAu0pVYY','','ALf8eb6lDRFOrd4vutUg3hwEVL_gK_F7QsrLJGqRcG2h_VVps6jvHRKmBrXUwwDjnaA_4dD-zq4Zf-pPLY4UkRgOgRn2Qs1YVvJDajAkphVuCW6u1eiR5FGWHJvGxl7xEyMTD30fFEcOWeZP8MIt','ALf8eb4UVNCbWTRW-r3q_dWC7G-olvbn3hf4_HUvXkRFf15jBXzm8lC3L9qAe6bLHSpEh9uB3P5IHCoi7TH1Lq69jpU8eaqbJB305uteELs0XFpyFfE9sA0__UfsWU-K6OEnJ0oVXKBewpSpa4U'];
const photo=i=>typeof i==='number'?'https://lh3.googleusercontent.com/gps-cs-s/'+PH[i]+'=w600':i;
const ilya=n=>{const d=new Date();d.setDate(d.getDate()-n);return hpcJour(d)};
const RESEAUX={insta:'Instagram',fb:'Facebook',google:'Google'};
const DEMO_PUBS=[
 {id:'p1',img:0,texte:'Les poulets sortent de la broche ! Venez les chercher tant qu\'ils sont chauds 🍗',date:ilya(2),r:['insta','fb'],vues:2840,likes:187,part:21,com:[['Inès (exemple)','On en garde deux pour dimanche ?'],['Paul (exemple)','Les meilleurs du coin 👌']]},
 {id:'p2',img:7,video:true,texte:'La rôtissoire en action, dès 9h30 🔥',date:ilya(6),r:['insta'],vues:5120,likes:342,part:57,com:[['Sarah (exemple)','Ça donne faim dès le matin !']]},
 {id:'p3',img:8,texte:'Le gratin dauphinois du week-end est prêt. Pensez à réserver.',date:ilya(9),r:['insta','fb','google'],vues:1630,likes:96,part:8,com:[]},
 {id:'p4',img:5,texte:'Arrivage de carottes fraîches, au menu cette semaine 🥕',date:ilya(15),r:['fb'],vues:740,likes:41,part:2,com:[['Hugo (exemple)','Belles couleurs !']]}];
const IDEES=[['🍗 Poulets chauds','Les poulets sortent de la broche ! Réservez le vôtre en ligne.'],['🥔 Plat du jour','Aujourd\'hui à la rôtisserie : gratin dauphinois fait maison. À réserver avant midi.'],['🕘 Horaires','Nous sommes ouverts du lundi au dimanche, de 9h30 à 13h. À tout de suite !'],['🎉 Grandes tablées','Cochon de lait, gigot, poulets fermiers : commandez à l\'avance pour vos repas de famille.']];
const pubs=()=>hpcLire('hpc.pubs',DEMO_PUBS);
let brouillon={texte:'',img:0,r:{insta:true,fb:true,google:false},quand:''},ouverte=null;
const nbf=n=>n.toLocaleString('fr-FR');
const quandTxt=p=>p.prevu?'Programmée le '+new Date(p.prevu).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):new Date(p.date+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
function vPublications(){
 const L=pubs(),sorties=L.filter(p=>!p.prevu),somme=k=>sorties.reduce((t,p)=>t+p[k],0),com=sorties.reduce((t,p)=>t+p.com.length,0);
 const best=[...sorties].sort((a,b)=>b.likes-a.likes)[0];
 return `<div class="tuiles">${[['👀 Personnes touchées',somme('vues')],['❤️ J\'aime',somme('likes')],['💬 Commentaires',com],['🔁 Partages',somme('part')]].map(([a,b])=>`<div class="boite tuile"><span>${a}</span><b>${nbf(b)}</b></div>`).join('')}</div>
 ${best?`<div class="boite astuce">🏆 Votre publication qui marche le mieux : <b>« ${txt(best.texte.slice(0,48))}… »</b> <button class="mini" data-re="${best.id}">La republier</button></div>`:''}
 <div class="boite compose"><h3>✏️ Nouvelle publication</h3>
  <div class="idees">${IDEES.map((x,i)=>`<button class="mini" data-idee="${i}">${x[0]}</button>`).join('')}</div>
  <div class="edit"><div>
   <textarea id="ptexte" rows="5" placeholder="Écrivez votre message, ou touchez une idée au-dessus">${txt(brouillon.texte)}</textarea>
   <div class="vignettes">${[0,7,8,1,2,4,5].map(i=>`<button data-img="${i}" class="${brouillon.img===i?'on':''}" aria-label="Choisir cette photo"><img src="${photo(i)}" referrerpolicy="no-referrer" alt=""></button>`).join('')}
    <label class="ajout ${typeof brouillon.img==='string'?'on':''}">＋<small>Ma photo</small><input type="file" id="fichier" accept="image/*" hidden></label></div>
  </div>
  <div class="apercu"><img src="${photo(brouillon.img)}" referrerpolicy="no-referrer" alt="Aperçu"><p><b>henry_pouletclub</b> <span id="ptxt">${txt(brouillon.texte)}</span></p></div></div>
  <div class="envoi">${Object.entries(RESEAUX).map(([k,n])=>`<button class="res ${brouillon.r[k]?'on':''}" data-res="${k}" aria-pressed="${brouillon.r[k]}">${brouillon.r[k]?'✓ ':''}${n}</button>`).join('')}
   <label class="quandl">Plus tard : <input type="datetime-local" id="pquand" value="${brouillon.quand}"></label>
   <button class="publier" id="publier">${brouillon.quand?'🗓 Programmer':'🚀 Publier'}</button></div>
 </div>
 <h3 class="titre">Mes publications</h3>
 <div class="posts">${L.map(p=>`<article class="boite post"><div class="vis"><img src="${photo(p.img)}" referrerpolicy="no-referrer" alt="">${p.video?'<i>▶</i>':''}</div>
  <small>${quandTxt(p)} · ${p.r.map(k=>RESEAUX[k]).join(', ')}</small><p>${txt(p.texte)}</p>
  ${p.prevu?'':`<div class="stats"><span>👀 ${nbf(p.vues)}</span><span>❤️ ${p.likes}</span><span>🔁 ${p.part}</span></div>`}
  <div class="actions">${p.prevu?'':`<button class="mini" data-voir="${p.id}">💬 ${p.com.length}</button>`}<button class="mini" data-re="${p.id}">Republier</button><button class="mini" data-suppr="${p.id}">Supprimer</button></div>
  ${ouverte===p.id?`<div class="coms">${p.com.map((c,i)=>`<div><b>${txt(c[0])}</b> ${txt(c[1])}${c[2]?`<em>Vous : ${txt(c[2])}</em>`:`<button data-rep="${p.id}" data-i="${i}">Répondre « Merci, à bientôt ! »</button>`}</div>`).join('')||'<div>Pas encore de commentaire.</div>'}</div>`:''}
 </article>`).join('')}</div>`;
}
function vBoutique(){
 const clients={};lire().filter(c=>c.statut!=='refusee').forEach(c=>{const k=c.tel.replace(/\D/g,'');clients[k]=clients[k]||{nom:c.nom,tel:c.tel,n:0,t:0};clients[k].n++;clients[k].t+=c.montant});
 // habitués inventés, pour montrer la liste
 [['Camille R.','06 39 98 12 40',11,284],['Marc D.','06 39 98 45 62',8,236],['Élodie P.','06 39 98 78 93',6,151]].forEach(([nom,tel,n,t])=>{const k=tel.replace(/\D/g,'');const c=clients[k]=clients[k]||{nom,tel,n:0,t:0};c.n+=n;c.t+=t});
 const a=hpcLire('hpc.annonce','');
 return `<div class="deux"><div class="boite"><h3>👥 Mes meilleurs clients</h3>${Object.values(clients).sort((a,b)=>b.n-a.n).map(c=>`<div class="ligne"><span class="n">${txt(c.nom)}<br><small>${c.n} commande${c.n>1?'s':''} · ${eur(c.t)}</small></span><a class="mini" href="tel:${c.tel.replace(/ /g,'')}">📞 Appeler</a></div>`).join('')}</div>
 <div><div class="boite" style="margin-bottom:14px"><h3>📣 Message en haut de mon site</h3><p class="aide">Une fermeture, une offre, le plat du jour : il s'affiche tout de suite.</p>
  <form id="fannonce"><input type="text" id="annonce" maxlength="90" placeholder="Ex. : Ce midi, lasagnes maison !" value="${txt(a)}"><button>Afficher</button></form>
  ${a?`<p class="aide">Affiché en ce moment : <b>${txt(a)}</b></p><button class="mini" id="retirer">Retirer</button>`:''}</div>
 <div class="boite"><h3>🕘 Ma boutique</h3><div class="ligne"><span class="n">Horaires</span>Tous les jours, 9h30 – 13h</div><div class="ligne"><span class="n">Téléphone</span>04 94 13 01 27</div><div class="ligne"><span class="n">Adresse</span>Rond-point de la Diligence</div><div class="ligne"><span class="n">Avis Google</span>★ 5,0 · 32 avis</div></div></div></div>`;
}
function dire(t){let e=$('#dit');if(!e){e=document.createElement('div');e.id='dit';document.body.append(e)}e.textContent=t;e.className='on';clearTimeout(dire.t);dire.t=setTimeout(()=>e.className='',2600)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset,L=pubs();
 if(d.idee){brouillon.texte=IDEES[d.idee][1]}
 else if(d.img){brouillon.img=+d.img}
 else if(d.res){brouillon.r[d.res]=!brouillon.r[d.res]}
 else if(d.voir){ouverte=ouverte===d.voir?null:d.voir}
 else if(d.rep){L.find(p=>p.id===d.rep).com[d.i][2]='Merci, à bientôt !';hpcEcrire('hpc.pubs',L);dire('Réponse enregistrée (démo)')}
 else if(d.re){const p=L.find(x=>x.id===d.re);brouillon.texte=p.texte;brouillon.img=p.img;Object.keys(RESEAUX).forEach(k=>brouillon.r[k]=p.r.includes(k));peindre(true);$('.compose').scrollIntoView({behavior:'smooth'});dire('Reprise : vérifiez puis publiez');return}
 else if(d.suppr){if(!confirm('Supprimer cette publication ?'))return;hpcEcrire('hpc.pubs',L.filter(p=>p.id!==d.suppr))}
 else if(b.id==='publier'){
  const r=Object.keys(RESEAUX).filter(k=>brouillon.r[k]);
  if(!brouillon.texte.trim())return dire('Écrivez d\'abord un message');
  if(!r.length)return dire('Choisissez au moins un réseau');
  L.unshift({id:'p'+Date.now(),img:brouillon.img,texte:brouillon.texte.trim(),date:hpcJour(),prevu:brouillon.quand||null,r,vues:0,likes:0,part:0,com:[]});
  hpcEcrire('hpc.pubs',L);dire(brouillon.quand?'Programmée (démo : rien ne part vraiment)':'Publiée (démo : rien ne part vraiment)');brouillon.texte='';brouillon.quand=''}
 else if(b.id==='retirer'){hpcEcrire('hpc.annonce','');dire('Message retiré du site')}
 else return;
 peindre(true);
});
document.addEventListener('input',e=>{if(e.target.id==='ptexte'){brouillon.texte=e.target.value;$('#ptxt').textContent=e.target.value}});
document.addEventListener('change',e=>{
 if(e.target.id==='pquand'){brouillon.quand=e.target.value;peindre(true)}
 if(e.target.id==='fichier'&&e.target.files[0]){const i=new Image(),u=URL.createObjectURL(e.target.files[0]);
  i.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,600/i.width);c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);brouillon.img=c.toDataURL('image/jpeg',.7);URL.revokeObjectURL(u);peindre(true)};
  i.onerror=()=>dire('Cette image ne s\'ouvre pas');i.src=u}
});
document.addEventListener('submit',e=>{if(e.target.id!=='fannonce')return;e.preventDefault();hpcEcrire('hpc.annonce',$('#annonce').value.trim());dire('Votre site est à jour');peindre(true)});
