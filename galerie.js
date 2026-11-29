/* =====================================================================
   GALERIE UCAB-CI — LISTE DES PHOTOS
   ---------------------------------------------------------------------
   Pour ajouter une photo :
   1. Envoyez la photo dans le dossier  images/galerie/
      (nom simple, sans espace ni accent, ex. : recolte-anacarde-2026.jpg)
   2. Copiez une ligne modèle ci-dessous, enlevez les deux barres  //
      au début, puis remplacez le nom du fichier, le titre et la date.
   3. Rubriques possibles (champ « cat ») :
        "recolte"     → Récoltes
        "collecte"    → Collecte et qualité
        "formation"   → Formations
        "cooperative" → Vie coopérative
   Attention : chaque ligne se termine par une virgule.
   ===================================================================== */
window.UCAB_GALERIE = [
  { src: "images/galerie/coton-cueillette.webp",      cat: "recolte",     titre: "Récolte du coton par les productrices" },
  { src: "images/galerie/coton-pesee.webp",           cat: "collecte",    titre: "Pesée du coton graine" },
  { src: "images/galerie/coton-collecte.webp",        cat: "collecte",    titre: "Regroupement du coton graine" },
  { src: "images/galerie/coton-sechage-village.jpg",  cat: "collecte",    titre: "Coton graine rassemblé au village" },
  { src: "images/galerie/anacarde-noix-vertes.webp",  cat: "recolte",     titre: "Anacardier chargé de noix" },
  // { src: "images/galerie/recolte-anacarde-2026.jpg", cat: "recolte",     titre: "Récolte de l’anacarde",        date: "Mars 2026" },
  // { src: "images/galerie/pesee-cooperative.jpg",     cat: "collecte",    titre: "Pesée dans une coopérative",   date: "Avril 2026" },
  // { src: "images/galerie/formation-sechage.jpg",     cat: "formation",   titre: "Formation au séchage",         date: "Mai 2026" },
  // { src: "images/galerie/assemblee-generale.jpg",    cat: "cooperative", titre: "Assemblée générale de l’Union", date: "Juin 2026" },
];
