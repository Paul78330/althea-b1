// Pas de serveur ni de paiement. Prix stockés en centimes.
const produits = {
  tensiometre: {nom:'Tensiomètre de démonstration', prix:8900, categorie:'Diagnostic', stock:true},
  oxymetre: {nom:'Oxymètre de démonstration', prix:3900, categorie:'Diagnostic', stock:true},
  lampe: {nom:'Lampe d’examen de démonstration', prix:14900, categorie:'Équipement', stock:false}
};
const euro = valeur => (valeur / 100).toLocaleString('fr-FR', {style:'currency', currency:'EUR'});
let panier = {};
try {
  const sauvegarde = JSON.parse(localStorage.getItem('althea-panier') || '{}');
  for (const [id, quantite] of Object.entries(sauvegarde || {})) {
    if (produits[id]?.stock && Number.isInteger(quantite) && quantite > 0 && quantite <= 99) panier[id] = quantite;
  }
} catch { panier = {}; }
function enregistrer() {
  try { localStorage.setItem('althea-panier', JSON.stringify(panier)); } catch { /* Mode mémoire si stockage indisponible. */ }
}
function actualiser() {
  document.querySelectorAll('[data-count]').forEach(el => el.textContent = Object.values(panier).reduce((a,b)=>a+b,0));
  const zone = document.querySelector('#panier-contenu');
  if (!zone) return;
  zone.replaceChildren();
  let total = 0;
  for (const [id, quantite] of Object.entries(panier)) {
    const p = produits[id]; total += p.prix * quantite;
    const ligne = document.createElement('div'); ligne.className = 'panier-ligne';
    const texte = document.createElement('p'); texte.textContent = `${p.nom} — ${euro(p.prix)} l’unité`;
    const label = document.createElement('label'); label.textContent = 'Quantité ';
    const champ = document.createElement('input'); champ.type='number'; champ.min='1'; champ.max='99'; champ.value=quantite;
    champ.addEventListener('change', () => {const n=Number(champ.value); if(Number.isInteger(n)&&n>=1&&n<=99){panier[id]=n;enregistrer();actualiser();}else{champ.value=panier[id];}});
    label.append(champ);
    const supprimer = document.createElement('button'); supprimer.textContent='Retirer'; supprimer.setAttribute('aria-label',`Retirer ${p.nom}`);
    supprimer.addEventListener('click',()=>{delete panier[id];enregistrer();actualiser();});
    ligne.append(texte,label,supprimer); zone.append(ligne);
  }
  if (!Object.keys(panier).length) zone.textContent='Votre panier est vide.';
  const frais = AltheaLivraison.fraisLivraison(total);
  document.querySelector('#panier-total').textContent = `Articles : ${euro(total)}. Livraison : ${euro(frais)}. Total de démonstration : ${euro(total + frais)}`;
}
const fiche = document.querySelector('#fiche-nom');
if (fiche) {
  const id = new URLSearchParams(location.search).get('id') || 'tensiometre';
  const p = produits[id];
  if (p) {
    fiche.textContent=p.nom; document.querySelector('#fiche-categorie').textContent=p.categorie;
    document.querySelector('#fiche-reference').textContent=id; document.querySelector('#fiche-prix').textContent=euro(p.prix);
    document.querySelector('#fiche-stock').textContent=p.stock?'Disponible':'En rupture de stock';
    const bouton=document.querySelector('#fiche-ajout');bouton.dataset.add=id;bouton.disabled=!p.stock;
    if (!p.stock) bouton.textContent='Indisponible';
  } else { fiche.textContent='Produit introuvable'; document.querySelector('#fiche-ajout').disabled=true; }
}
document.querySelectorAll('[data-add]').forEach(bouton=>bouton.addEventListener('click',()=>{
  const id=bouton.dataset.add;
  if(!produits[id]?.stock) return;
  panier[id]=Math.min(99,(panier[id]||0)+1); enregistrer();actualiser();
  document.querySelector('#notification').textContent=`${produits[id].nom} ajouté au panier.`;
}));
document.querySelector('#vider-panier')?.addEventListener('click',()=>{panier={};enregistrer();actualiser();});
const recherche=document.querySelector('#recherche');
if(recherche){
  const normaliser=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filtre=()=>{
    const q=normaliser(document.querySelector('#q').value.trim());const cat=document.querySelector('#categorie').value;let nombre=0;
    document.querySelectorAll('.produit').forEach(el=>{const visible=normaliser(el.dataset.name).includes(q)&&(!cat||el.dataset.category===cat);el.hidden=!visible;if(visible)nombre++;});
    document.querySelector('#resultats').textContent=`${nombre} produit(s) trouvé(s).`;
  };
  const cat=new URLSearchParams(location.search).get('categorie');if(cat)document.querySelector('#categorie').value=cat;
  recherche.addEventListener('submit',e=>{e.preventDefault();filtre();});recherche.addEventListener('input',filtre);filtre();
}
document.querySelector('#inscription')?.addEventListener('submit',e=>{
  e.preventDefault();document.querySelector('#message-inscription').textContent='Formulaire valide. Simulation terminée : aucun compte créé, aucune donnée enregistrée.';e.target.reset();
});
actualiser();
