/*
 * Entrance motion: every icon and figure arrives the first time it is seen.
 * Each kind moves in its own way. "Do papel para a tela" plays in the order of the
 * activity: the orange voice line is drawn, then the syllables and the record tile.
 * Only translate, scale, rotate, opacity and clip-path are animated, so hover
 * transforms keep working. Without JS, or with reduced motion, everything is just there.
 */
(function () {
  "use strict";

  if (!window.IntersectionObserver || !Element.prototype.animate ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var ease = "cubic-bezier(0.16, 1, 0.3, 1)";
  var emLinha = window.matchMedia("(min-width: 768px)").matches;
  var cenas = document.querySelectorAll(".cena");
  var animacoes = new Map();

  cenas.forEach(function (cena, i) {
    var inicio = emLinha ? i * 1100 : 0;
    var lista = [];

    function animar(el, quadros, atraso, duracao) {
      var a = el.animate(quadros, { delay: inicio + atraso, duration: duracao, easing: ease, fill: "both" });
      a.pause();
      lista.push(a);
    }

    animar(cena.querySelector("img"),
      [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], 0, 1200);

    cena.querySelectorAll(".silaba").forEach(function (silaba, j) {
      animar(silaba,
        [{ opacity: 0, translate: "0 18px", scale: "0.4" }, { opacity: 1, translate: "0 0", scale: "1" }],
        700 + j * 350, 500);
    });

    animar(cena.querySelector(".cena__registro"),
      [{ opacity: 0, translate: "0 14px", scale: "0.85" }, { opacity: 1, translate: "0 0", scale: "1" }],
      900, 500);

    animacoes.set(cena, lista);
  });

  // In a row, the first scene on screen starts all three, so the order holds.
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      (emLinha ? Array.prototype.slice.call(cenas) : [entrada.target]).forEach(function (cena) {
        (animacoes.get(cena) || []).forEach(function (a) { a.play(); });
        animacoes.delete(cena);
        observador.unobserve(cena);
      });
    });
  }, { threshold: 0.45 });

  cenas.forEach(function (cena) { observador.observe(cena); });

  // Everything else: [selector, kind, pseudo-element].
  var tipos = {
    // small tiles and icons spin into place
    peca: { de: { opacity: 0, scale: "0.3", rotate: "-30deg" }, duracao: 700 },
    // portraits and app icons land with a counter turn
    retrato: { de: { opacity: 0, scale: "0.6", rotate: "12deg", translate: "0 28px" }, duracao: 800 },
    // large pictures and videos open from the bottom
    quadro: { de: { opacity: 0, scale: "0.92", translate: "0 36px", clipPath: "inset(18% 0 0 0 round 32px)" },
      para: { clipPath: "inset(0% 0 0 0 round 32px)" }, duracao: 900 },
    // logos, news and buttons rise one after another
    sobe: { de: { opacity: 0, translate: "0 32px", scale: "0.9" }, duracao: 700 }
  };

  var alvos = [
    [".inicio__cena", "quadro"],
    [".chamada__icone, .caminho__topo img, .pessoa img", "retrato"],
    [".passos .numero, .etica__titulo i", "peca"],
    [".percurso__etapa", "peca", "::before"],
    [".loja, .logo__imagem, .selo-ufg, .noticia, .contatos li", "sobe"],
    [".noticia img", "peca"],
    [".loja__icone", "peca"],
    [".video-bloco .video, .premio", "quadro"],
    [".video-capa__arte", "retrato"],
    [".video-yt__play, .video-capa__play", "peca"]
  ];

  var fila = new Map();
  alvos.forEach(function (alvo) {
    var tipo = tipos[alvo[1]];
    document.querySelectorAll(alvo[0]).forEach(function (el) {
      var fim = { opacity: 1, scale: "1", rotate: "0deg", translate: "0 0" };
      var para = {};
      Object.keys(tipo.de).forEach(function (chave) { para[chave] = fim[chave]; });
      Object.assign(para, tipo.para);
      var a = el.animate([tipo.de, para],
        { duration: tipo.duracao, easing: ease, fill: "both", pseudoElement: alvo[2] });
      a.pause();
      a.onfinish = function () { a.cancel(); }; // the end state is the page's own
      if (!fila.has(el)) fila.set(el, []);
      fila.get(el).push(a);
    });
  });

  var aoVer = new IntersectionObserver(function (entradas) {
    var ordem = 0;
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      var atraso = Math.min(ordem++ * 90, 630); // neighbours arrive one by one
      fila.get(entrada.target).forEach(function (a) {
        a.effect.updateTiming({ delay: atraso });
        a.play();
      });
      aoVer.unobserve(entrada.target);
    });
  }, { threshold: 0.15 });

  fila.forEach(function (lista, el) { aoVer.observe(el); });
})();
