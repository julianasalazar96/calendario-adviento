
(() => {
  const config = CALENDAR_CONFIG;
  const calendar = document.getElementById("calendar");
  const modal = document.getElementById("modal");
  const giftContent = document.getElementById("gift-content");

  function getBogotaNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: config.timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());

    const p = Object.fromEntries(parts.map(x => [x.type, x.value]));

    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
  }

  function getUnlockKey(gift) {
    return `${config.year}-12-${String(gift.day).padStart(2, "0")}T${gift.time || "00:00"}`;
  }

  function isUnlocked(gift) {
    return getBogotaNow() >= getUnlockKey(gift);
  }

  function formatTime(time) {
    const [hour, minute] = time.split(":").map(Number);
    const suffix = hour < 12 ? "a. m." : "p. m.";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${String(minute).padStart(2, "0")} ${suffix}`;
  }

  function renderCalendar() {
    calendar.replaceChildren();

    config.gifts.forEach(gift => {
      const unlocked = isUnlocked(gift);
      const button = document.createElement("button");

      button.className = `door ${unlocked ? "opened" : "locked"}`;
      button.disabled = !unlocked;
      button.type = "button";

      button.setAttribute(
        "aria-label",
        unlocked
          ? `Abrir día ${gift.day}`
          : `Día ${gift.day}, disponible a las ${formatTime(gift.time || "00:00")}`
      );

      button.innerHTML = `
        <span class="door-icon">${unlocked ? "🎁" : "🔒"}</span>
        <span class="day-number">${gift.day}</span>
        <span class="door-label">
          ${unlocked ? "Abrir sorpresa" : `A las ${formatTime(gift.time || "00:00")}`}
        </span>
      `;

      if (unlocked) {
        button.addEventListener("click", () => openGift(gift));
      }

      calendar.appendChild(button);
    });

    const available = config.gifts.filter(isUnlocked).length;
    const nextGift = config.gifts.find(gift => !isUnlocked(gift));

    const title = document.getElementById("status-title");
    const copy = document.getElementById("status-copy");

    if (available === 0) {
      title.textContent = "La magia está por comenzar";
      copy.textContent = `La primera sorpresa llega el 10 de diciembre a las ${formatTime(config.gifts[0].time)}.`;
    } else if (available === config.gifts.length) {
      title.textContent = "¡Todas tus sorpresas están disponibles! 🎄";
      copy.textContent = "Ya puedes disfrutar de los 15 regalos.";
    } else {
      title.textContent = `¡Ya tienes ${available} sorpresas disponibles!`;
      copy.textContent = `La próxima sorpresa llega el día ${nextGift.day} a las ${formatTime(nextGift.time)}.`;
    }
  }

function renderQuiz(questions) {
  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function showQuestion() {
    giftContent.replaceChildren();

    const question = questions[currentQuestion];

    const progress = document.createElement("p");
    progress.textContent =
      `Pregunta ${currentQuestion + 1} de ${questions.length}`;
    progress.className = "quiz-progress";
    giftContent.appendChild(progress);

    const heading = document.createElement("h3");
    heading.textContent = question.question;
    heading.className = "quiz-question";
    giftContent.appendChild(heading);

    const optionsContainer = document.createElement("div");
    optionsContainer.className = "quiz-options";

    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";

    const nextButton = document.createElement("button");
    nextButton.textContent =
      currentQuestion === questions.length - 1
        ? "Ver mi resultado ❤️"
        : "Siguiente pregunta →";
    nextButton.className = "quiz-next";
    nextButton.hidden = true;

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option;
      button.className = "quiz-option";

      button.addEventListener("click", () => {
        if (answered) return;
        answered = true;

        const correct = index === question.answer;

        if (correct) {
          score++;
          feedback.textContent = "¡Muy bien! ❤️ Esa era la respuesta.";
          button.classList.add("correct");
        } else {
          feedback.textContent =
            `¡Casi! La respuesta correcta era: ${question.options[question.answer]}.`;
          button.classList.add("incorrect");

          optionsContainer.children[question.answer]
            .classList.add("correct");
        }

        Array.from(optionsContainer.children).forEach(optionButton => {
          optionButton.disabled = true;
        });

        nextButton.hidden = false;
      });

      optionsContainer.appendChild(button);
    });

    giftContent.appendChild(optionsContainer);
    giftContent.appendChild(feedback);
    giftContent.appendChild(nextButton);

    nextButton.addEventListener("click", () => {
      currentQuestion++;

      if (currentQuestion < questions.length) {
        answered = false;
        showQuestion();
      } else {
        showResult();
      }
    });
  }

  function showResult() {
    giftContent.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "¡Terminaste el quiz! ❤️";
    heading.className = "quiz-question";

    const result = document.createElement("p");
    result.className = "quiz-result";
    result.textContent =
      `Tu puntuación: ${score} de ${questions.length}`;

    const message = document.createElement("p");

    if (score === questions.length) {
      message.textContent =
        "¡Increíble! Te sabes nuestra historia de memoria. Eres mi persona favorita. ❤️";
    } else if (score >= questions.length / 2) {
      message.textContent =
        "¡Muy bien! Tenemos muchos recuerdos que nunca voy a olvidar. Te amo. 🥰";
    } else {
      message.textContent =
        "Parece que tenemos que crear muchos más recuerdos juntos. ¡Y eso me encanta! ❤️";
    }

    giftContent.append(heading, result, message);
  }

  showQuestion();
}

  function openGift(gift) {
    document.getElementById("modal-day").textContent =
      `Día ${gift.day} · ${gift.title}`;

    giftContent.replaceChildren();

    const message = document.createElement("p");
    message.textContent = gift.message || "Tengo una sorpresa para ti. ❤️";
    message.style.whiteSpace = "pre-line";
    message.style.lineHeight = "1.7";
    giftContent.appendChild(message);
    if (gift.quiz) {
      renderQuiz(gift.quiz);
      modal.hidden = false;
      document.getElementById("close-modal").focus();
      return;
    }

    const photos = gift.images || (gift.image ? [gift.image] : []);

    if (photos.length > 0) {
      const gallery = document.createElement("div");
      gallery.className = "gift-gallery";

      photos.forEach((photo, index) => {
        const img = document.createElement("img");
        img.src = photo;
        img.alt = `Recuerdo especial ${index + 1}`;
        gallery.appendChild(img);
      });

      giftContent.appendChild(gallery);
    }

    if (gift.link) {
      const link = document.createElement("a");
      link.href = gift.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = gift.linkText || "Abrir sorpresa";
      giftContent.appendChild(link);
    }

    modal.hidden = false;
    document.getElementById("close-modal").focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  document.getElementById("close-modal")
    .addEventListener("click", closeModal);

  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  renderCalendar();

  // Actualiza los desbloqueos automáticamente cada 15 segundos.
  setInterval(renderCalendar, 15000);
})();
