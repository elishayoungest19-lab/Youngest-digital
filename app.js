const products = [
  {id:"demo-001",title:"Guide pratique de gestion financière",category:"documents",type:"digital",icon:"▤",price:{BI:12000,CD:18000},description:"Un guide de démonstration pour mieux organiser ses finances."},
  {id:"demo-002",title:"Modèle professionnel de CV",category:"documents",type:"digital",icon:"▧",price:{BI:5000,CD:7500},description:"Un modèle modifiable pour préparer votre candidature."},
  {id:"demo-003",title:"Initiation au marketing digital",category:"formations",type:"digital",icon:"▶",price:{BI:25000,CD:38000},description:"Une formation de démonstration accessible en ligne."},
  {id:"demo-004",title:"Formation informatique pratique",category:"formations",type:"digital",icon:"⌘",price:{BI:30000,CD:45000},description:"Des notions pratiques pour développer vos compétences."},
  {id:"demo-005",title:"Conception d'une affiche publicitaire",category:"services",type:"digital",icon:"✧",price:{BI:20000,CD:30000},description:"Une prestation graphique réalisée à distance."},
  {id:"demo-006",title:"Création de site vitrine",category:"services",type:"digital",icon:"⌘",price:{BI:150000,CD:225000},description:"Une offre de démonstration pour votre présence en ligne."},
  {id:"demo-007",title:"Écouteurs sans fil",category:"materiel",type:"physical",icon:"◖))",price:{BI:45000,CD:68000},description:"Exemple de produit physique avec livraison à organiser."},
  {id:"demo-008",title:"Support ajustable pour téléphone",category:"materiel",type:"physical",icon:"▣",price:{BI:18000,CD:27000},description:"Exemple d'accessoire disponible sur commande."}
];

let selectedCategory = "all";
let cart = [];
let country = "BI";
const currency = {BI:"FBU",CD:"CDF"};
const formatPrice = value => new Intl.NumberFormat("fr-FR").format(value) + " " + currency[country];

function renderProducts(){
  const query = document.getElementById("searchInput").value.trim().toLocaleLowerCase("fr");
  const type = document.getElementById("typeFilter").value;
  const visible = products.filter(p =>
    (selectedCategory === "all" || p.category === selectedCategory) &&
    (type === "all" || p.type === type) &&
    (p.title + " " + p.description).toLocaleLowerCase("fr").includes(query)
  );
  const grid = document.getElementById("productGrid");
  if(!visible.length){grid.innerHTML='<div class="empty">Aucun résultat. Essayez une autre recherche.</div>';return;}
  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-visual ${p.type === "physical" ? "physical" : ""}">
        <span class="product-type">${p.type === "digital" ? "NUMÉRIQUE" : "PHYSIQUE"}</span>
        <span aria-hidden="true">${p.icon}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="product-bottom"><span class="price">${formatPrice(p.price[country])}</span>
          <button class="add-button" data-add="${p.id}" aria-label="Ajouter ${p.title} au panier">+</button>
        </div>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-add]").forEach(btn => btn.addEventListener("click", () => {
    const p = products.find(item => item.id === btn.dataset.add);
    cart.push(p); document.getElementById("cartCount").textContent = cart.length;
    toast("Article ajouté au panier de démonstration.");
  }));
}
function toast(message){
  const el = document.getElementById("toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(()=>el.classList.remove("show"),2600);
}
document.querySelectorAll(".category-card").forEach(btn => btn.addEventListener("click",()=>{
  document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active"); selectedCategory=btn.dataset.category; renderProducts();
}));
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("typeFilter").addEventListener("change",renderProducts);
document.getElementById("countrySelect").addEventListener("change",e=>{country=e.target.value;renderProducts();toast("Affichage des prix en "+currency[country]+".");});
document.getElementById("cartButton").addEventListener("click",()=>toast(cart.length ? "Panier de démonstration : "+cart.length+" article(s). La commande sera activée après connexion." : "Votre panier est vide."));
document.getElementById("sellerButton").addEventListener("click",()=>toast("Le formulaire de candidature vendeur sera ajouté avec l'espace vendeur."));
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
window.showYBToast = toast;
document.getElementById("accountButton").addEventListener("click",()=>{const d=document.getElementById("authDialog");if(d&&!d.open)d.showModal();});
