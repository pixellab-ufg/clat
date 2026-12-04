/*
 * Gives every Chart.js canvas a text alternative built from its own data,
 * so screen readers get the numbers the chart shows.
 */
window.addEventListener("load", function () {
  if (!window.Chart || !Chart.instances) return;

  Object.keys(Chart.instances).forEach(function (id) {
    var chart = Chart.instances[id];
    var canvas = chart.canvas;
    var data = chart.data || {};
    var labels = (data.labels || []).map(function (l) {
      return Array.isArray(l) ? l.join(" ") : String(l);
    });
    var datasets = data.datasets || [];

    var prev = canvas.previousElementSibling;
    var title =
      prev && prev.classList.contains("titulo-grafico") ? prev.textContent.trim().toLowerCase() : "";

    var parts = datasets.map(function (ds) {
      var values = labels.map(function (label, i) {
        return label + ": " + ds.data[i];
      });
      var name = datasets.length > 1 && ds.label ? ds.label + " — " : "";
      return name + values.join("; ");
    });

    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Gráfico" + (title ? " " + title : "") + ". " + parts.join(". "));
  });
});
