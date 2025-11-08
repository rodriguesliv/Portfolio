// modo claro e escuro
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const lamp = document.getElementById("lampada");
  const storageKey = "site-theme";

  
  const saved = localStorage.getItem(storageKey);

  if (saved) {
    root.setAttribute("data-theme", saved);
    atualizarLampada(saved);
  } else {
  
    root.setAttribute("data-theme", "light");
    atualizarLampada("light");
  }

  lamp.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(storageKey, next);
    atualizarLampada(next);
  });

  function atualizarLampada(theme) {
    if (theme === "light") {
      lamp.style.filter = "brightness(1.4) saturate(1.2)";
    } else {
      lamp.style.filter = "brightness(0.8)";
    }
  }
});

// modal
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal");
  const titulo = document.getElementById("modal-titulo");
  const texto = document.getElementById("modal-texto");
  const fechar = document.getElementById("fechar-modal");

  const conteudosHabilidades = {
    "HTML": "Experiência em HTML para estruturar páginas web de forma semântica.",
    "Rede": "Conhecimento em redes e protocolos básicos de comunicação.",
    "JavaScript": "Criação de interatividade em sites usando JavaScript.",
    "office": "Habilidade em ferramentas do pacote Office.",
    "C#": "Programação orientada a objetos em C#.",
    "figma": "Design de interfaces e protótipos no Figma."
  };

  // Conteúdos dos projetos
  const conteudosProjetos = {
    "quadro1": "Calculadora",
    "quadro2": "DarkMode",
    "quadro3": "Máscara",
    "quadro4": "Tabela Periodica"
  };

  
  document.querySelectorAll('.caixa').forEach(caixa => {
    caixa.addEventListener('click', () => {
      const habilidade = caixa.querySelector('img').alt;
      titulo.innerText = habilidade;
      texto.innerText = conteudosHabilidades[habilidade] || "Descrição não disponível";
      modal.style.display = "block";
    });
  });

 
  document.querySelectorAll('#quadro1, #quadro2, #quadro3, #quadro4').forEach(quadro => {
    quadro.addEventListener('click', () => {
      const id = quadro.id;
      titulo.innerText = "Projeto";
      texto.innerText = conteudosProjetos[id] || "Descrição não disponível";
      modal.style.display = "block";
    });
  });

  
  fechar.addEventListener('click', () => modal.style.display = "none");

 
  window.addEventListener('click', e => {
    if (e.target === modal) modal.style.display = "none";
  });
});
