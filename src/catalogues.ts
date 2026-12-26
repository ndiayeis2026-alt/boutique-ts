export type Produit = {
  id: number;
  nom: string;
  prix: number;
  categorie: string;
  description: string;
};

export const catalogue: Produit[] = [
  {
    id: 1,
    nom: "T-shirt",
    prix: 5000,
    categorie: "vetements",
    description: "T-shirt confortable"
  },
  {
    id: 2,
    nom: "Jean",
    prix: 12000,
    categorie: "vetements",
    description: "Jean classique"
  },
  {
    id: 3,
    nom: "Baskets",
    prix: 20000,
    categorie: "chaussures",
    description: "Baskets modernes"
  },
  {
    id: 4,
    nom: "Sandales",
    prix: 8000,
    categorie: "chaussures",
    description: "Sandales légères"
  },
  {
    id: 5,
    nom: "Sac",
    prix: 10000,
    categorie: "accessoires",
    description: "Sac pratique"
  },
  {
    id: 6,
    nom: "Lampe",
    prix: 7500,
    categorie: "maison",
    description: "Lampe décorative"
  }
];