/* =========================================================
   NEOMIND ESG AI CHAT
   Sistema Profissional de Chat Inteligente
========================================================= */

/* ================= ELEMENTOS ================= */

const chatBody =
document.getElementById("chatBody");

const chatInput =
document.getElementById("chatInput");

const sendBtn =
document.getElementById("sendBtn");

const suggestionBtns =
document.querySelectorAll(".suggestion-btn");

const typingBox =
document.getElementById("typingBox");

/* ================= ESTADO ================= */

let isTyping = false;

const memory = [];

/* ================= RESPOSTAS ESG ================= */

const respostas = {

  esg: `
  <strong>ESG</strong> significa:
  <br><br>

  🌱 <strong>Environmental</strong> → Meio Ambiente
  <br>
  👥 <strong>Social</strong> → Impacto Social
  <br>
  🏛 <strong>Governance</strong> → Governança Corporativa

  <br><br>

  Empresas usam ESG para crescer de forma sustentável,
  inteligente e confiável.
  `,

  ambiental: `
  🌱 <strong>Pilar Ambiental</strong>

  <br><br>

  • Energia limpa
  <br>
  • Redução de poluição
  <br>
  • Reciclagem
  <br>
  • Economia de água
  <br>
  • Sustentabilidade

  <br><br>

  Empresas modernas usam IA para monitorar impacto ambiental em tempo real.
  `,

  social: `
  👥 <strong>Pilar Social</strong>

  <br><br>

  • Bem-estar dos funcionários
  <br>
  • Diversidade
  <br>
  • Inclusão
  <br>
  • Segurança no trabalho
  <br>
  • Apoio à comunidade

  <br><br>

  O social melhora reputação e fortalece a marca.
  `,

  governanca: `
  🏛 <strong>Governança Corporativa</strong>

  <br><br>

  • Transparência
  <br>
  • Segurança de dados
  <br>
  • Ética empresarial
  <br>
  • Controle financeiro
  <br>
  • Compliance

  <br><br>

  Governança reduz riscos e aumenta confiança do mercado.
  `,

  stakeholders: `
  📊 <strong>Mapa de Stakeholders</strong>

  <br><br>

  🔴 Alto Poder + Alto Interesse
  <br>
  → Investidores, CEOs, Diretoria

  <br><br>

  🟡 Alto Poder + Baixo Interesse
  <br>
  → Governo, Reguladores

  <br><br>

  🔵 Baixo Poder + Alto Interesse
  <br>
  → Clientes, Comunidade

  <br><br>

  ⚪ Baixo Poder + Baixo Interesse
  <br>
  → Público geral

  <br><br>

  Esse mapa ajuda empresas a tomar decisões estratégicas.
  `,

  sustentabilidade: `
  ♻️ <strong>Sustentabilidade Empresarial</strong>

  <br><br>

  Empresas sustentáveis:
  <br><br>

  • Gastam menos recursos
  <br>
  • Economizam dinheiro
  <br>
  • Melhoram reputação
  <br>
  • Atraem investidores
  <br>
  • Crescem mais rápido

  <br><br>

  ESG hoje virou diferencial competitivo.
  `,

  ia: `
  🤖 <strong>IA + ESG</strong>

  <br><br>

  A inteligência artificial pode:

  <br><br>

  • Detectar desperdícios
  <br>
  • Automatizar relatórios ESG
  <br>
  • Monitorar emissões
  <br>
  • Prever riscos ambientais
  <br>
  • Melhorar decisões estratégicas

  <br><br>

  IA acelera empresas sustentáveis.
  `

};

/* ================= CRIAR MENSAGEM ================= */

function createMessage(content, type = "bot") {

  const msg =
  document.createElement("div");

  msg.className =
  `message ${type}`;

  msg.innerHTML = `

    <div class="msg-avatar">

      ${
        type === "bot"
        ? `<i class="fa-solid fa-robot"></i>`
        : `<i class="fa-solid fa-user"></i>`
      }

    </div>

    <div class="msg-content">

      ${content}

      <div class="msg-time">
        ${getTime()}
      </div>

    </div>

  `;

  chatBody.appendChild(msg);

  scrollBottom();

}

/* ================= HORA ================= */

