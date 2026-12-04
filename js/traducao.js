/*
 * PT/EN switch for index.html.
 * The Portuguese text lives in the HTML, so the page reads fine without JS.
 * Elements carry data-i18n (text), data-i18n-html (text with links),
 * data-i18n-alt (img alt), data-i18n-src (img src) or data-i18n-aria (aria-label).
 * The choice is saved in localStorage.
 */
(function () {
  "use strict";

  var en = {
    pular: "Skip to content",
    abrir_menu: "Open menu",
    nav_apps: "Apps",
    nav_sobre: "About",
    nav_equipe: "Team",
    nav_pesquisa: "2020 surveys",
    nav_publicacoes: "Papers",
    nav_contato: "Contact",

    alt_abertura: "A child's hand writing with a finger on a tablet screen",
    titulo: "Children's early writing assessment",
    intro:
      "CLAT brings the writing assessments that teachers do with pencil and paper to tablets and phones. The child writes with a finger; the teacher follows the handwriting and gets a report. Research by PixelLab, at the Institute of Informatics of the Federal University of Goiás, Brazil.",
    publico_pro: "For teachers and literacy professionals",
    publico_clat: "For the child, with a guardian",
    badge_play:
      "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    badge_pro: "Get CLAT Pro on Google Play",
    badge_clat: "Get CLAT on Google Play",

    apps_titulo: "Two apps, one system",
    apps_pro:
      "For teachers and other literacy professionals. You register the children, create dictation and writing activities with your own voice and pictures, and follow each child's results.",
    apps_clat:
      "For the child, always with a guardian. The guardian signs in with a Google account, gives consent and unlocks the app. The child writes with a finger or a stylus and reads back what they wrote.",
    apps_nota:
      'No ads and non-profit. See how we handle data in the <a href="privacidade.html">Privacy Policy</a> (in Portuguese).',

    sobre_titulo: "About",
    sobre_1:
      "The Children Literacy Aid Tools (CLAT) project started as a way to use technology to support early literacy, especially the assessment of children's writing.",
    sobre_2:
      "Under the National Pact for Literacy at the Right Age (PNAIC), a Brazilian federal program created in 2012, some municipal education departments monitored the program with regular assessments of children's writing. Every two months, teachers had to run several assessments, one child at a time. Many of them struggled with:",
    sobre_li1: "literacy classes with 20 or more children;",
    sobre_li2:
      "needing another school professional to look after the rest of the class while the teacher assesses one child;",
    sobre_li3: "organising the children's records by hand;",
    sobre_li4:
      "sharing results with the other professionals who work with children at this stage, such as psychologists, speech therapists and educational psychologists.",
    sobre_3:
      "PNAIC has been discontinued, but writing assessments are still part of everyday life in literacy classrooms.",
    proposta_titulo: "Our proposal",
    proposta_1:
      "We built a way for writing assessments, traditionally done on paper, to also happen in a digital environment. The specialist creates early writing activities and the app records the child's handwriting. Each activity can be fully customised with the specialist's own voice and pictures. Depending on the device, the child writes with a finger or a stylus, on drawing tablets, tablets or phones.",
    proposta_2:
      "Besides the handwriting, CLAT records the gestures the child makes while reading back what they wrote, which are important signs for the assessment. At the end of the activity, the app produces a report similar to the one specialists use in the pencil-and-paper assessment.",
    tese_titulo: "PhD thesis",
    tese_texto:
      "CLAT is the result of Jaline Mombach's PhD thesis in Computer Science, defended in December 2022 at the Federal University of Goiás.",
    tese_link: "Read the thesis in the UFG repository (in Portuguese)",

    equipe_titulo: "Team",
    papel_orientador: "Advisor",
    papel_discente: "Student",
    papel_colaboradora: "Collaborating professor",
    papel_egressa: "Alumna",
    apoio_titulo: "Support",

    pesquisa_titulo: "2020 surveys",
    pesquisa_1:
      "From April to June 2020 we ran two online surveys. One asked mothers, fathers and guardians of children aged 4 to 7 about remote learning during the COVID-19 pandemic. The other asked professionals who work with children learning to write how writing activities and assessments are done.",
    confira: "See the survey summaries (in Portuguese):",
    pesquisa_link_prof: "Survey with professionals",
    pesquisa_link_pais: "Survey with mothers, fathers or guardians",

    publicacoes_titulo: "Papers",
    premio_titulo: "Award",
    premio_texto:
      "Best work of the 5th Luiz Fernando Computing Award, offered by the Brazilian Computer Society's Special Committee on Multimedia and Web Systems (CE-WebMedia)",
    apresentacoes_titulo: "Talks",
    video_defesa: "PhD defence, PPGCC-UFG, 2022",
    capa_defesa_titulo: "PhD defence",
    capa_assistir: "Watch on YouTube",
    video_idc: "Interaction Design and Children (IDC), 2022",
    video_webmedia: "Luiz Fernando Award final, WebMedia 2020",

    midia_titulo: "In the news",

    contato_titulo: "Send us a message",
    campo_email: "Your email",
    campo_mensagem: "Message",
    enviar: "Send",
    enviar_ajuda:
      "The button opens your email app with the message ready. If nothing happens, write to clat.suporte@gmail.com.",

    rodape_privacidade: "Privacy Policy",
    rodape_exclusao: "Delete account and data",
  };

  var KEY = "clat-idioma";
  var originals = new Map();
  var selector =
    "[data-i18n],[data-i18n-html],[data-i18n-alt],[data-i18n-src],[data-i18n-aria]";

  function remember() {
    document.querySelectorAll(selector).forEach(function (el) {
      originals.set(el, {
        html: el.innerHTML,
        alt: el.getAttribute("alt"),
        src: el.getAttribute("src"),
        aria: el.getAttribute("aria-label"),
      });
    });
  }

  function apply(lang) {
    var english = lang === "en";

    document.querySelectorAll(selector).forEach(function (el) {
      var o = originals.get(el);
      if (!o) return;

      if (el.hasAttribute("data-i18n")) {
        var t = en[el.getAttribute("data-i18n")];
        if (english && t) el.textContent = t;
        else el.innerHTML = o.html;
      }
      if (el.hasAttribute("data-i18n-html")) {
        var h = en[el.getAttribute("data-i18n-html")];
        el.innerHTML = english && h ? h : o.html;
      }
      if (el.hasAttribute("data-i18n-alt")) {
        var a = en[el.getAttribute("data-i18n-alt")];
        el.setAttribute("alt", english && a ? a : o.alt);
      }
      if (el.hasAttribute("data-i18n-src")) {
        var src = en[el.getAttribute("data-i18n-src")];
        el.setAttribute("src", english && src ? src : o.src);
      }
      if (el.hasAttribute("data-i18n-aria")) {
        var l = en[el.getAttribute("data-i18n-aria")];
        el.setAttribute("aria-label", english && l ? l : o.aria);
      }
    });

    document.documentElement.lang = english ? "en" : "pt-BR";
    document.querySelectorAll(".idioma").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });

    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {
      /* private mode: the choice just isn't saved */
    }
  }

  function init() {
    remember();

    var saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch (e) {}
    if (saved === "en") apply("en");

    document.querySelectorAll(".idioma").forEach(function (b) {
      b.addEventListener("click", function () {
        apply(b.getAttribute("data-lang"));
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
