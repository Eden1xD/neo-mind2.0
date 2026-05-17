/* =========================================================
   NEOMIND LOJA.JS
========================================================= */

/* ================= MENU ACTIVE ================= */

const menuLinks =
document.querySelectorAll(".menu a");

menuLinks.forEach(link => {

  link.addEventListener("mouseenter", () => {

    link.style.transform = "translateY(-2px)";

  });

  link.addEventListener("mouseleave", () => {

    link.style.transform = "translateY(0px)";

  });

});

/* ================= SCROLL HEADER ================= */

const header =
document.querySelector(".header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    header.style.background =
    "rgba(5,8,20,.95)";

    header.style.borderBottom =
    "1px solid rgba(0,195,255,.2)";

  }

  else{

    header.style.background =
    "rgba(8,10,20,.75)";

    header.style.borderBottom =
    "1px solid rgba(255,255,255,.08)";

  }

});

/* ================= LOADING SCREEN ================= */

window.addEventListener("load", () => {

  const loader =
  document.querySelector(".loader-screen");

  if(loader){

    loader.style.opacity = "0";

    setTimeout(() => {

      loader.remove();

    },500);

  }

});

/* ================= TYPING EFFECT ================= */

const heroTitle =
document.querySelector(".hero-content h1");

if(heroTitle){

  heroTitle.style.opacity = "0";

  setTimeout(() => {

    heroTitle.style.transition =
    "1s";

    heroTitle.style.opacity = "1";

    heroTitle.style.transform =
    "translateY(0px)";

  },300);

}

/* ================= CARD EFFECT ================= */

const cards =
document.querySelectorAll(".produto-card");

