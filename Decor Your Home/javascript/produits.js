const produits = [
    {
        nom: "Canapé beige moderne",
        prix: "179 000 DA",
        categorie: "Canapé",
        image: "../images/canape4.jpg"
    },
    {
        nom: "Canapé gris élégant",
        prix: "155 000 DA",
        categorie: "Canapé",
        image: "../images/canape2.jpg"
    },
    {
        nom: "Canapé design premium",
        prix: "205 000 DA",
        categorie: "Canapé",
        image: "../images/canape3.jpg"
    },
    {
        nom: "Canapé style caramel luxe",
        prix: "135 000 DA",
        categorie: "Canapé",
        image: "../images/canape5.jpg"
    },
    {
        nom: "Canapé rose chic",
        prix: "145 000 DA",
        categorie: "Canapé",
        image: "../images/canape6.jpg"
    },
    {
        nom: "Canapé velours rose",
        prix: "147 000 DA",
        categorie: "Canapé",
        image: "../images/canape1.jpg"
    },
    {
        nom: "Table à manger moderne",
        prix: "84 990 DA",
        categorie: "table",
        image: "../images/table5.jpg"
    },
    {
        nom: "Table avec 6 chaises",
        prix: "109 900 DA",
        categorie: "table",
        image: "../images/table1.jpg"
    },
    {
        nom: "Table ronde design noire",
        prix: "85 000 DA",
        categorie: "table",
        image: "../images/table2.jpg"
    },
    {
        nom: "Table crème élégante",
        prix: "111 000 DA",
        categorie: "table",
        image: "../images/table6.jpg"
    },
    {
        nom: "Table bois naturel moderne",
        prix: "97 750 DA",
        categorie: "table",
        image: "../images/table3.jpg"
    },
    {
        nom: "Meuble rangement bois",
        prix: "86 000 DA",
        categorie: "rangement",
        image: "../images/rangement5.jpg"
    },
    {
        nom: "Bibliothèque design moderne",
        prix: "98 000 DA",
        categorie: "rangement",
        image: "../images/rangement3.jpg"
    },
    {
        nom: "Grande bibliothèque luxe",
        prix: "156 000 DA",
        categorie: "rangement",
        image: "../images/rangement1.jpg"
    },
    {
        nom: "Meuble salle de bain moderne",
        prix: "100 000 DA",
        categorie: "rangement",
        image: "../images/rangement4.jpg"
    },
    {
        nom: "Lit moderne confortable",
        prix: "145 000 DA",
        categorie: "lit",
        image: "../images/lit1.jpg"
    },
    {
        nom: "Lit luxe premium",
        prix: "160 000 DA",
        categorie: "lit",
        image: "../images/lit2.jpg"
    },
    {
        nom: "Lit luxe",
        prix: "160 000 DA",
        categorie: "lit",
        image: "../images/lit6.jpg"
    }
];
const params = new URLSearchParams(window.location.search);
const categorie = params.get("categorie");
function afficherProduits(categorieFiltre) {
    let zone = document.getElementById("liste-produits");
    zone.innerHTML = "";

    for(let i = 0; i < produits.length; i++) {
        if(categorieFiltre === "tous" || produits[i].categorie === categorieFiltre){
            zone.innerHTML += `
                <article class="carte-produit">
                    <figure>
                        <img src="${produits[i].image}" alt="${produits[i].nom}">
                    </figure>
                    <h3>${produits[i].nom}</h3>
                    <p>${produits[i].prix}</p>
                    <button onclick="ajouterPanier('${produits[i].nom}')">Ajouter au panier</button>
                </article>
            `;    
        }
    }
}
if(categorie){
    afficherProduits(categorie);
} else {
    afficherProduits("tous");
}
function ajouterPanier(nomProduit){
    let panier = JSON.parse(localStorage.getItem("panier")) || [];
    panier.push(nomProduit);
    localStorage.setItem("panier", JSON.stringify(panier));
    alert(nomProduit + " ajouté au panier 🛒\nTotal articles : " + panier.length);
}