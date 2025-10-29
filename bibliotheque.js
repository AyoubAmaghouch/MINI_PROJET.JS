// Structure de données de la bibliothèque
let bibliotheque = [
  { code: 12, titre: "Clean Code", auteur: "Robert C. Martin", annee: 2008, disponible: true, prix: 150 },
  { code: 45, titre: "Eloquent JavaScript", auteur: "Marijn Haverbeke", annee: 2018, disponible: true, prix: 200 },
  { code: 23, titre: "JavaScript: The Good Parts", auteur: "Douglas Crockford", annee: 2008, disponible: false, prix: 180 },
  { code: 67, titre: "You Don't Know JS", auteur: "Kyle Simpson", annee: 2015, disponible: true, prix: 220 }
];

// Fonction pour sauvegarder dans localStorage
function sauvegarderBibliotheque() {
  localStorage.setItem('bibliotheque', JSON.stringify(bibliotheque));
}

// Fonction pour charger depuis localStorage
function chargerBibliotheque() {
  const data = localStorage.getItem('bibliotheque');
  if (data) {
    bibliotheque = JSON.parse(data);
  }
}

// Afficher un livre à partir de son code
function afficherLivre(code) {
  const livre = bibliotheque.find(l => l.code === parseInt(code));
  return livre || null;
}

// Rechercher un livre par son titre
function rechercherLivreParTitre(titre) {
  return bibliotheque.filter(livre => 
    livre.titre.toLowerCase().includes(titre.toLowerCase())
  );
}

// Supprimer un livre à partir de son code
function supprimerLivre(code) {
  const index = bibliotheque.findIndex(l => l.code === parseInt(code));
  if (index !== -1) {
    bibliotheque.splice(index, 1);
    sauvegarderBibliotheque();
    return true;
  }
  return false;
}

// Ajouter un nouveau livre
function ajouterLivre(livre) {
  // Générer un code unique si non fourni
  if (!livre.code || livre.code === '') {
    livre.code = Math.max(...bibliotheque.map(l => l.code), 0) + 1;
  }
  
  // Vérifier que le code n'existe pas déjà
  if (bibliotheque.find(l => l.code === parseInt(livre.code))) {
    return false; // Code déjà existant
  }
  
  // Convertir les types appropriés
  livre.code = parseInt(livre.code);
  livre.annee = parseInt(livre.annee);
  livre.prix = parseFloat(livre.prix);
  livre.disponible = livre.disponible === true || livre.disponible === 'true';
  
  bibliotheque.push(livre);
  sauvegarderBibliotheque();
  return true;
}

// Nombre total des livres
function nombreTotalLivres() {
  return bibliotheque.length;
}

// Nombre des livres disponibles
function nombreLivresDisponibles() {
  return bibliotheque.filter(livre => livre.disponible).length;
}

// Emprunter un livre
function emprunterLivre(code) {
  const livre = bibliotheque.find(l => l.code === parseInt(code));
  if (livre && livre.disponible) {
    livre.disponible = false;
    sauvegarderBibliotheque();
    return true;
  }
  return false;
}

// Retourner un livre
function retournerLivre(code) {
  const livre = bibliotheque.find(l => l.code === parseInt(code));
  if (livre && !livre.disponible) {
    livre.disponible = true;
    sauvegarderBibliotheque();
    return true;
  }
  return false;
}

// Statistiques supplémentaires
function valeurTotaleStock() {
  return bibliotheque.reduce((total, livre) => total + livre.prix, 0);
}

function moyennePrix() {
  if (bibliotheque.length === 0) return 0;
  return valeurTotaleStock() / bibliotheque.length;
}

function livreLePlusCher() {
  if (bibliotheque.length === 0) return null;
  return bibliotheque.reduce((max, livre) => livre.prix > max.prix ? livre : max);
}

// Charger les données au démarrage
chargerBibliotheque();