import { Application } from "@hotwired/stimulus"

const application = Application.start()

// Configure Stimulus development experience
application.debug = false
window.Stimulus   = application

export { application }

// let reponse = '';
// const inputReponse = document.getElementById('reponse');

// // Attendre que le DOM soit chargé
// document.addEventListener('DOMContentLoaded', function() {
//   // Mettre à jour la variable reponse quand on tape dans l'input
//   inputReponse.addEventListener('input', function() {
//     reponse = this.value.toUpperCase();
//   });

//   // Cliquer sur une lettre pour l'ajouter à la réponse
//   document.querySelectorAll('.lettre-box').forEach(box => {
//     box.addEventListener('click', function() {
//       const lettre = this.dataset.lettre;

//       if (this.classList.contains('selectionnee')) {
//         this.classList.remove('selectionnee');
//         reponse = reponse.replace(lettre, '');
//       } else {
//         this.classList.add('selectionnee');
//         reponse += lettre;
//       }

//       inputReponse.value = reponse;
//     });
//   });

//   // Permettre d'appuyer sur Entrée pour valider
//   inputReponse.addEventListener('keypress', function(e) {
//     if (e.key === 'Enter') {
//       validerReponse();
//     }
//   });

//   // Permettre d'appuyer sur Backspace pour effacer une lettre
//   inputReponse.addEventListener('keydown', function(e) {
//     if (e.key === 'Backspace' && reponse.length > 0) {
//       const derniereLettreEffacee = reponse[reponse.length - 1];

//       // Désélectionner la dernière lettre de la grille
//       document.querySelectorAll('.lettre-box').forEach(box => {
//         if (box.dataset.lettre === derniereLettreEffacee && box.classList.contains('selectionnee')) {
//           box.classList.remove('selectionnee');
//         }
//       });
//     }
//   });
// });

// function effacerReponse() {
//   reponse = '';
//   inputReponse.value = '';
//   document.querySelectorAll('.lettre-box').forEach(box => {
//     box.classList.remove('selectionnee');
//   });
//   document.getElementById('resultat').innerHTML = '';
// }

// function validerReponse() {
//   const resultatDiv = document.getElementById('resultat');

//   if (reponse.trim() === '') {
//     resultatDiv.innerHTML = '<div class="resultat-erreur">⚠️ Veuillez entrer une réponse</div>';
//     return;
//   }

//   // Récupérer la grille depuis les data attributes
//   const lettresDisponibles = Array.from(document.querySelectorAll('.lettre-box'))
//     .map(box => box.dataset.lettre)
//     .join('');

//   let valide = true;
//   let messageLettres = '';

//   for (let lettre of reponse) {
//     if (!lettresDisponibles.includes(lettre)) {
//       valide = false;
//       messageLettres += `<br>❌ La lettre "${lettre}" n'est pas dans la grille`;
//     }
//   }

//   if (!valide) {
//     resultatDiv.innerHTML = '<div class="resultat-erreur">Erreur:' + messageLettres + '</div>';
//   } else {
//     resultatDiv.innerHTML = '<div class="resultat-succes">✅ Réponse valide ! Vous avez trouvé : <strong>' + reponse + '</strong></div>';
//   }
// }
