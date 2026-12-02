
document.addEventListener('DOMContentLoaded', () => {
  const search = document.querySelector('#characterSearch');
  if (search) {
    search.addEventListener('input', () => {
      const term = search.value.toLocaleLowerCase('es');
      document.querySelectorAll('.character-card').forEach(card => {
        card.classList.toggle('hidden', !card.dataset.name.toLocaleLowerCase('es').includes(term));
      });
    });
  }
});
