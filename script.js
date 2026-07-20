// Reveal product cards as they enter the viewport.
(function () {
  var cards = document.querySelectorAll(".product-card");
  if (!("IntersectionObserver" in window) || cards.length === 0) {
    cards.forEach(function (c) { c.classList.add("in-view"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach(function (card, i) {
    card.style.transitionDelay = (i % 3) * 70 + "ms";
    observer.observe(card);
  });
})();
