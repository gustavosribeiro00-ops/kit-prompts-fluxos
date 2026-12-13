// Carrossel
(function () {
  const slides = document.querySelector('.slides');
  const controles = document.querySelector('.controles');
  if (!slides || slides.children.length < 2) return;

  const total = slides.children.length;
  const contador = controles.querySelector('.contador');
  const atual = () => Math.round(slides.scrollLeft / slides.clientWidth);
  const atualizar = () => { contador.textContent = `${atual() + 1} / ${total}`; };

  controles.addEventListener('click', (e) => {
    const botao = e.target.closest('button[data-dir]');
    if (!botao) return;
    const destino = (atual() + Number(botao.dataset.dir) + total) % total;
    slides.scrollTo({ left: destino * slides.clientWidth, behavior: 'smooth' });
  });

  slides.addEventListener('scroll', atualizar, { passive: true });
  controles.hidden = false;
  atualizar();
})();

// Checkout: enquanto o link for um placeholder, evita a página de erro no preview.
document.querySelectorAll('a[data-checkout]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('href').startsWith('{{')) {
      e.preventDefault();
      link.parentElement.querySelector('.aviso').hidden = false;
      return;
    }
    // PIXEL: dispare aqui o evento de início de checkout (ex.: InitiateCheckout),
    // caso a Nexofy ou a Cakto ainda não façam isso, para não contar em dobro.
    // UTM: o repasse dos parâmetros fica por conta do script da Nexofy (ver index.html).
  });
});
