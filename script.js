function addCopyButtons() {
  document.querySelectorAll("pre").forEach((block) => {
    if (block.querySelector(".copy-btn")) return;

    const btn = document.createElement("button");
    btn.innerText = "Copiar";
    btn.className = "copy-btn";

    btn.onclick = () => {
      const code = block.innerText;
      navigator.clipboard.writeText(code);

      btn.innerText = "Copiado!";
      setTimeout(() => btn.innerText = "Copiar", 2000);
    };

    block.appendChild(btn);
  });
}