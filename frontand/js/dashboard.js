

document.addEventListener("DOMContentLoaded", () => {

  // MENSAGENS MOTIVACIONAIS
  const frases = [
    "Você é importante, e seus sentimentos também.",
    "Um dia difícil não significa uma vida difícil.",
    "Respeite seu tempo. Cada pessoa tem seu próprio ritmo.",
    "Você não precisa ser perfeito para ser incrível.",
    "Pequenos passos também são progresso.",
    "Está tudo bem pedir ajuda.",
    "Você merece carinho, respeito e acolhimento."
  ];

  const frase = document.getElementById("frase");
  const novaFrase = document.getElementById("novaFrase");

  novaFrase.addEventListener("click", () => {
    const atual = frase.textContent;
    let proxima;

    do {
      proxima = frases[Math.floor(Math.random() * frases.length)];
    } while (proxima === atual);

    frase.textContent = proxima;
  });

  // FOTO REAL DA GALERIA
  const fotoInput = document.getElementById("fotoInput");
  const fotoPreview = document.getElementById("fotoPreview");
  const fotoVazia = document.getElementById("fotoVazia");
  const escolherFoto = document.getElementById("escolherFoto");
  const removerFoto = document.getElementById("removerFoto");
  const avisoFoto = document.getElementById("avisoFoto");

  let fotoAtual = null;

  escolherFoto.addEventListener("click", () => {
    fotoInput.click();
  });

  fotoInput.addEventListener("change", () => {
    const arquivo = fotoInput.files[0];

    if (!arquivo) return;

    if (!arquivo.type.startsWith("image/")) {
      avisoFoto.textContent = "Escolha um arquivo de imagem.";
      fotoInput.value = "";
      return;
    }

    if (arquivo.size > 5 * 1024 * 1024) {
      avisoFoto.textContent = "A imagem deve ter no máximo 5 MB.";
      fotoInput.value = "";
      return;
    }

    if (fotoAtual) {
      URL.revokeObjectURL(fotoAtual);
    }

    fotoAtual = URL.createObjectURL(arquivo);

    fotoPreview.src = fotoAtual;
    fotoPreview.classList.remove("imagem-escondida");
    fotoVazia.classList.add("imagem-escondida");
    removerFoto.classList.remove("imagem-escondida");

    avisoFoto.textContent = "Sua foto foi carregada! 💜";
  });

  removerFoto.addEventListener("click", () => {
    if (fotoAtual) {
      URL.revokeObjectURL(fotoAtual);
      fotoAtual = null;
    }

    fotoPreview.removeAttribute("src");
    fotoPreview.classList.add("imagem-escondida");
    fotoVazia.classList.remove("imagem-escondida");
    removerFoto.classList.add("imagem-escondida");

    fotoInput.value = "";
    avisoFoto.textContent = "Foto removida.";
  });

  // MÚSICA DO DISPOSITIVO
  const musicaInput = document.getElementById("musicaInput");
  const playerMusica = document.getElementById("playerMusica");

  let musicaAtual = null;

  musicaInput.addEventListener("change", () => {
    const arquivo = musicaInput.files[0];

    if (!arquivo) return;

    if (!arquivo.type.startsWith("audio/")) {
      alert("Escolha um arquivo de áudio.");
      musicaInput.value = "";
      return;
    }

    if (musicaAtual) {
      URL.revokeObjectURL(musicaAtual);
    }

    musicaAtual = URL.createObjectURL(arquivo);
    playerMusica.src = musicaAtual;
    playerMusica.load();
  });

  // RESPIRAÇÃO GUIADA
  const iniciarRespiracao =
    document.getElementById("iniciarRespiracao");

  const instrucao =
    document.getElementById("instrucaoRespiracao");

  const circulo =
    document.getElementById("circuloRespiracao");

  let respiracaoAtiva = false;
  let temporizador = null;

  const etapas = [
    {
      texto: "Inspire lentamente...",
      classe: "inspirar",
      duracao: 4000
    },
    {
      texto: "Segure o ar suavemente...",
      classe: "",
      duracao: 2000
    },
    {
      texto: "Expire devagar...",
      classe: "expirar",
      duracao: 4000
    }
  ];

  let etapaAtual = 0;

  function executarRespiracao() {
    if (!respiracaoAtiva) return;

    const etapa = etapas[etapaAtual];

    instrucao.textContent = etapa.texto;
    circulo.className = "circulo-respiracao " + etapa.classe;

    temporizador = setTimeout(() => {
      etapaAtual = (etapaAtual + 1) % etapas.length;
      executarRespiracao();
    }, etapa.duracao);
  }

  iniciarRespiracao.addEventListener("click", () => {
    if (!respiracaoAtiva) {
      respiracaoAtiva = true;
      etapaAtual = 0;
      iniciarRespiracao.textContent = "Parar";
      executarRespiracao();
    } else {
      respiracaoAtiva = false;
      clearTimeout(temporizador);
      circulo.className = "circulo-respiracao";
      instrucao.textContent = "Respiração finalizada. Muito bem! 💜";
      iniciarRespiracao.textContent = "Começar";
    }
  });

  // DIÁRIO EMOCIONAL - SALVO NO PRÓPRIO NAVEGADOR
  const textoDiario = document.getElementById("textoDiario");
  const salvarDiario = document.getElementById("salvarDiario");
  const avisoDiario = document.getElementById("avisoDiario");

  try {
    textoDiario.value = localStorage.getItem("diarioLevemente") || "";
  } catch (erro) {
    avisoDiario.textContent =
      "Não foi possível acessar o armazenamento deste navegador.";
  }

  salvarDiario.addEventListener("click", () => {
    try {
      localStorage.setItem("diarioLevemente", textoDiario.value);
      avisoDiario.textContent = "Seu texto foi guardado neste dispositivo. 💜";
    } catch (erro) {
      avisoDiario.textContent =
        "Não foi possível guardar seu texto neste navegador.";
    }
  });

});
