const COMMANDE_PATTERNS = {
    nom: /^[a-zA-ZÀ-ÿ\s]{2,50}$/,
    telephone: /^(05|06|07)[0-9]{8}$/,
    adresse: /^.{5,200}$/
};
function commander(){
    let nom = document.getElementById("nom").value.trim();
    let telephone = document.getElementById("telephone").value.trim();
    let adresse = document.getElementById("adresse").value.trim();
    let produit = document.getElementById("produit").value;
    let message = document.getElementById("messageCommande");
    if(nom === "" || telephone === "" || adresse === "" || produit === ""){
        message.innerText = "Veuillez remplir tous les champs ❌";
        message.style.color = "red";
        return;
    }
    if(!COMMANDE_PATTERNS.nom.test(nom)){
        message.innerText = "Nom invalide (lettres uniquement, 2-50 caractères) ❌";
        message.style.color = "red";
        return;
    }
    if(!COMMANDE_PATTERNS.telephone.test(telephone)){
        message.innerText = "Téléphone invalide (format: 05/06/07XXXXXXXX) ❌";
        message.style.color = "red";
        return;
    }
    if(!COMMANDE_PATTERNS.adresse.test(adresse)){
        message.innerText = "Adresse invalide (5-200 caractères) ❌";
        message.style.color = "red";
        return;
    }
    alert("Produit commandé : " + produit + " ✅");
    message.innerText = "Commande envoyée avec succès ! Nous vous contacterons bientôt ✅";
    message.style.color = "green";
    document.querySelector("form").reset();
}