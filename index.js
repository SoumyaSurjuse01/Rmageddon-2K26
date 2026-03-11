const eventDate = new Date(2026, 1, 27, 10, 0, 0).getTime();


  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  const timerBox = document.querySelector(".timer-box");
  const tickSound = document.getElementById("tickSound");
  const sirenSound = document.getElementById("sirenSound");

  let sirenPlaying = false;

  const countdown = setInterval(() => {
    const now = Date.now();
    const distance = eventDate - now;

    if (distance <= 0) {
      clearInterval(countdown);
      sirenSound.pause();
      // timerBox.innerHTML = "<h3>MISSION STARTED</h3>";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");

    /* Neon pulse */
    secondsEl.classList.remove("pulse");
    void secondsEl.offsetWidth;
    secondsEl.classList.add("pulse");

    /* Tick */
    tickSound.currentTime = 0;
    tickSound.play().catch(() => {});

    /* Siren under 1 minute */
    if (distance <= 60000 && !sirenPlaying) {
      sirenSound.play().catch(() => {});
      sirenPlaying = true;
    }

    /* Screen shake last 10 seconds */
    if (distance <= 10000) {
      timerBox.classList.add("shake");
    }

    /* Danger mode (<1 hour) */
    if (distance <= 3600000) {
      timerBox.classList.add("danger");
    }

  }, 1000);
