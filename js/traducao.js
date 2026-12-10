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
    pagina_titulo: "CLAT",
    pular: "Skip to content",
    nav_principal: "Main navigation",
    abrir_menu: "Open menu",
    logo_inicio: "CLAT home",
    nav_equipe: "Team",
    nav_pesquisa: "Research",
    nav_publicacoes: "Publications",
    nav_contato: "Contact",

    nav_para_quem: "Who it's for",
    nav_como: "How it works",
    inicio_responsavel: 'Parent or guardian? Your child uses <a href="#responsavel">CLAT</a>, with you.',
    inicio_publica: "A free solution, the result of research at a public university.",
    inicio_ufg: "The apps are free for Android phones and tablets.",

    paraquem_titulo: "Who it's for",
    paraquem_intro: "Two apps that work together: the teacher creates the activity in CLAT Pro, and the child does it in CLAT, with a parent or guardian.",
    prof_titulo: "For teachers",
    prof_1: "Sign in with your Google account and add each child with a parent's or guardian's email.",
    prof_2: "Create the activity: a dictation with your own voice and pictures, or a themed writing task. Choose the children and the date.",
    prof_3: "See the results: the handwriting strokes, the reading audio and a PDF report.",
    resp_titulo: "For parents and guardians",
    resp_1: "Sign in with the Google account for the email the teacher registered, and give your consent.",
    resp_2: "Your child hears the teacher's voice and writes with a finger or a stylus.",
    resp_3: "Your child reads aloud while touching the writing. The result goes to the teacher.",

    como_titulo: "From paper to screen",
    como_intro: "This is how teachers assess writing on paper. CLAT does the same on tablets and phones, and keeps every part.",
    fala_1: "— How do you think we spell PATO (duck)?",
    fala_2: "— Now read it, touching the paper with your finger.",
    fala_3: "— Great! I drew little waves to show how you read it.",
    alt_cena_1: "The teacher talks to the boy, who is writing on paper.",
    alt_cena_2: "The child's hand points to the word PATO on the sheet while reading it: pa, tu.",
    alt_cena_3: "The teacher draws little waves under PA and TO.",
    registro_1: "CLAT keeps the strokes",
    registro_2: "and the reading, with voice and touch",
    registro_3: "The teacher reviews it in CLAT Pro",

    ler_mais: "Read more",
    percurso_resumo_1: "The research started from paper-based assessment and, in 2020, surveyed 104 literacy professionals and 119 parents and guardians.",
    percurso_resumo_2: "From a first prototype with a synthetic voice to two apps: CLAT Pro, with the teacher's own voice and pictures, and CLAT, for the child.",
    percurso_resumo_3: "92 children and six teachers, in seven classes at three schools, used the apps. All six teachers were able to assess early writing.",
    percurso_resumo_4: "The dissertation was defended at UFG in December 2022.",

    alt_abertura: "A smiling teacher talks to a boy who is writing on a sheet of paper.",
    titulo: "Assessing children's early writing",
    intro: "The child writes and reads aloud. <br class='d-none d-lg-inline'>The teacher observes signs beyond the stroke.",
    publico_pro: "For teachers and literacy professionals",
    badge_disponivel: "Get it on",
    badge_pro: "Get CLAT Pro on Google Play",
    badge_clat: "Get CLAT on Google Play",

    inicio_comece: "Start with CLAT Pro",
    apps_video_legenda: "Introduction to CLAT Pro",
    selo_anuncios: "No ads",
    selo_lucro: "Nonprofit",
    selo_etica: "Research approved by the UFG Ethics Committee",
    selo_privacidade: "Privacy Policy (in Portuguese)",
    apps_video_titulo: "Introduction to CLAT Pro (video)",

    sobre_titulo: "About the project",
    sobre_1:
      "The Children Literacy Aid Tools (CLAT) project uses technology to support early literacy, especially the assessment of children's writing.",
    proposta_video_titulo: "Introduction to the CLAT project (video)",
    proposta_video_legenda: "Introduction to the CLAT project",
    tese_link: "Read the dissertation in the UFG repository (in Portuguese)",

    percurso_titulo: "How the research unfolded",
    percurso_intro:
      "How can teachers assess early writing remotely and still observe children's handwriting and how they read back what they wrote? This question guided Jaline Mombach's doctoral research at the Institute of Informatics of the Federal University of Goiás (UFG), under the supervision of Fabrizzio Soares.",
    percurso_etica_titulo: "Research ethics approval",
    percurso_etica:
      "The UFG Research Ethics Committee (CEP/UFG) approved the study under decision No. 3.914.923. The study is registered in Plataforma Brasil under CAAE 27555419.2.0000.5083. Participating teachers and the children's legal guardians signed the relevant consent forms.",
    percurso_investigacao_titulo: "What pencil-and-paper assessments reveal",
    percurso_investigacao:
      "When children point to what they wrote as they read it aloud, teachers can see how they connect spoken sounds to their writing. The research began by examining this practice and mapping existing digital tools. After schools closed in 2020, two online surveys gathered responses from 104 literacy professionals and 119 parents and guardians of children ages 4 to 7.",
    sobre_contexto: "The idea came from the classroom. Under PNAIC, a Brazilian federal literacy program created in 2012, some municipal school systems assessed children's writing every two months. Teachers assessed one child at a time and kept every record by hand.",
    etica_conferir:
      'To verify, look up the CAAE on <a href="https://plataformabrasil.saude.gov.br/" target="_blank" rel="noopener" hreflang="pt-BR">Plataforma Brasil</a> (in Portuguese) or see section 4.2 of the dissertation. Data from people who use the apps today is handled under the <a href="privacidade.html" hreflang="pt-BR">Privacy Policy</a> (in Portuguese).',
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

    equipe_titulo: "Team",
    papel_orientador: "Advisor",
    papel_discente: "Student",
    papel_colaboradora: "Faculty collaborator",
    papel_egressa: "PhD alumna",
    apoio_titulo: "Project supporters",

    confira: "Survey summaries (in Portuguese)",
    pesquisa_link_prof: "Survey of literacy professionals",
    pesquisa_link_pais: "Survey of parents and guardians",

    publicacoes_titulo: "Publications",
    publicacoes_mais: "Show the other 5 publications",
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

    contato_titulo: "Contact the team",
    contato_suporte: "Support",
    contato_orientador: "Prof. Fabrizzio Soares, advisor",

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
