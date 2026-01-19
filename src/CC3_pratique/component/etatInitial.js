export const etatInitial = {
  projets: [
    {
      id: 1,
      nom: "Créer un site vitrine",
      dateDeCreation: "2026-01-01",
      dateFin: "2026-01-20",
      taches: [
        { id: 1, nom: "Rédiger le contenu", echeance: "2026-01-10", statut: "En cours" },
        { id: 2, nom: "Créer la maquette", echeance: "2026-01-15", statut: "Terminée" },
      ],
    },
    {
      id: 2,
      nom: "Développer une application mobile",
      dateDeCreation: "2026-01-05",
      dateFin: "2026-02-05",
      taches: [
        { id: 1, nom: "Créer l'interface", echeance: "2026-01-20", statut: "En cours" },
        { id: 2, nom: "Tester l'application", echeance: "2026-01-25", statut: "Non commencée" },
      ],
    },
    {
      id: 3,
      nom: "Refonte du blog d'entreprise",
      dateDeCreation: "2026-01-10",
      dateFin: "2026-02-15",
      taches: [
        { id: 1, nom: "Mettre à jour le design", echeance: "2026-01-20", statut: "Terminée" },
        { id: 2, nom: "Ajouter de nouveaux articles", echeance: "2026-01-30", statut: "En cours" },
        { id: 3, nom: "Optimiser le SEO", echeance: "2026-02-10", statut: "Non commencée" },
      ],
    },
    {
      id: 4,
      nom: "Créer une boutique en ligne",
      dateDeCreation: "2026-01-15",
      dateFin: "2026-03-01",
      taches: [
        { id: 1, nom: "Configurer le système de paiement", echeance: "2026-01-25", statut: "En cours" },
        { id: 2, nom: "Ajouter les produits", echeance: "2026-02-10", statut: "Non commencée" },
        { id: 3, nom: "Mettre en place un service de livraison", echeance: "2026-02-20", statut: "Non commencée" },
      ],
    },
    {
      id: 5,
      nom: "Application de gestion de tâches",
      dateDeCreation: "2026-01-20",
      dateFin: "2026-02-28",
      taches: [
        { id: 1, nom: "Définir l'architecture", echeance: "2026-01-30", statut: "En cours" },
        { id: 2, nom: "Développer la fonctionnalité de rappel", echeance: "2026-02-10", statut: "Non commencée" },
        { id: 3, nom: "Ajouter un système de priorités", echeance: "2026-02-20", statut: "Non commencée" },
      ],
    },
  ],
};
