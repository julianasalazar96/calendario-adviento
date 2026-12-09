(() => {
  const config = CALENDAR_CONFIG;
  const calendar = document.getElementById("calendar");
  const modal = document.getElementById("modal");
  const giftContent = document.getElementById("gift-content");
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: config.timeZone, year: "numeric", month: "2-digit", day: "2-digit"
  });
  const today = formatter.format(new Date());
  const todayKey = `${config.year}-12-${String(Number(today.slice(5,7)) === 12 && Number(today.slice(8,10)) >= 1 ? today.slice(8,10) : "00").padStart(2,"0")}`;
  const currentDay = today.slice(0,4) === String(config.year) && today.slice(5,7) === "12"
    ? Number(today.slice(8,10)) : (today.slice(0,4) > String(config.year) ? 31 : 0);

  function renderCalendar() {
    config.gifts.forEach(gift => {
      const unlocked = currentDay >= gift.day;
      const button = document.createElement("button");
      button.className = `door ${unlocked ? "opened" : "locked"}`;
      button.disabled = !unlocked;
      button.type = "button";
      button.setAttribute("aria-label", unlocked ? `Abrir día ${gift.day}` : `Día ${gift.day}, bloqueado`);
      button.innerHTML = `<span class="door-icon">${unlocked ? "🎁" : "🔒"}</span><span class="day-number">${gift.day}</span><span class="door-label">${unlocked ? "Abrir sorpresa" : "Muy pronto"}</span>`;
      if (unlocked) button.addEventListener("click", () => openGift(gift));
      calendar.appendChild(button);
    });

    const title = document.getElementById("status-title");
    const copy = document.getElementById("status-copy");
    if (currentDay < 10) {
      title.textContent = "La magia está por comenzar";
      copy.textContent = "La primera sorpresa se desbloquea el 10 de diciembre.";
    } else if (currentDay >= 24) {
      title.textContent = "¡Feliz Navidad! 🎄";
      copy.textContent = "Ya puedes disfrutar de las 15 sorpresas. Vuelve a abrir tus favoritas.";
    } else {
      const opened = Math.min(15, Math.max(0, currentDay - 9));
      title.textContent = `¡Ya puedes abrir tu sorpresa del día ${currentDay}!`;
      copy.textContent = `${opened} de 15 ventanitas están disponibles. La siguiente llegará mañana.`;
    }
  }

  function openGift(gift) {
    document.getElementById("modal-day").textContent = `Día ${gift.day} · ${gift.title}`;
    giftContent.replaceChildren();
    const message = document.createElement("p");
    message.textContent = gift.message || "Tengo una sorpresa para ti. ❤️";
    giftContent.appendChild(message);
    if (gift.image) {
      const img = document.createElement("img");
      img.src = gift.image;
      img.alt = "Una sorpresa especial";
      giftContent.appendChild(img);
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
  function closeModal() { modal.hidden = true; }
  document.getElementById("close-modal").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  renderCalendar();
})();