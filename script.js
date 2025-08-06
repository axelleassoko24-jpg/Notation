const ratings = document.querySelectorAll('.rating');

ratings.forEach(rating => {
  rating.addEventListener('change', () => {
    const note = rating.value;
    const itemName = rating.previousElementSibling.textContent;
    alert(`Tu as noté "${itemName}" avec ${note} étoile(s) 🌟`);
  });
});
document.getElementById("formulaire").addEventListener("submit", function(event) {
  event.preventDefault(); // Empêche le rechargement de la page
  const commentaire = document.getElementById("commentaire").value;
  console.log("Commentaire validé :", commentaire);
  // Tu peux ensuite l’envoyer à ton base de données ou l’afficher
});