function getTime(){

  const now = new Date();

  return now.toLocaleTimeString(
    "pt-BR",
    {
      hour:"2-digit",
      minute:"2-digit"
    }
  );

}

/* ================= ROLAGEM ================= */

function scrollBottom(){

  chatBody.scrollTop =
  chatBody.scrollHeight;

}

/* ================= TYPING ================= */

function showTyping(){

  isTyping = true;

  typingBox.classList.add("active");

  scrollBottom();

}

function hideTyping(){

  isTyping = false;

  typingBox.classList.remove("active");

}

/* ================= IA ================= */

function detectarResposta(texto){

  texto = texto.toLowerCase();

  if(
    texto.includes("esg")
  ){
    return respostas.esg;
  }

  if(
    texto.includes("ambiental") ||
    texto.includes("meio ambiente")
  ){
    return respostas.ambiental;
  }

  if(
    texto.includes("social")
  ){
    return respostas.social;
  }

  if(
    texto.includes("governança") ||
    texto.includes("governanca")
  ){
    return respostas.governanca;
  }

  if(
    texto.includes("stakeholder") ||
    texto.includes("poder")
  ){
    return respostas.stakeholders;
  }

  if(
    texto.includes("sustentabilidade")
  ){
    return respostas.sustentabilidade;
  }

  if(
    texto.includes("ia") ||
    texto.includes("inteligencia")
  ){
    return respostas.ia;
  }

  return `
  🤖 Não encontrei exatamente isso,
  mas posso ajudar em:

  <br><br>

  • ESG
  <br>
  • Ambiental
  <br>
  • Social
  <br>
  • Governança
  <br>
  • Stakeholders
  <br>
  • Sustentabilidade
  <br>
  • IA Empresarial
  `;
}

/* ================= ENVIAR ================= */

function sendMessage(){

  const text =
  chatInput.value.trim();

  if(!text || isTyping) return;

  createMessage(text, "user");

  memory.push({
    role:"user",
    content:text
  });

  chatInput.value = "";

  showTyping();

  setTimeout(() => {

    hideTyping();

    const resposta =
    detectarResposta(text);

    createMessage(resposta, "bot");

    memory.push({
      role:"bot",
      content:resposta
    });

  }, 1400);

}

/* ================= ENTER ================= */

chatInput.addEventListener(
  "keydown",
  e => {

    if(e.key === "Enter"){

      sendMessage();

    }

  }
);

/* ================= BOTÃO ================= */

sendBtn.addEventListener(
  "click",
  sendMessage
);

/* ================= SUGESTÕES ================= */

suggestionBtns.forEach(btn => {

  btn.addEventListener(
    "click",
    () => {

      chatInput.value =
      btn.dataset.text;

      sendMessage();

    }
  );

});

/* ================= BOAS VINDAS ================= */

setTimeout(() => {

  createMessage(`

    👋 <strong>Olá!</strong>

    <br><br>

    Sou a IA ESG da NeoMind.

    <br><br>

    Posso explicar:

    <br><br>

    🌱 ESG
    <br>
    📊 Stakeholders
    <br>
    🏛 Governança
    <br>
    ♻️ Sustentabilidade
    <br>
    🤖 IA Empresarial

  `);

}, 500);

/* ================= ANIMAÇÃO INPUT ================= */

chatInput.addEventListener(
  "focus",
  () => {

    document
    .querySelector(".chat-input-area")
    .classList.add("focus");

  }
);

chatInput.addEventListener(
  "blur",
  () => {

    document
    .querySelector(".chat-input-area")
    .classList.remove("focus");

  }
);

/* ================= EFEITO SOM ================= */

function playPop(){

  const audio =
  new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"
  );

  audio.volume = 0.15;

  audio.play();

}

/* ================= AUTO SOM ================= */

const observer =
new MutationObserver(() => {

  playPop();

});

observer.observe(chatBody, {
  childList:true
});

const chatToggle = document.getElementById("chatToggle");
const chatContainer = document.getElementById("chatContainer");
const closeChat = document.getElementById("closeChat");

chatToggle.addEventListener("click", () => {

  chatContainer.classList.toggle("active");

});

closeChat.addEventListener("click", () => {

  chatContainer.classList.remove("active");

});