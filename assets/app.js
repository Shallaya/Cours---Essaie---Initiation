// je selectionne et je stoke la balise H1 par son ID, la balise est une const mais on peut changer sa propriete
const titreH1 = document.getElementById('titre'); // mettre "titre", le nom de ID,  et non "h1" avec le "getelementById"

titreH1.style.color = 'green'; // on change la propriete de h1

console.log(titreH1);

titreH1.innerText = 'en attente';
titreH1.textContent = 'Autre Titre'; // les deux propriétés (innerText et textContent) font la même chose


// declaration d'un nombre et incrementer de un

let nombre = 25;
console.log(nombre);

nombre = nombre + 1;
console.log(nombre);

nombre += 1; 
console.log(nombre);

nombre ++;  // incrémente juste de 1
console.log(nombre);


// concatenation de texte

let debut = "Je suis un texte";
let fin = "qui traite de l'apprentissage de Javascript";

console.log(debut + " " + fin);

// ! //////////////////////////////////////////////////////////////////////////////////////////////

const btn = document.getElementById('bouton'); // on pourrait mettre .querrySelector('#bouton')
console.log(btn);

btn.addEventListener('click', function() // , function() {} peut etre remplacé par , () => {}
{ 
    console.log('bouton clické');
});


const cr = document.getElementById('carré'); // on pourrait mettre .querrySelector('#bouton')
console.log(cr);

cr.addEventListener('click', () => 
    {
        cr.style.display="none";
    });

const titreH2 = document.querySelector('#titre')
console.log(titreH1)

titreH2.addEventListener('click', () => 
    {
        cr.style.display="block";
    });
