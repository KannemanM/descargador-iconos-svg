const svgInput = document.getElementById("svgInput");
const preview = document.getElementById("preview");
const downloadBtn = document.getElementById("downloadBtn");
const fileNameInput = document.getElementById("fileName");

// Actualiza la vista previa en tiempo real
svgInput.addEventListener("input", () => {
  preview.innerHTML = svgInput.value || "Vista previa";
});

// Función para descargar el SVG
function descargar() {
  const svg = svgInput.value.trim();
  let fileName = fileNameInput.value.trim();

  if (!svg) {
    alert("Por favor, ingresa el código SVG.");
    return;
  }
  if (!svg.startsWith("<svg")) {
    alert("El código ingresado no es un SVG válido.");
    return;
  }
  if (!fileName) {
    fileName = "icono";
  }

  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName + ".svg";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

downloadBtn.addEventListener("click", descargar);

// Inicializa la vista previa vacía al cargar
preview.textContent = "Vista previa";
