function showEmotionalSupportCard(result) {
  if (document.querySelector(".emotional-support-card")) {
    return;
  }

  const cardConfigs = {
    Accepted: {
      color: "#4CAF50",
      texts: [
        "Galti se ho gya!!",
        "Ho gaya 😎 Confidence +10",
        "Level bdao ye easy thaa",
        "Ye aagya range me!!",
      ],
      confetti: true,
    },

    "Time Limit Exceeded": {
      color: "#FF9800",
      texts: [
        "Hugg diya! 😭",
        "Bunty!! Tera code slow h kya?",
        "Ghee Khatam!",
        "Ohh NO!!!",
      ],
      confetti: false,
    },

    "Wrong Answer": {
      color: "#F44336",
      texts: [
        "Nhi ho rha kyaaa!! 😭",
        "Noob!! :)",
        "Dhoka dediya isne bhi!",
        "Waah 💀 Testcase ne dhokha de diya",
      ],
      confetti: false,
    },

    "Runtime Error": {
      color: "#9C27B0",
      texts: [
        "Runtime Error 💥 Code bhi shock me hai",
        "Segmentation fault? Bhai control kar",
        "Khada hu aaj bhi wahi!",
        "Rehne do!😭",
      ],
      confetti: false,
    },
  };

  const config = cardConfigs[result];
  if (!config) return;

  const card = document.createElement("div");
  card.className = "emotional-support-card";
  card.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: ${config.color};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    z-index: 10000;
    font-family: Arial, sans-serif;
    font-size: 16px;
    max-width: 300px;
    opacity: 0;
    transform: scale(0.8);
    transition: opacity 0.3s ease, transform 0.3s ease;
  `;
  const randomText =
    config.texts[Math.floor(Math.random() * config.texts.length)];

  card.textContent = randomText;

  if (config.confetti) {
    addConfetti(card);
  }

  document.body.appendChild(card);

  setTimeout(() => {
    card.style.opacity = "1";
    card.style.transform = "scale(1)";
  }, 10);

  setTimeout(() => {
    card.style.opacity = "0";
    card.style.transform = "scale(0.8)";
    setTimeout(() => {
      if (card.parentNode) {
        card.parentNode.removeChild(card);
      }
    }, 300);
  }, 4500);
}

function addConfetti(card) {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.cssText = `
      position: absolute;
      width: 8px;
      height: 8px;
      background-color: ${
        ["#FFD700", "#FF69B4", "#00FF00", "#FF4500", "#1E90FF"][
          Math.floor(Math.random() * 5)
        ]
      };
      left: ${Math.random() * 100}%;
      top: -10px;
      animation: fall ${Math.random() * 3 + 2}s linear infinite;
      opacity: ${Math.random()};
    `;
    card.appendChild(confetti);
  }
}

const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.type === "childList") {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent.trim();
          if (
            [
              "Accepted",
              "Time Limit Exceeded",
              "Wrong Answer",
              "Runtime Error",
            ].includes(text)
          ) {
            showEmotionalSupportCard(text);
          }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const elements = node.querySelectorAll
            ? [node, ...node.querySelectorAll("*")]
            : [node];
          elements.forEach((el) => {
            if (
              el.textContent &&
              [
                "Accepted",
                "Time Limit Exceeded",
                "Wrong Answer",
                "Runtime Error",
              ].includes(el.textContent.trim())
            ) {
              showEmotionalSupportCard(el.textContent.trim());
            }
          });
        }
      });
    }
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
