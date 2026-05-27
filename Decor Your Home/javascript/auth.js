const PATTERNS = {
    nom: /^[a-zA-ZÀ-ÿ\s]{2,30}$/,
    telephone: /^(05|06|07)[0-9]{8}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password: /^.{4,}$/
};
function inscription(){
    let nom = document.getElementById("nom").value.trim();
    let prenom = document.getElementById("prenom").value.trim();
    let telephone = document.getElementById("telephone").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");
    if(nom === "" || prenom === "" || telephone === "" || email === "" || password === ""){
        message.innerText = "Veuillez remplir tous les champs ❌";
        message.style.color = "red";
        return;
    }
    if(!PATTERNS.nom.test(nom)){
        message.innerText = "Nom invalide (2-30 lettres uniquement) ❌";
        message.style.color = "red";
        return;
    }
    if(!PATTERNS.nom.test(prenom)){
        message.innerText = "Prénom invalide (2-30 lettres uniquement) ❌";
        message.style.color = "red";
        return;
    }
    if(!PATTERNS.telephone.test(telephone)){
        message.innerText = "Téléphone invalide (format: 05/06/07XXXXXXXX) ❌";
        message.style.color = "red";
        return;
    }
    if(!PATTERNS.email.test(email)){
        message.innerText = "Email invalide ❌";
        message.style.color = "red";
        return;
    }
    if(!PATTERNS.password.test(password)){
        message.innerText = "Mot de passe trop court (min 4 caractères) ❌";
        message.style.color = "red";
        return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let existe = users.find(u => u.email === email);
    if(existe){
        message.innerText = "Cet email est déjà utilisé ❌";
        message.style.color = "red";
        return;
    }
    users.push({
        nom: nom,
        prenom: prenom,
        telephone: telephone,
        email: email,
        password: btoa(password) // Encodage simple
    });
    localStorage.setItem("users", JSON.stringify(users));

    message.innerText = "Inscription réussie ! Vous pouvez vous connecter ✅";
    message.style.color = "green";
    setTimeout(() => {
        document.querySelector("form").reset();
    }, 2000);
}
function connexion(){
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");
    if(email === "" || password === ""){
        message.innerText = "Veuillez remplir tous les champs ❌";
        message.style.color = "red";
        return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let hashedInput = btoa(password);
    let user = users.find(u => u.email === email && u.password === hashedInput);

    if(user){
        message.innerText = "Connexion réussie ! Bienvenue " + user.prenom + " ✅";
        message.style.color = "green";
        localStorage.setItem("currentUser", JSON.stringify(user));
        setTimeout(() => {
            window.location.href = "../index.html";
        }, 1500);
    } else {
        message.innerText = "Email ou mot de passe incorrect ❌";
        message.style.color = "red";
    }
}

function checkSession(){
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if(currentUser){
        console.log("Utilisateur connecté : " + currentUser.prenom + " " + currentUser.nom);
    }
}
function deconnexion(){
    localStorage.removeItem("currentUser");
    window.location.href = "../index.html";
}
document.addEventListener("DOMContentLoaded", function() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let header = document.querySelector("header");
    
    if(currentUser && header) {
        let userInfo = document.createElement("span");
        userInfo.style.cssText = "color:#4a7c59; font-weight:bold; font-size:14px;";
        userInfo.innerText = "👤 " + currentUser.prenom;
        header.appendChild(userInfo);
    }
});