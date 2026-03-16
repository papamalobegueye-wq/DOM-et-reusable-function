// // exo1 fonction d'affichage d'alerte
// // Une fonction réutilisable évite de répéter le même code à chaque message. Le paramètre 'type' rend la
// // fonction flexible.
// let msg = document.getElementById('msg-box');
// function showMessage(text, type) {
//     msg.textContent = text;
// //Le ternaire *(ternary)* condition ? valeurA : valeurB remplace un if/else en une seule ligne.
//     msg.style.color = type === 'success' ? '#2E7D32' : '#C62828';
//     msg.style.fontWeight = 'bold'
// }
// showMessage('contrat enregistré !', 'success');
// showMessage('erreur de connexion !', 'error')

// // exo2 fonction de mise à jour d'une carte produit
// // Regrouper plusieurs mises à jour dans une seule 
// // fonction respecte le principe DRY *(Don't Repeat Yourself
// let myName = document.getElementById('prod-name');
// let myPrice = document.getElementById('prod-price');
// let myStock = document.getElementById('prod-stock');

// function updateProduct(name,price,stock) {
//     myName.textContent = name;
//     myPrice.textContent = price +' €';
//     myStock.textContent = stock;

// }
// updateProduct('Laptop Pro XI', '1 299,00', 45);
// updateProduct('Iphone XV', '700', 45);

// // exo3 fonction de creation d'une ligne de tableau
// // Une fonction qui crée et insère un élément est un pattern *(modèle)* 
// // très courant pour afficher des données dynamiques.
// let items = document.getElementById('sales-table');
// function createRow(mois,montant,status) {
//     let tr = document.createElement('tr');
//     tr.innerHTML = `
//     <td>${mois}</td>
//     <td>${montant} €</td>
//     <td>${status}</td>
//     `;
//     items.appendChild(tr)
// }
// createRow('janv','5 200','valide');
// createRow('Février', '4 800', 'En attente');





// rep1
let box = document.getElementById('msg-box');
function showMessage(text, type) {
    box.textContent = text;
    box.style.color = type === 'success' ? 'green' : 'red'
    
    box.style.fontWeight = 'bold'
}
showMessage('Section validée', 'success');
showMessage('Section validée', 'error');


// rep2
let nameOf = document.getElementById('prod-name');
let priceOf = document.getElementById('prod-price');
let stockOf = document.getElementById('prod-stock');
function updateProduct(name, price, stock) {
    nameOf.textContent ='Marque : '+ name;
    priceOf.textContent ='Le montant : '+ price + ' $'
    stockOf.textContent ='Nombre en stock : '+ stock

}
updateProduct('BMW X6', '120 254', '05');
updateProduct('Macbook Pro', '700', '14');

// rep3
let table = document.getElementById('sales-table');
function createRow(mois,montant,status) {
    let myTr = document.createElement('tr');
    myTr.innerHTML = `
    <td>${mois}</td>
    <td>${montant} $</td>
    <td>${status}</td>
    `
    table.appendChild(myTr)
}
createRow('January','120','Gains')