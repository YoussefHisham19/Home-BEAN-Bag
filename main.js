
const filterBtns = document.querySelectorAll('button[data-filter]');
const products = document.querySelectorAll("#products .product");

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');

    products.forEach(product => {
      if (filter === "All" || product.getAttribute("data-category") === filter) {
        product.classList.remove("hidden");
      } else {
        product.classList.add("hidden");
      }
    });
  });
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    filterBtns.forEach(btn=> btn.classList.remove("active"));
    this.classList.add("active");
  });
});