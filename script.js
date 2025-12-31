function nextPage(pageNumber) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });

  document.getElementById(`page${pageNumber}`).classList.add('active');
}
