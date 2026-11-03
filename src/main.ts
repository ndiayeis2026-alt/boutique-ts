const champ = document.querySelector<HTMLInputElement>("#quantite");
const bouton = document.querySelector<HTMLButtonElement>("#ajouter");
const resultat = document.querySelector<HTMLElement>("#resultat");

if (!champ || !bouton || !resultat) {
  throw new Error("Un élément est introuvable : vérifiez les id dans index.html");
}

bouton.addEventListener("click", () => {
  const quantite = Number(champ.value);
  resultat.textContent = "Quantité saisie : " + quantite;
  console.log("Quantité :", quantite);
});