cards.forEach(card => {

  card.addEventListener("mousemove", e => {

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    card.style.background =
    `
    radial-gradient(
      circle at ${x}px ${y}px,
      rgba(0,195,255,.18),
      #0d1324 45%
    )
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.background =
    "#0d1324";

  });

});

/* =========================================================
   NOTIFICAÇÕES
========================================================= */

function showNotification(text,type="success"){

  const notification =
  document.createElement("div");

  notification.className =
  `neo-notification ${type}`;

  notification.innerHTML = `

    <div class="neo-notify-icon">

      ${
        type === "success"
        ?
        `<i class="fa-solid fa-circle-check"></i>`
        :
        `<i class="fa-solid fa-circle-xmark"></i>`
      }

    </div>

    <div class="neo-notify-text">

      <h4>
        ${
          type === "success"
          ? "Sucesso"
          : "Erro"
        }
      </h4>

      <p>${text}</p>

    </div>

  `;

  document.body.appendChild(notification);

  setTimeout(() => {

    notification.classList.add("show");

  },100);

  setTimeout(() => {

    notification.classList.remove("show");

    setTimeout(() => {

      notification.remove();

    },400);

  },3500);

}

/* =========================================================
   CHAT IA
========================================================= */

const body =
document.querySelector(".chat-body");

const optionsContainer =
document.querySelector(".chat-options");

function simulateBotMessage(botResponse){

  if(!body) return;

  const typing =
  document.createElement("div");

  typing.className =
  "msg bot";

  typing.innerHTML =
  `
  <i class="fa-solid fa-ellipsis fa-fade"></i>
  `;

  body.insertBefore(
    typing,
    optionsContainer
  );

  body.scrollTop =
  body.scrollHeight;

  setTimeout(() => {

    typing.remove();

    addMessage(
      botResponse,
      "bot"
    );

  },800);

}

function addMessage(html,sender){

  if(!body) return;

  const div =
  document.createElement("div");

  div.className =
  `msg ${sender}`;

  div.innerHTML = html;

  body.insertBefore(
    div,
    optionsContainer
  );

  body.scrollTop =
  body.scrollHeight;

}

/* =========================================================
   PAYMENT SYSTEM
========================================================= */

const PUSHIN_PAY_TOKEN =
"54542|bhvOG7jMs19LKRi1qR7BEhfSF5e06f8tvQcgbDkp76ac3bc2";

let paymentCheckInterval = null;

/* =========================================================
   ABRIR PAGAMENTO
========================================================= */

async function initiatePurchase(
  productName,
  priceCents
){

  const modal =
  document.getElementById(
    "payment-modal"
  );

  if(!modal) return;

  modal.style.display = "flex";

  document.body.style.overflow =
  "hidden";

  document.getElementById(
    "pix-qr-code"
  ).style.display = "none";

  document.getElementById(
    "qr-loading"
  ).style.display = "flex";

  document.getElementById(
    "pix-copypaste"
  ).value = "";

  const paymentStatus =
  document.getElementById(
    "payment-status"
  );

  if(paymentStatus){

    paymentStatus.innerHTML =
    `
    <span class="pending">
      Aguardando pagamento...
    </span>
    `;

  }

  if(paymentCheckInterval){

    clearInterval(
      paymentCheckInterval
    );

  }

  try{

    const paymentData =
    await createPushinPayPix(
      productName,
      priceCents
    );

    if(paymentData){

      document.getElementById(
        "qr-loading"
      ).style.display = "none";

      const qrImg =
      document.getElementById(
        "pix-qr-code"
      );

      if(paymentData.qr_code_base64){

        qrImg.src =
        `data:image/png;base64,${paymentData.qr_code_base64}`;

      }

      else if(paymentData.qr_code){

        qrImg.src =
        `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(paymentData.qr_code)}`;

      }

      qrImg.style.display =
      "block";

      document.getElementById(
        "pix-copypaste"
      ).value =
      paymentData.qr_code;

      showNotification(
        "PIX gerado com sucesso!"
      );

      startPaymentCheck(
        paymentData.id
      );

    }

    else{

      showNotification(
        "Erro ao gerar PIX",
        "error"
      );

      closePaymentModal();

    }

  }

  catch(error){

    console.error(error);

    showNotification(
      "Falha no gateway de pagamento",
      "error"
    );

    closePaymentModal();

  }

}

/* =========================================================
   CRIAR PIX
========================================================= */

async function createPushinPayPix(
  productName,
  priceCents
){

  const url =
  "https://api.pushinpay.com.br/api/pix/cashIn";

  const body = {

    value:priceCents,

    webhook_url:
    "https://seudominio.com/webhook",

    external_reference:
    `NEOMIND_${Date.now()}`,

    description:
    `Compra ${productName}`

  };

  try{

    const response =
    await fetch(url,{

      method:"POST",

      headers:{

        "Content-Type":
        "application/json",

        "Authorization":
        `Bearer ${PUSHIN_PAY_TOKEN}`,

        "Accept":
        "application/json"

      },

      body:JSON.stringify(body)

    });

    const data =
    await response.json();

    if(response.ok){

      return data;

    }

    console.error(data);

    return null;

  }

  catch(err){

    console.error(err);

    return null;

  }

}

/* =========================================================
   VERIFICAR PAGAMENTO
========================================================= */

function startPaymentCheck(
  transactionId
){

  let checks = 0;

  const maxChecks = 60;

  paymentCheckInterval =
  setInterval(async () => {

    checks++;

    if(checks > maxChecks){

      clearInterval(
        paymentCheckInterval
      );

      return;

    }

    const status =
    await checkPaymentStatus(
      transactionId
    );

    if(
      status === "paid"
      ||
      status === "approved"
      ||
      status === "completed"
      ||
      status === "concluded"
    ){

      clearInterval(
        paymentCheckInterval
      );

      paymentApproved();

    }

  },5000);

}

/* =========================================================
   CONSULTAR STATUS
========================================================= */

async function checkPaymentStatus(
  transactionId
){

  const url =
  `https://api.pushinpay.com.br/api/pix/cashIn/${transactionId}`;

  try{

    const response =
    await fetch(url,{

      method:"GET",

      headers:{

        "Authorization":
        `Bearer ${PUSHIN_PAY_TOKEN}`,

        "Accept":
        "application/json"

      }

    });

    const data =
    await response.json();

    if(response.ok){

      return data.status;

    }

  }

  catch(err){

    console.error(err);

  }

  return "pending";

}

/* =========================================================
   PAGAMENTO APROVADO
========================================================= */

function paymentApproved(){

  const paymentStatus =
  document.getElementById(
    "payment-status"
  );

  if(paymentStatus){

    paymentStatus.innerHTML =
    `
    <span class="approved">
      <i class="fa-solid fa-circle-check"></i>
      Pagamento aprovado!
    </span>
    `;

  }

  showNotification(
    "Pagamento aprovado com sucesso!"
  );

  setTimeout(() => {

    closePaymentModal();

  },2500);

}

/* =========================================================
   FECHAR MODAL
========================================================= */

function closePaymentModal(){

  const modal =
  document.getElementById(
    "payment-modal"
  );

  if(modal){

    modal.style.display = "none";

  }

  document.body.style.overflow =
  "auto";

  if(paymentCheckInterval){

    clearInterval(
      paymentCheckInterval
    );

  }

}

/* =========================================================
   COPIAR PIX
========================================================= */

function copyPixCode(){

  const input =
  document.getElementById(
    "pix-copypaste"
  );

  navigator.clipboard
  .writeText(input.value)

  .then(() => {

    const btn =
    document.querySelector(
      ".btn-copy"
    );

    if(btn){

      const original =
      btn.innerHTML;

      btn.innerHTML =
      `
      <i class="fa-solid fa-check"></i>
      Copiado
      `;

      btn.style.background =
      "#00ff95";

      btn.style.color =
      "#000";

      setTimeout(() => {

        btn.innerHTML =
        original;

        btn.style.background =
        "";

        btn.style.color =
        "";

      },2000);

    }

    showNotification(
      "Código PIX copiado!"
    );

  });

}

/* =========================================================
   FECHAR MODAL CLICANDO FORA
========================================================= */

window.addEventListener("click",e => {

  const modal =
  document.getElementById(
    "payment-modal"
  );

  if(e.target === modal){

    closePaymentModal();

  }

});

/* =========================================================
   ESC FECHA MODAL
========================================================= */

document.addEventListener(
  "keydown",
  e => {

    if(e.key === "Escape"){

      closePaymentModal();

    }

});

/* =========================================================
   BOTÕES DE COMPRA
========================================================= */

document
.querySelectorAll(".produto-card button")

.forEach((btn,index) => {

  btn.addEventListener("click",() => {

    const card =
    btn.closest(".produto-card");

    const productName =
    card.querySelector("h3")
    .innerText;

    const prices = [
      4990,
      2990,
      8990,
      3990,
      1990,
      19990
    ];

    initiatePurchase(
      productName,
      prices[index]
    );

  });

});

/* =========================================================
   ANIMAÇÃO SCROLL
========================================================= */

const observer =
new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add(
        "show-card"
      );

    }

  });

},{threshold:.2});

cards.forEach(card => {

  observer.observe(card);

});