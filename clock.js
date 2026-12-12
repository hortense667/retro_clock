(function() {
  const SIZE = 480;
  const CENTER = SIZE / 2;
  const RADIUS = SIZE / 2 - 2;
  const GAMES = window.RETRO_GAMES || [];

  const canvas = document.getElementById("clockCanvas");
  const ctx = canvas.getContext("2d");
  const pilDraw = window.createPilDraw(ctx);

  const menuOverlay = document.getElementById("menuOverlay");
  const menuGrid = document.getElementById("menuGrid");
  const menuSearch = document.getElementById("menuSearch");
  const btnCloseMenu = document.getElementById("btnCloseMenu");
  const btnPrev = document.getElementById("btnPrev");
  const btnMode = document.getElementById("btnMode");
  const btnShuffle = document.getElementById("btnShuffle");
  const btnMenu = document.getElementById("btnMenu");
  const btnPopout = document.getElementById("btnPopout");
  const statusLabel = document.getElementById("statusLabel");

  // 開いた瞬間にランダム選出（ガチャ感）
  let currentIdx = Math.floor(Math.random() * GAMES.length);
  let autoMode = true;
  let gameStartTime = performance.now();
  let lastMinute = new Date().getMinutes();
  let menuBuilt = false;
  let menuItems = [];

  function buildMenuOnce() {
    if (menuBuilt) return;
    menuBuilt = true;
    menuGrid.innerHTML = "";
    menuItems = [];

    GAMES.forEach((g, idx) => {
      const item = document.createElement("div");
      item.className = "menu-item" + (idx === currentIdx ? " selected" : "");
      const numStr = String(idx + 1).padStart(3, "0");
      item.dataset.search = `${numStr} ${idx + 1} ${g.name}`.toLowerCase();

      const thumb = document.createElement("canvas");
      thumb.width = 96;
      thumb.height = 96;
      const tctx = thumb.getContext("2d");
      tctx.save();
      tctx.scale(96 / SIZE, 96 / SIZE);
      const td = window.createPilDraw(tctx);
      g.draw(td, 2.6);
      tctx.restore();

      const numEl = document.createElement("div");
      numEl.className = "num";
      numEl.textContent = `#${numStr}`;

      const nameEl = document.createElement("div");
      nameEl.className = "name";
      nameEl.textContent = g.name;

      item.appendChild(thumb);
      item.appendChild(numEl);
      item.appendChild(nameEl);

      item.addEventListener("click", () => {
        currentIdx = idx;
        autoMode = false;
        gameStartTime = performance.now();
        updateUI();
        menuOverlay.classList.remove("open");
      });

      menuGrid.appendChild(item);
      menuItems.push(item);
    });
  }

  function updateUI() {
    btnMode.textContent = autoMode ? "AUTO (1m)" : "LOCKED";
    btnMode.classList.toggle("active", autoMode);
    if (GAMES[currentIdx]) {
      const numStr = String(currentIdx + 1).padStart(3, "0");
      statusLabel.textContent = `#${numStr} ${GAMES[currentIdx].name}  (${currentIdx + 1} / ${GAMES.length})`;
    }
    menuItems.forEach((el, i) => el.classList.toggle("selected", i === currentIdx));
  }

  btnPrev.addEventListener("click", () => {
    currentIdx = (currentIdx - 1 + GAMES.length) % GAMES.length;
    gameStartTime = performance.now();
    updateUI();
  });

  btnMode.addEventListener("click", () => {
    autoMode = !autoMode;
    updateUI();
  });

  btnShuffle.addEventListener("click", () => {
    let next = currentIdx;
    while (next === currentIdx && GAMES.length > 1) {
      next = Math.floor(Math.random() * GAMES.length);
    }
    currentIdx = next;
    gameStartTime = performance.now();
    updateUI();
  });

  btnMenu.addEventListener("click", () => {
    buildMenuOnce();
    menuOverlay.classList.toggle("open");
    if (menuOverlay.classList.contains("open")) {
      updateUI();
      menuSearch.focus();
      const sel = menuItems[currentIdx];
      if (sel) sel.scrollIntoView({ block: "center" });
    }
  });

  btnCloseMenu.addEventListener("click", () => {
    menuOverlay.classList.remove("open");
  });

  menuSearch.addEventListener("input", () => {
    const q = menuSearch.value.trim().toLowerCase();
    menuItems.forEach(el => {
      el.style.display = (!q || el.dataset.search.includes(q)) ? "flex" : "none";
    });
  });

  canvas.addEventListener("click", () => {
    currentIdx = (currentIdx + 1) % GAMES.length;
    gameStartTime = performance.now();
    updateUI();
  });

  btnPopout.addEventListener("click", () => {
    window.open(
      "popup.html?popout=1",
      "retro_clock_100_win",
      "width=460,height=535,menubar=no,toolbar=no,location=no,status=no"
    );
  });

  if (new URLSearchParams(location.search).get("popout") === "1") {
    btnPopout.style.display = "none";
  }

  function drawLine(x1, y1, x2, y2, stroke, lw) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function drawClockOverlay(now) {
    for (let h = 0; h < 12; h++) {
      const a = (h * 30 - 90) * Math.PI / 180;
      const x1 = CENTER + Math.cos(a) * (RADIUS - 20), y1 = CENTER + Math.sin(a) * (RADIUS - 20);
      const x2 = CENTER + Math.cos(a) * (RADIUS - 6), y2 = CENTER + Math.sin(a) * (RADIUS - 6);
      drawLine(x1, y1, x2, y2, "#000", 5);
      drawLine(x1, y1, x2, y2, "#f5f5f5", 3);
    }

    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hour = (now.getHours() % 12) + min / 60;

    function hand(angleDeg, len, back, w) {
      const a = (angleDeg - 90) * Math.PI / 180;
      const x1 = CENTER - Math.cos(a) * back, y1 = CENTER - Math.sin(a) * back;
      const x2 = CENTER + Math.cos(a) * len, y2 = CENTER + Math.sin(a) * len;
      drawLine(x1, y1, x2, y2, "#000", w + 4);
      drawLine(x1, y1, x2, y2, "#fff", w);
    }
    hand(hour * 30, 120, 16, 7);
    hand(min * 6, 175, 20, 5);

    const sa = (sec * 6 - 90) * Math.PI / 180;
    const sx1 = CENTER - Math.cos(sa) * 26, sy1 = CENTER - Math.sin(sa) * 26;
    const sx2 = CENTER + Math.cos(sa) * 190, sy2 = CENTER + Math.sin(sa) * 190;
    drawLine(sx1, sy1, sx2, sy2, "#000", 5);
    drawLine(sx1, sy1, sx2, sy2, "#ff692d", 3);

    ctx.beginPath();
    ctx.arc(CENTER, CENTER, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#ff692d";
    ctx.fill();
  }

  function drawTitle(title, localT) {
    if (localT >= 8.0) return;
    if (localT > 6.5 && Math.floor(localT * 10) % 2 === 0) return;
    ctx.font = "bold 20px Consolas, Menlo, monospace";
    const tw = ctx.measureText(title).width;
    const tx = CENTER - tw / 2, ty = 52;
    ctx.fillStyle = "#000";
    ctx.fillRect(tx - 10, ty - 18, tw + 20, 26);
    ctx.strokeStyle = "#ffdc50";
    ctx.lineWidth = 2;
    ctx.strokeRect(tx - 10, ty - 18, tw + 20, 26);
    ctx.fillStyle = "#fff5a0";
    ctx.fillText(title, tx, ty + 2);
  }

  function render(nowMs) {
    const now = new Date();
    if (autoMode && now.getMinutes() !== lastMinute) {
      lastMinute = now.getMinutes();
      currentIdx = (currentIdx + 1) % GAMES.length;
      gameStartTime = nowMs;
      updateUI();
    }

    const localT = (nowMs - gameStartTime) / 1000;
    ctx.clearRect(0, 0, SIZE, SIZE);

    ctx.save();
    ctx.beginPath();
    ctx.arc(CENTER, CENTER, RADIUS, 0, Math.PI * 2);
    ctx.clip();

    const game = GAMES[currentIdx];
    if (game) {
      game.draw(pilDraw, localT);
    }

    // 薄いブラウン管走査線
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    for (let y = 0; y < SIZE; y += 3) ctx.fillRect(0, y, SIZE, 1);

    if (game) drawTitle(game.name, localT);
    drawClockOverlay(now);
    ctx.restore();

    requestAnimationFrame(render);
  }

  updateUI();
  requestAnimationFrame(render);
})();
