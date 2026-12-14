(() => {
  "use strict";

  const STORAGE_THEME_KEY = "dart-tutor-color-scheme";
  const STORAGE_SOLVED_KEY = "dart-tutor-solved-v1";

  // State
  let currentLessonIndex = 0;
  let currentExerciseIndex = 0;
  let solvedIds = loadSolvedIds();

  // DOM refs
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.getElementById("theme-toggle");
  const progressText = document.getElementById("global-progress-text");
  const progressBar = document.getElementById("global-progress-bar");
  const srAnnouncer = document.getElementById("sr-announcer");

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  const lessonNavList = document.getElementById("lesson-nav-list");
  const lessonContent = document.getElementById("lesson-content");

  const exerciseNavList = document.getElementById("exercise-nav-list");
  const exBadge = document.getElementById("ex-badge");
  const exTopic = document.getElementById("ex-topic");
  const exSolvedBadge = document.getElementById("ex-solved-badge");
  const exTitle = document.getElementById("ex-title");
  const exDesc = document.getElementById("ex-desc");
  const exExpectedOutput = document.getElementById("ex-expected-output");
  const bankZone = document.getElementById("block-bank");
  const targetZone = document.getElementById("block-target");
  const bankCount = document.getElementById("bank-count");
  const targetCount = document.getElementById("target-count");
  const feedbackBox = document.getElementById("ex-feedback");

  const btnCheck = document.getElementById("btn-check");
  const btnHint = document.getElementById("btn-hint");
  const btnSolution = document.getElementById("btn-solution");
  const btnReset = document.getElementById("btn-reset");
  const btnPrevEx = document.getElementById("btn-prev-ex");
  const btnNextEx = document.getElementById("btn-next-ex");
  const btnResetAll = document.getElementById("reset-all-progress");

  const midtermContent = document.getElementById("midterm-content");
  const labsContent = document.getElementById("labs-content");
  let currentLabFilter = "all";

  // ---------- Utilities ----------
  function announce(message) {
    if (!srAnnouncer) return;
    srAnnouncer.textContent = "";
    setTimeout(() => {
      srAnnouncer.textContent = message;
    }, 30);
  }

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function loadSolvedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_SOLVED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveSolvedIds() {
    try {
      localStorage.setItem(STORAGE_SOLVED_KEY, JSON.stringify([...solvedIds]));
    } catch (_) {}
  }

  function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function moveNode(container, node, referenceNode) {
    if ("moveBefore" in Element.prototype && typeof container.moveBefore === "function") {
      try {
        container.moveBefore(node, referenceNode || null);
        return;
      } catch (_) {}
    }
    if (referenceNode) {
      referenceNode.before(node);
    } else {
      container.append(node);
    }
  }

  // ---------- Theme Toggle (Modern Web Guidance) ----------
  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getRenderedScheme() {
    const content = metaColorScheme.getAttribute("content");
    if (content === "light" || content === "dark") return content;
    return getSystemScheme();
  }

  function applyStoredTheme() {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_THEME_KEY);
    } catch (_) {}
    metaColorScheme.setAttribute(
      "content",
      stored === "light" || stored === "dark" ? stored : "light dark"
    );
  }

  themeToggleBtn.addEventListener("click", () => {
    const current = getRenderedScheme();
    const target = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_THEME_KEY);
        metaColorScheme.setAttribute("content", "light dark");
      } else {
        localStorage.setItem(STORAGE_THEME_KEY, target);
        metaColorScheme.setAttribute("content", target);
      }
    } catch (_) {
      metaColorScheme.setAttribute("content", target);
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_THEME_KEY) {
      applyStoredTheme();
    } else if (e.key === STORAGE_SOLVED_KEY) {
      solvedIds = loadSolvedIds();
      updateProgressUI();
      renderExerciseNav();
    }
  });

  // ---------- Tabs ----------
  function selectTab(tabToSelect, shouldFocus = false) {
    tabs.forEach((tab, idx) => {
      const isSelected = tab === tabToSelect;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      const panel = panels[idx];
      if (panel) {
        panel.hidden = !isSelected;
        if (isSelected) {
          panel.setAttribute("tabindex", "0");
        } else {
          panel.removeAttribute("tabindex");
        }
      }
    });
    if (shouldFocus) {
      tabToSelect.focus();
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        selectTab(tabs[nextIdx], true);
      }
    });
  });

  // ---------- Progress UI ----------
  function updateProgressUI() {
    const total = EXERCISES.length;
    const done = solvedIds.size;
    progressText.textContent = `${done} / ${total}`;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }

  // ---------- Lessons ----------
  function renderLessonNav() {
    lessonNavList.innerHTML = "";
    LESSONS.forEach((lesson, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item-btn";
      btn.setAttribute("aria-current", idx === currentLessonIndex ? "true" : "false");
      btn.innerHTML = `
        <span><strong>${escapeHtml(lesson.badge)}:</strong> ${escapeHtml(lesson.title)}</span>
      `;
      btn.addEventListener("click", () => {
        currentLessonIndex = idx;
        renderLessonNav();
        renderLessonContent();
      });
      li.appendChild(btn);
      lessonNavList.appendChild(li);
    });
  }

  function renderLessonContent() {
    const lesson = LESSONS[currentLessonIndex];
    if (!lesson) return;

    const sectionsHtml = lesson.sections
      .map((sec) => {
        const codeHtml = sec.code
          ? `
            <div class="code-block-wrap">
              <div class="code-block-bar">
                <span>dart</span>
                <button type="button" class="copy-btn" data-copy>คัดลอกโค้ด</button>
              </div>
              <pre><code>${escapeHtml(sec.code)}</code></pre>
            </div>
          `
          : "";
        return `
          <section class="lesson-section">
            <h3>${escapeHtml(sec.heading)}</h3>
            ${sec.body}
            ${codeHtml}
          </section>
        `;
      })
      .join("");

    const hasPrev = currentLessonIndex > 0;
    const hasNext = currentLessonIndex < LESSONS.length - 1;

    lessonContent.innerHTML = `
      <header class="lesson-header">
        <div>
          <span class="badge">${escapeHtml(lesson.badge)}</span>
          <h2>${escapeHtml(lesson.title)}</h2>
          <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>
        </div>
        <button type="button" class="btn-primary" id="jump-to-exercise">
          ไปฝึกบล็อกโค้ดบทนี้ &rarr;
        </button>
      </header>
      ${sectionsHtml}
      <footer class="lesson-footer">
        <button type="button" class="btn-ghost" id="prev-lesson" ${hasPrev ? "" : "disabled"}>
          &larr; บทก่อนหน้า
        </button>
        <button type="button" class="btn-secondary" id="next-lesson" ${hasNext ? "" : "disabled"}>
          บทถัดไป &rarr;
        </button>
      </footer>
    `;

    lessonContent.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const codeText = btn.closest(".code-block-wrap")?.querySelector("code")?.textContent || "";
        try {
          await navigator.clipboard.writeText(codeText);
          btn.textContent = "คัดลอกแล้ว!";
          setTimeout(() => {
            btn.textContent = "คัดลอกโค้ด";
          }, 1500);
        } catch (_) {
          btn.textContent = "คัดลอกไม่สำเร็จ";
        }
      });
    });

    const jumpBtn = document.getElementById("jump-to-exercise");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        const exIdx = EXERCISES.findIndex((ex) => ex.id === lesson.relatedExerciseId);
        if (exIdx >= 0) currentExerciseIndex = exIdx;
        renderExerciseNav();
        loadExercise(currentExerciseIndex);
        selectTab(document.getElementById("tab-blocks"), true);
      });
    }

    const prevBtn = document.getElementById("prev-lesson");
    if (prevBtn && hasPrev) {
      prevBtn.addEventListener("click", () => {
        currentLessonIndex -= 1;
        renderLessonNav();
        renderLessonContent();
      });
    }

    const nextBtn = document.getElementById("next-lesson");
    if (nextBtn && hasNext) {
      nextBtn.addEventListener("click", () => {
        currentLessonIndex += 1;
        renderLessonNav();
        renderLessonContent();
      });
    }
  }

  // ---------- Block Coding Exercises ----------
  function renderExerciseNav() {
    exerciseNavList.innerHTML = "";
    EXERCISES.forEach((ex, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item-btn";
      btn.setAttribute("aria-current", idx === currentExerciseIndex ? "true" : "false");
      const isDone = solvedIds.has(ex.id);
      btn.innerHTML = `
        <span>ข้อ ${ex.number}: ${escapeHtml(ex.topic)}</span>
        <span class="nav-item-status ${isDone ? "done" : ""}">${isDone ? "&#10004;" : ""}</span>
      `;
      btn.addEventListener("click", () => {
        currentExerciseIndex = idx;
        renderExerciseNav();
        loadExercise(idx);
      });
      li.appendChild(btn);
      exerciseNavList.appendChild(li);
    });
  }

  function clearFeedback() {
    feedbackBox.hidden = true;
    feedbackBox.className = "feedback-box";
    feedbackBox.innerHTML = "";
    document.querySelectorAll(".code-block-item").forEach((el) => {
      el.classList.remove("is-correct", "is-wrong");
    });
  }

  function updateZoneCounts() {
    const bankItems = bankZone.querySelectorAll(".code-block-item");
    const targetItems = targetZone.querySelectorAll(".code-block-item");
    bankCount.textContent = `${bankItems.length} บล็อก`;
    targetCount.textContent = `${targetItems.length} บรรทัด`;

    targetItems.forEach((item, idx) => {
      const upBtn = item.querySelector('[data-action="up"]');
      const downBtn = item.querySelector('[data-action="down"]');
      if (upBtn) upBtn.disabled = idx === 0;
      if (downBtn) downBtn.disabled = idx === targetItems.length - 1;
    });
  }

  function createBlockElement(block) {
    const item = document.createElement("div");
    item.className = `code-block-item is-indent-${block.indent || 0}`;
    item.dataset.blockId = block.id;

    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "drag-handle";
    handle.setAttribute("aria-label", `ลากบล็อก: ${block.code}`);
    handle.innerHTML = "&#8942;&#8942;";
    attachPointerDrag(handle, item);

    const codeBtn = document.createElement("button");
    codeBtn.type = "button";
    codeBtn.className = "block-code-btn";
    codeBtn.textContent = block.code;
    codeBtn.title = "คลิกเพื่อย้ายบล็อกระหว่างคลังกับพื้นที่โค้ด";
    codeBtn.addEventListener("click", () => {
      clearFeedback();
      const inBank = item.parentElement === bankZone;
      const dest = inBank ? targetZone : bankZone;
      moveNode(dest, item, null);
      updateZoneCounts();
      item.scrollIntoView({ block: "nearest", inline: "nearest" });
      codeBtn.focus({ preventScroll: true });
      announce(inBank ? `ย้าย ${block.code} ไปยังพื้นที่เรียงโค้ด` : `ส่ง ${block.code} กลับคลัง`);
    });

    const actions = document.createElement("div");
    actions.className = "block-actions";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "mini-btn only-in-bank";
    addBtn.setAttribute("aria-label", `เพิ่ม ${block.code} ลงพื้นที่โค้ด`);
    addBtn.textContent = "+";
    addBtn.addEventListener("click", () => {
      clearFeedback();
      moveNode(targetZone, item, null);
      updateZoneCounts();
      codeBtn.focus({ preventScroll: true });
    });

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "mini-btn only-in-target";
    upBtn.dataset.action = "up";
    upBtn.setAttribute("aria-label", `เลื่อน ${block.code} ขึ้น`);
    upBtn.innerHTML = "&uarr;";
    upBtn.addEventListener("click", () => {
      const prev = item.previousElementSibling;
      if (!prev) return;
      clearFeedback();
      moveNode(targetZone, item, prev);
      updateZoneCounts();
      item.scrollIntoView({ block: "nearest", inline: "nearest" });
      upBtn.focus({ preventScroll: true });
      announce(`เลื่อน ${block.code} ขึ้น 1 บรรทัด`);
    });

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "mini-btn only-in-target";
    downBtn.dataset.action = "down";
    downBtn.setAttribute("aria-label", `เลื่อน ${block.code} ลง`);
    downBtn.innerHTML = "&darr;";
    downBtn.addEventListener("click", () => {
      const next = item.nextElementSibling;
      if (!next) return;
      clearFeedback();
      moveNode(targetZone, item, next.nextElementSibling);
      updateZoneCounts();
      item.scrollIntoView({ block: "nearest", inline: "nearest" });
      downBtn.focus({ preventScroll: true });
      announce(`เลื่อน ${block.code} ลง 1 บรรทัด`);
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "mini-btn only-in-target";
    removeBtn.setAttribute("aria-label", `นำ ${block.code} กลับคลัง`);
    removeBtn.innerHTML = "&times;";
    removeBtn.addEventListener("click", () => {
      clearFeedback();
      moveNode(bankZone, item, null);
      updateZoneCounts();
      codeBtn.focus({ preventScroll: true });
    });

    actions.append(addBtn, upBtn, downBtn, removeBtn);
    item.append(handle, codeBtn, actions);
    return item;
  }

  function loadExercise(idx) {
    const ex = EXERCISES[idx];
    if (!ex) return;

    exBadge.textContent = `ข้อที่ ${ex.number}`;
    exTopic.textContent = ex.topic;
    exSolvedBadge.hidden = !solvedIds.has(ex.id);
    exTitle.textContent = ex.title;
    exDesc.textContent = ex.description;
    exExpectedOutput.textContent = ex.expectedOutput;

    bankZone.dataset.emptyLabel = "บล็อกถูกย้ายไปพื้นที่โค้ดหมดแล้ว";
    targetZone.dataset.emptyLabel = "ลากหรือคลิกบล็อกโค้ดจากด้านซ้ายมาวางที่นี่ตามลำดับ";

    bankZone.innerHTML = "";
    targetZone.innerHTML = "";
    clearFeedback();

    const shuffled = shuffleArray(ex.blocks);
    shuffled.forEach((b) => bankZone.appendChild(createBlockElement(b)));

    updateZoneCounts();
    btnPrevEx.disabled = idx === 0;
    btnNextEx.disabled = idx === EXERCISES.length - 1;
  }

  // ---------- Pointer Drag & Drop ----------
  let activeDrag = null;

  function getZoneAtPoint(x, y) {
    for (const zone of [targetZone, bankZone]) {
      const rect = zone.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        return zone;
      }
    }
    return null;
  }

  function getInsertionReference(zone, clientY, draggedItem) {
    const siblings = Array.from(zone.querySelectorAll(".code-block-item")).filter(
      (el) => el !== draggedItem
    );
    for (const sibling of siblings) {
      const rect = sibling.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      if (clientY < midY) {
        return sibling;
      }
    }
    return null;
  }

  function cleanupDrag() {
    if (!activeDrag) return;
    const { item, ghost, indicator, handle, pointerId, onKeyDown, rafId } = activeDrag;
    if (rafId) cancelAnimationFrame(rafId);
    document.body.classList.remove("is-dragging");
    item.classList.remove("is-dragging-source");
    ghost.remove();
    indicator.remove();
    targetZone.classList.remove("is-drop-active");
    bankZone.classList.remove("is-drop-active");
    document.removeEventListener("keydown", onKeyDown);
    try {
      if (handle.hasPointerCapture(pointerId)) {
        handle.releasePointerCapture(pointerId);
      }
    } catch (_) {}
    activeDrag = null;
  }

  function attachPointerDrag(handle, item) {
    handle.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || activeDrag) return;
      e.preventDefault();

      const rect = item.getBoundingClientRect();
      const ghost = item.cloneNode(true);
      ghost.className = "code-block-item drag-ghost";
      ghost.style.width = `${rect.width}px`;
      ghost.style.left = `${rect.left}px`;
      ghost.style.top = `${rect.top}px`;
      document.body.appendChild(ghost);

      const indicator = document.createElement("div");
      indicator.className = "drop-indicator";

      item.classList.add("is-dragging-source");
      document.body.classList.add("is-dragging");

      try {
        handle.setPointerCapture(e.pointerId);
      } catch (_) {}

      const offsetX = e.clientX - rect.left;
      const offsetY = e.clientY - rect.top;

      let currentZone = null;
      let currentRef = null;
      let lastX = e.clientX;
      let lastY = e.clientY;

      function onKeyDown(ev) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          cleanupDrag();
          announce("ยกเลิกการลากบล็อก");
        }
      }
      document.addEventListener("keydown", onKeyDown);

      activeDrag = {
        item,
        ghost,
        indicator,
        handle,
        pointerId: e.pointerId,
        offsetX,
        offsetY,
        onKeyDown,
        rafId: 0
      };

      function autoScrollLoop() {
        if (!activeDrag) return;
        const edge = 76;
        const maxSpeed = 12;
        let dy = 0;
        if (lastY < edge) {
          dy = -Math.ceil(((edge - lastY) / edge) * maxSpeed);
        } else if (lastY > window.innerHeight - edge) {
          dy = Math.ceil(((lastY - (window.innerHeight - edge)) / edge) * maxSpeed);
        }
        if (dy !== 0) {
          window.scrollBy(0, dy);
          updatePosition(lastX, lastY);
        }
        activeDrag.rafId = requestAnimationFrame(autoScrollLoop);
      }
      activeDrag.rafId = requestAnimationFrame(autoScrollLoop);

      function updatePosition(clientX, clientY) {
        ghost.style.left = `${clientX - offsetX}px`;
        ghost.style.top = `${clientY - offsetY}px`;

        const zone = getZoneAtPoint(clientX, clientY);
        targetZone.classList.toggle("is-drop-active", zone === targetZone);
        bankZone.classList.toggle("is-drop-active", zone === bankZone);

        if (zone) {
          const ref = getInsertionReference(zone, clientY, item);
          currentZone = zone;
          currentRef = ref;
          if (ref) {
            zone.insertBefore(indicator, ref);
          } else {
            zone.appendChild(indicator);
          }
        } else {
          currentZone = null;
          currentRef = null;
          indicator.remove();
        }
      }

      function onPointerMove(ev) {
        if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;
        lastX = ev.clientX;
        lastY = ev.clientY;
        updatePosition(lastX, lastY);
      }

      function finishDrag(ev) {
        if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;
        handle.removeEventListener("pointermove", onPointerMove);
        handle.removeEventListener("pointerup", finishDrag);
        handle.removeEventListener("pointercancel", cancelDrag);

        const dropZone = currentZone;
        const dropRef = currentRef;
        cleanupDrag();

        if (dropZone) {
          clearFeedback();
          moveNode(dropZone, item, dropRef);
          updateZoneCounts();
          announce("วางบล็อกโค้ดเรียบร้อย");
        }
      }

      function cancelDrag(ev) {
        if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;
        handle.removeEventListener("pointermove", onPointerMove);
        handle.removeEventListener("pointerup", finishDrag);
        handle.removeEventListener("pointercancel", cancelDrag);
        cleanupDrag();
      }

      handle.addEventListener("pointermove", onPointerMove);
      handle.addEventListener("pointerup", finishDrag);
      handle.addEventListener("pointercancel", cancelDrag);
    });
  }

  // ---------- Evaluation & Controls ----------
  function showFeedback(kind, title, bodyHtml) {
    feedbackBox.hidden = false;
    feedbackBox.className = `feedback-box ${kind}`;
    feedbackBox.innerHTML = `<h4>${escapeHtml(title)}</h4>${bodyHtml}`;
  }

  btnCheck.addEventListener("click", () => {
    const ex = EXERCISES[currentExerciseIndex];
    const placedItems = Array.from(targetZone.querySelectorAll(".code-block-item"));
    const placedIds = placedItems.map((el) => el.dataset.blockId);

    if (placedIds.length === 0) {
      showFeedback("hint", "ยังไม่ได้วางบล็อกโค้ด", "<p>ลองลากหรือคลิกบล็อกโค้ดจากด้านซ้ายมาวางในพื้นที่เขียนโค้ดก่อนครับ</p>");
      return;
    }

    const isExactMatch = ex.acceptedOrders.some(
      (order) =>
        order.length === placedIds.length &&
        order.every((id, idx) => id === placedIds[idx])
    );

    if (isExactMatch) {
      placedItems.forEach((el) => el.classList.add("is-correct"));
      solvedIds.add(ex.id);
      saveSolvedIds();
      updateProgressUI();
      renderExerciseNav();
      exSolvedBadge.hidden = false;

      showFeedback(
        "success",
        "ถูกต้อง! เก่งมากครับ",
        `<p>${escapeHtml(ex.explanation)}</p>`
      );
      announce("คำตอบถูกต้อง");
      return;
    }

    // Best match highlighting
    const blockById = new Map(ex.blocks.map((b) => [b.id, b]));
    let bestOrder = ex.acceptedOrders[0];
    let bestScore = -1;
    for (const candidate of ex.acceptedOrders) {
      let score = 0;
      placedIds.forEach((id, idx) => {
        if (candidate[idx] === id) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        bestOrder = candidate;
      }
    }

    let hasDistractor = false;
    placedItems.forEach((el, idx) => {
      const id = el.dataset.blockId;
      const meta = blockById.get(id);
      if (meta && meta.isDistractor) {
        hasDistractor = true;
        el.classList.add("is-wrong");
      } else if (bestOrder[idx] === id) {
        el.classList.add("is-correct");
      } else {
        el.classList.add("is-wrong");
      }
    });

    const notes = [];
    if (hasDistractor) {
      notes.push("มี <strong>บล็อกหลอก</strong> ที่ Syntax หรือ Logic ผิดรวมอยู่ด้วย ลองนำบล็อกสีแดงออกแล้วเลือกตัวที่ถูกต้องแทน");
    }
    if (placedIds.length < bestOrder.length) {
      notes.push(`โค้ดยังไม่ครบ (วางแล้ว ${placedIds.length} จากทั้งหมด ${bestOrder.length} บรรทัดที่ต้องใช้)`);
    } else if (placedIds.length > bestOrder.length) {
      notes.push(`มีบล็อกเกินมา ${placedIds.length - bestOrder.length} บล็อก`);
    }
    if (!hasDistractor && placedIds.length === bestOrder.length) {
      notes.push("บล็อกครบแล้ว แต่ลำดับบางบรรทัดยังไม่ถูกต้อง (สังเกตกรอบสีแดง)");
    }

    showFeedback(
      "error",
      "ยังไม่ถูกต้อง ลองตรวจดูอีกครั้ง",
      `<p>${notes.join("<br>")}</p>`
    );
    announce("คำตอบยังไม่ถูกต้อง");
  });

  btnHint.addEventListener("click", () => {
    const ex = EXERCISES[currentExerciseIndex];
    showFeedback("hint", "คำใบ้", `<p>${escapeHtml(ex.hint)}</p>`);
  });

  btnSolution.addEventListener("click", () => {
    const ex = EXERCISES[currentExerciseIndex];
    clearFeedback();
    const solutionIds = ex.acceptedOrders[0];
    const itemsById = new Map();

    [...bankZone.querySelectorAll(".code-block-item"), ...targetZone.querySelectorAll(".code-block-item")].forEach(
      (el) => itemsById.set(el.dataset.blockId, el)
    );

    solutionIds.forEach((id) => {
      const node = itemsById.get(id);
      if (node) {
        node.classList.add("is-correct");
        targetZone.appendChild(node);
      }
    });

    ex.blocks.forEach((b) => {
      if (!solutionIds.includes(b.id)) {
        const node = itemsById.get(b.id);
        if (node) bankZone.appendChild(node);
      }
    });

    updateZoneCounts();
    showFeedback(
      "hint",
      "เฉลยลำดับโค้ดที่ถูกต้อง",
      `<p>${escapeHtml(ex.explanation)}</p>`
    );
  });

  btnReset.addEventListener("click", () => {
    loadExercise(currentExerciseIndex);
  });

  btnPrevEx.addEventListener("click", () => {
    if (currentExerciseIndex > 0) {
      currentExerciseIndex -= 1;
      renderExerciseNav();
      loadExercise(currentExerciseIndex);
    }
  });

  btnNextEx.addEventListener("click", () => {
    if (currentExerciseIndex < EXERCISES.length - 1) {
      currentExerciseIndex += 1;
      renderExerciseNav();
      loadExercise(currentExerciseIndex);
    }
  });

  btnResetAll.addEventListener("click", () => {
    solvedIds.clear();
    saveSolvedIds();
    updateProgressUI();
    renderExerciseNav();
    exSolvedBadge.hidden = true;
    announce("ล้างสถิติทั้งหมดแล้ว");
  });

  // ---------- Midterm Prep ----------
  function renderMidtermPrep() {
    midtermContent.innerHTML = MIDTERM_SECTIONS.map((sec) => {
      const qas = sec.items
        .map(
          (item) => `
          <details class="midterm-qa">
            <summary>${escapeHtml(item.q)}</summary>
            <p>${escapeHtml(item.a)}</p>
          </details>
        `
        )
        .join("");

      return `
        <article class="midterm-card">
          <span class="badge">${escapeHtml(sec.badge)}</span>
          <h2>${escapeHtml(sec.title)}</h2>
          <p class="lesson-summary">${escapeHtml(sec.intro)}</p>
          ${qas}
        </article>
      `;
    }).join("");
  }

  // ---------- Class Labs & Practical Exam ----------
  function renderLabs() {
    if (!labsContent || typeof CLASS_LABS === "undefined") return;

    const filters = [
      { id: "all", label: `ทั้งหมด (${CLASS_LABS.length})` },
      { id: "exam", label: "สอบปฏิบัติ" },
      { id: "work2", label: "งานที่ 2" },
      { id: "class", label: "ตัวอย่างในห้อง" }
    ];

    const filtered =
      currentLabFilter === "all"
        ? CLASS_LABS
        : CLASS_LABS.filter((item) => item.category === currentLabFilter);

    const toolbarHtml = `
      <div class="labs-toolbar">
        <div class="labs-filters" role="group" aria-label="กรองหมวดหมู่งาน">
          ${filters
            .map(
              (f) => `
              <button
                type="button"
                class="filter-chip"
                data-lab-filter="${f.id}"
                aria-pressed="${f.id === currentLabFilter}"
              >${escapeHtml(f.label)}</button>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    const cardsHtml = filtered
      .map(
        (lab) => `
        <article class="lab-card">
          <div class="lab-card-header">
            <span class="badge">${escapeHtml(lab.badge)}</span>
            ${
              lab.relatedExerciseId
                ? `<button type="button" class="btn-secondary" data-jump-ex="${escapeHtml(lab.relatedExerciseId)}">ฝึกบล็อกโค้ดข้อนี้ &rarr;</button>`
                : ""
            }
          </div>
          <h3>${escapeHtml(lab.title)}</h3>
          <p>${escapeHtml(lab.description)}</p>
          <div class="code-block-wrap">
            <div class="code-block-bar">
              <span>dart</span>
              <button type="button" class="copy-btn" data-copy-lab="${escapeHtml(lab.id)}">คัดลอกโค้ด</button>
            </div>
            <pre><code>${escapeHtml(lab.code)}</code></pre>
          </div>
          ${
            lab.output
              ? `
            <div class="lab-output-box">
              <div class="lab-output-bar">ผลลัพธ์การทำงาน (Output)</div>
              <pre class="code-surface expected-pre"><code>${escapeHtml(lab.output)}</code></pre>
            </div>
          `
              : ""
          }
        </article>
      `
      )
      .join("");

    labsContent.innerHTML = `${toolbarHtml}<div class="labs-grid">${cardsHtml}</div>`;

    labsContent.querySelectorAll("[data-lab-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLabFilter = btn.getAttribute("data-lab-filter") || "all";
        renderLabs();
      });
    });

    labsContent.querySelectorAll("[data-copy-lab]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const codeText = btn.closest(".code-block-wrap")?.querySelector("code")?.textContent || "";
        try {
          await navigator.clipboard.writeText(codeText);
          btn.textContent = "คัดลอกแล้ว!";
          setTimeout(() => {
            btn.textContent = "คัดลอกโค้ด";
          }, 1500);
        } catch (_) {
          btn.textContent = "คัดลอกไม่สำเร็จ";
        }
      });
    });

    labsContent.querySelectorAll("[data-jump-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-jump-ex");
        const exIdx = EXERCISES.findIndex((ex) => ex.id === targetId);
        if (exIdx >= 0) {
          currentExerciseIndex = exIdx;
          renderExerciseNav();
          loadExercise(exIdx);
          selectTab(document.getElementById("tab-blocks"), true);
        }
      });
    });
  }

  // ---------- Init ----------
  applyStoredTheme();
  updateProgressUI();
  renderLessonNav();
  renderLessonContent();
  renderExerciseNav();
  loadExercise(0);
  renderMidtermPrep();
  renderLabs();
})();
