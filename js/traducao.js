/*
 * PT/EN switch for index.html.
 * The Portuguese text lives in the HTML, so the page reads fine without JS.
 * Elements carry data-i18n (text), data-i18n-html (text with links),
 * data-i18n-alt (img alt), data-i18n-src (img src), data-i18n-aria (aria-label)
 * or data-i18n-title (title attribute).
 * The choice is saved in localStorage.
 */
(function () {
  "use strict";

  var en = {
    pagina_titulo: "CLAT · Assessing children's early writing",
    pular: "Skip to content",
    nav_principal: "Main navigation",
    abrir_menu: "Open menu",
    logo_inicio: "CLAT home",
    nav_apps: "Apps",
    nav_sobre: "About",
    nav_equipe: "Team",
    nav_pesquisa: "2020 surveys",
    nav_publicacoes: "Publications",
    nav_contato: "Contact",

    alt_abertura: "A child writing on a tablet",
    titulo: "Assessing children's early writing",
    intro:
      "CLAT brings traditional pencil-and-paper writing assessments to tablets and phones. Children write with a finger, and teachers can review their writing strokes and receive a report. CLAT grew out of research at PixelLab, part of the Institute of Informatics at the Federal University of Goiás in Brazil.",
    publico_pro: "For teachers and literacy professionals",
    publico_clat: "For children, with a parent or guardian",
    badge_play:
      "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    badge_pro: "Get CLAT Pro on Google Play",
    badge_clat: "Get CLAT on Google Play",

    apps_titulo: "Two apps, one system",
    apps_pro:
      "Teachers and other literacy professionals can register children, create dictation and writing activities with their own recordings and images, and review each child's results.",
    apps_clat:
      "Children use CLAT with a parent or guardian, who signs in with a Google account and gives consent before they can use the app. Children write with a finger or stylus and read aloud what they wrote.",
    apps_nota:
      'CLAT is a nonprofit project, and neither app contains ads. See how we handle data in the <a href="privacidade.html" hreflang="pt-BR">Privacy Policy</a> (in Portuguese).',
    apps_video_titulo: "Introduction to CLAT Pro (video)",

    sobre_titulo: "About",
    sobre_1:
      "The Children Literacy Aid Tools (CLAT) project explores how technology can support early literacy, with a focus on assessing children's writing.",
    sobre_2:
      "Brazil launched the National Pact for Literacy at the Right Age (PNAIC) in 2012. As part of the program, some municipal education departments monitored children's writing through regular assessments. Every two months, teachers assessed children one at a time. Many teachers faced the following challenges:",
    sobre_li1: "assessing children in classes of 20 or more;",
    sobre_li2:
      "finding another staff member to supervise the rest of the class during individual assessments;",
    sobre_li3: "organizing children's records by hand;",
    sobre_li4:
      "sharing results with other professionals who work with children at this stage, such as psychologists, speech-language pathologists, and educational psychologists.",
    sobre_3:
      "Writing assessments remain part of everyday classroom practice in early literacy after the end of PNAIC.",
    proposta_titulo: "Our proposal",
    proposta_1:
      "We designed CLAT so educators can administer traditional writing assessments digitally. Educators create early writing activities with their own recordings and images, and the app captures each child's handwriting. Depending on the device, children write with a finger or stylus on a graphics tablet, tablet, or phone.",
    proposta_2:
      "CLAT also records the child's gestures as they read aloud what they wrote. These gestures give educators additional clues for the assessment. At the end of the activity, the app generates a report similar to those used in pencil-and-paper assessments.",
    proposta_video_titulo: "How CLAT works (video)",
    tese_titulo: "PhD dissertation",
    tese_texto:
      "CLAT grew out of Jaline Mombach's doctoral research in computer science. She defended her dissertation in December 2022 at the Federal University of Goiás.",
    tese_etica: "The Research Ethics Committee of the Federal University of Goiás approved the study.",
    tese_percurso: "Explore how the research shaped CLAT",
    tese_link: "Read the dissertation in the UFG repository (in Portuguese)",

    percurso_pagina: "How CLAT was developed · CLAT",
    percurso_titulo: "How CLAT was developed",
    percurso_linha_fina: "From pencil-and-paper dictation to the CLAT and CLAT Pro apps",
    percurso_intro:
      "How can teachers assess early writing remotely and still observe children's handwriting and how they read back what they wrote? This question guided Jaline Mombach's doctoral research at the Institute of Informatics of the Federal University of Goiás (UFG), under the supervision of Fabrizzio Soares.",
    percurso_etica_titulo: "Research ethics approval",
    percurso_etica:
      "The UFG Research Ethics Committee (CEP/UFG) approved the study under decision No. 3.914.923. The study is registered in Plataforma Brasil under CAAE 27555419.2.0000.5083. Participating teachers and the children's legal guardians signed the relevant consent forms.",
    percurso_investigacao_titulo: "What pencil-and-paper assessments reveal",
    percurso_investigacao:
      "When children point to what they wrote as they read it aloud, teachers can see how they connect spoken sounds to their writing. The research began by examining this practice and mapping existing digital tools. After schools closed in 2020, two online surveys gathered responses from 104 literacy professionals and 119 parents and guardians of children ages 4 to 7.",
    percurso_ilustracao_alt: "Open a larger illustration of the pencil-and-paper assessment",
    percurso_ilustracao_legenda:
      "The child writes a word and points to it while reading it aloud. The teacher marks the paper to show how the child read it.",
    percurso_questionarios: "See the results of the 2020 surveys (in Portuguese)",
    percurso_desenvolvimento_titulo: "From one prototype to two apps",
    percurso_desenvolvimento_1:
      "The study used Design Science Research to investigate the problem, build prototypes, and evaluate them with users. In the first prototype, the tablet dictated words using a synthesized voice. Teacher feedback showed that educators needed to adapt the content and instructions to their classroom practices.",
    percurso_desenvolvimento_2:
      "CLAT Pro lets teachers create activities with their own recordings and images. In CLAT, children write with a finger or stylus and then read aloud. The app captures their handwriting, voice, and reading gestures for teachers to review.",
    percurso_avaliacao_titulo: "Testing with children and evaluating the apps in schools",
    percurso_avaliacao_1:
      "In the concept test, eight children ages 4 to 7 completed the same dictation exercise in three ways: on paper, on a tablet with a finger, and on a tablet with a stylus. The stylus was the favorite in that test. In the school sessions, some children switched between the stylus and their finger.",
    percurso_avaliacao_2:
      "The school evaluation involved 92 children and six teachers across seven classes at three schools. Teachers prepared the activities and then reviewed the children's writing and reading in the app. In interviews, all six teachers said they were able to assess early writing using the records available to them.",
    percurso_fontes_titulo: "Dissertation and case study",
    percurso_defesa:
      "The dissertation was defended at UFG on December 21, 2022. Section 4.2 documents the ethics approval. Chapters 7 and 8 describe the tests with children and the school evaluation.",
    percurso_portfolio: "Read the full case study in Jaline Mombach's portfolio (in Portuguese)",
    percurso_inicio: "Home",

    equipe_titulo: "Team",
    papel_orientador: "Advisor",
    papel_discente: "Student",
    papel_colaboradora: "Faculty collaborator",
    papel_egressa: "Alumna",
    apoio_titulo: "Project supporters",

    pesquisa_titulo: "2020 surveys",
    pesquisa_1:
      "From April to June 2020, we conducted two online surveys. One asked parents and guardians of children ages 4 to 7 about remote learning during the COVID-19 pandemic. The other asked literacy professionals how they conduct writing activities and assess children's writing.",
    confira: "Survey summaries (in Portuguese)",
    pesquisa_link_prof: "Survey of literacy professionals",
    pesquisa_link_pais: "Survey of parents and guardians",

    publicacoes_titulo: "Publications",
    premio_titulo: "Award",
    premio_texto:
      "Winner of the fifth Luiz Fernando Computing Award, presented by the Brazilian Computer Society's Special Committee on Multimedia and Web Systems (CE-WebMedia)",
    apresentacoes_titulo: "Presentations",
    video_defesa: "PhD defense, PPGCC-UFG, 2022",
    capa_defesa_titulo: "PhD defense",
    capa_defesa_info: "Jaline Mombach · PPGCC-UFG · December 21, 2022",
    capa_assistir: "Watch on YouTube",
    video_idc: "Interaction Design and Children (IDC), 2022",
    video_idc_titulo: "Presentation at IDC 2022 (video)",
    video_webmedia: "Final round of the Luiz Fernando Award at WebMedia 2020",
    video_webmedia_titulo: "Final round of the Luiz Fernando Award at WebMedia 2020 (video)",

    midia_titulo: "In the news",
    midia_educamais: "UFG researchers develop technology to help children learn to read and write",
    midia_mundo_fonte: "Mundo UFG · video",
    midia_mundo: "Interview with Professor Fabrizzio Soares and student Jaline Mombach about the CLAT project",
    midia_cancao: "Researchers develop software to help children learn to read and write",
    midia_ufg: "App developed by a UFG Institute of Informatics student wins an award at WebMedia 2020",
    midia_inf_premio: "UFG Institute of Informatics doctoral project wins the Luiz Fernando Award at WebMedia 2020",
    midia_radio_fonte: "Rádio Gov (EBC) · audio · 2020",
    midia_radio: "UFG researcher develops a tool to assess children's early writing",
    midia_inf_prototipo: "UFG Institute of Informatics PhD student builds a prototype to support early literacy",
    midia_jornal: "UFG research leads to technology that supports children's literacy",

    contato_titulo: "Send us a message",
    campo_email: "Your email",
    campo_mensagem: "Message",
    enviar: "Open email app",
    enviar_ajuda:
      "This opens a draft in your email app. You can also write to clat.suporte@gmail.com.",

    rodape_privacidade: "Privacy Policy",
    rodape_exclusao: "Delete your account and data",
  };

  var KEY = "clat-idioma";
  var originals = new Map();
  var selector =
    "[data-i18n],[data-i18n-html],[data-i18n-alt],[data-i18n-src],[data-i18n-aria],[data-i18n-title]";

  function remember() {
    document.querySelectorAll(selector).forEach(function (el) {
      originals.set(el, {
        html: el.innerHTML,
        alt: el.getAttribute("alt"),
        src: el.getAttribute("src"),
        aria: el.getAttribute("aria-label"),
        title: el.getAttribute("title"),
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
      if (el.hasAttribute("data-i18n-title")) {
        var title = en[el.getAttribute("data-i18n-title")];
        el.setAttribute("title", english && title ? title : o.title);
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
