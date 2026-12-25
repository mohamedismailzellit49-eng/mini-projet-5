let scoreJoueur = 0;
let scoreOrdi = 0;
let partieFinie = false;

function jouer(joueur) {
  // Si la partie est finie, on ne fait rien
  if (partieFinie) {
    return;
  }

  // L'ordinateur choisit au hasard
  const choix = ["pierre", "feuille", "ciseaux"];
  const ordi = choix[Math.floor(Math.random() * 3)];

  // On compare les deux choix
  let resultat = "";
  if (joueur === ordi) {
    resultat = "égalité";
  } else if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    scoreJoueur = scoreJoueur + 1;
    resultat = "gagné";
  } else {
    scoreOrdi = scoreOrdi + 1;
    resultat = "perdu";
  }

  // On affiche le duel, le résultat et les scores
  document.getElementById("duel").innerHTML = "Toi : " + joueur + " | Ordinateur : " + ordi;
  document.getElementById("message").innerHTML = "Manche " + resultat;
  document.getElementById("score-joueur").innerHTML = scoreJoueur;
  document.getElementById("score-ordi").innerHTML = scoreOrdi;

  // Historique : on ajoute une ligne dans la liste
  const ligne = document.createElement("li");
  ligne.innerHTML = joueur + " contre " + ordi + " : " + resultat;
  document.getElementById("historique").appendChild(ligne);

  // Le premier à 5 points gagne la partie
  if (scoreJoueur === 5) {
    document.getElementById("message").innerHTML = "Bravo, tu as gagné la partie !";
    partieFinie = true;
  } else if (scoreOrdi === 5) {
    document.getElementById("message").innerHTML = "L'ordinateur gagne la partie.";
    partieFinie = true;
  }
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  partieFinie = false;
  document.getElementById("duel").innerHTML = "Fais ton choix pour commencer.";
  document.getElementById("message").innerHTML = "";
  document.getElementById("score-joueur").innerHTML = 0;
  document.getElementById("score-ordi").innerHTML = 0;
  document.getElementById("historique").innerHTML = "";
}
