(() => {
  const STORAGE_KEY = "ktct_mln_study_v1";

  const state = {
    questions: [],
    selectedId: null,
    search: "",
    filter: "all", // all | unmastered | mastered | edited
    viewMode: "single", // single | all
    recallMode: false,
    revealedIds: new Set(),
    editing: {
      // key: `${id}:theory` or `${id}:practice` -> boolean
    }
  };

  // DOM refs
  const sidebarEl = document.getElementById("sidebar");
  const navEl = document.getElementById("questionNav");
  const contentEl = document.getElementById("contentArea");
  const searchInput = document.getElementById("searchInput");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const progressBarTrack = document.getElementById("progressBarTrack");
  const recallToggle = document.getElementById("recallModeToggle");
  const viewSingleBtn = document.getElementById("viewSingleBtn");
  const viewAllBtn = document.getElementById("viewAllBtn");
  const toastEl = document.getElementById("toast");

  const addModal = document.getElementById("addModal");
  const addForm = document.getElementById("addQuestionForm");

  function cloneDefaults() {
    return INITIAL_QUESTIONS.map((q) => ({
      ...q,
      mastered: false,
      editedTheory: false,
      editedPractice: false,
      isCustom: false
    }));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        state.questions = cloneDefaults();
      } else {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          state.questions = parsed.questions;
        } else {
          state.questions = cloneDefaults();
        }
        if (parsed.selectedId) state.selectedId = parsed.selectedId;
        if (parsed.viewMode === "all" || parsed.viewMode === "single") {
          state.viewMode = parsed.viewMode;
        }
      }
    } catch {
      state.questions = cloneDefaults();
    }

    if (!state.questions.some((q) => q.id === state.selectedId)) {
      state.selectedId = state.questions[0]?.id || null;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          questions: state.questions,
          selectedId: state.selectedId,
          viewMode: state.viewMode
        })
      );
    } catch {
      showToast("Không thể lưu vào trình duyệt (hết dung lượng lưu trữ).");
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || "").toLowerCase();
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function textToHtml(text) {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return "<p>Chưa có nội dung. Nhấn \"Chỉnh sửa\" để bổ sung.</p>";
    return lines.map((l) => `<p>${escapeHtml(l)}</p>`).join("");
  }

  function getFilteredQuestions() {
    const qLower = state.search.trim().toLowerCase();
    return state.questions.filter((item) => {
      if (state.filter === "mastered" && !item.mastered) return false;
      if (state.filter === "unmastered" && item.mastered) return false;
      if (state.filter === "edited" && !item.editedTheory && !item.editedPractice && !item.isCustom) {
        return false;
      }
      if (!qLower) return true;
      const hay =
        item.title.toLowerCase() +
        " " +
        stripHtml(item.theoryHtml) +
        " " +
        stripHtml(item.practiceHtml);
      return hay.includes(qLower);
    });
  }

  function renderProgress() {
    const total = state.questions.length;
    const mastered = state.questions.filter((q) => q.mastered).length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    progressText.textContent = `${mastered} / ${total} câu`;
    progressFill.style.width = `${pct}%`;
    progressBarTrack.setAttribute("aria-valuenow", String(pct));
  }

  function renderSidebar() {
    const list = getFilteredQuestions();
    navEl.innerHTML = "";

    if (list.length === 0) {
      navEl.innerHTML = `<div style="padding: 16px; text-align:center; color: var(--text-muted); font-size:0.84rem;">Không tìm thấy câu hỏi phù hợp.</div>`;
      return;
    }

    list.forEach((q) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item" + (q.id === state.selectedId ? " active" : "");
      const editedBadge =
        q.editedTheory || q.editedPractice || q.isCustom
          ? `<span class="nav-badge">Đã sửa</span>`
          : "";
      btn.innerHTML = `
        <span class="nav-status ${q.mastered ? "mastered" : ""}" title="${q.mastered ? "Đã thuộc" : "Chưa thuộc"}"></span>
        <span class="nav-title">${escapeHtml(q.title)}</span>
        ${editedBadge}
      `;
      btn.addEventListener("click", () => {
        state.selectedId = q.id;
        saveState();
        sidebarEl.classList.remove("open");
        render();
        if (state.viewMode === "all") {
          const card = document.getElementById(`card-${q.id}`);
          card?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
      navEl.appendChild(btn);
    });
  }

  function buildToolbarHtml(targetId) {
    return `
      <div class="editor-toolbar" data-for="${targetId}">
        <button type="button" class="tb-btn" data-cmd="bold" title="In đậm"><b>B</b></button>
        <button type="button" class="tb-btn" data-cmd="italic" title="In nghiêng"><i>I</i></button>
        <button type="button" class="tb-btn" data-cmd="underline" title="Gạch chân"><u>U</u></button>
        <button type="button" class="tb-btn" data-cmd="insertUnorderedList" title="Danh sách gạch đầu dòng">• Danh sách</button>
        <button type="button" class="tb-btn" data-cmd="insertOrderedList" title="Danh sách đánh số">1. Đánh số</button>
        <button type="button" class="tb-btn" data-cmd="hiliteColor" data-val="#fef08a" title="Tô vàng nổi bật">🖍 Tô vàng</button>
        <button type="button" class="tb-btn" data-cmd="removeFormat" title="Xóa định dạng">✕ Xóa định dạng</button>
      </div>
    `;
  }

  function buildQuestionCard(q, idxInFiltered, totalFiltered) {
    const isEditingTheory = Boolean(state.editing[`${q.id}:theory`]);
    const isEditingPractice = Boolean(state.editing[`${q.id}:practice`]);
    const isHidden = state.recallMode && !state.revealedIds.has(q.id) && !isEditingTheory && !isEditingPractice;
    const hasOriginal = INITIAL_QUESTIONS.some((orig) => orig.id === q.id);

    const card = document.createElement("article");
    card.className = "question-card";
    card.id = `card-${q.id}`;

    card.innerHTML = `
      <div class="card-header">
        <div class="card-title-wrap">
          <h2 class="card-title" id="title-${q.id}" ${isEditingTheory ? 'contenteditable="true"' : ""}>${escapeHtml(q.title)}</h2>
          <div class="card-meta">
            <span class="meta-tag">${q.isCustom ? "Câu hỏi tự thêm" : "Nguồn: Notion"}</span>
            ${q.editedTheory ? `<span class="meta-tag edited">Lý thuyết đã chỉnh sửa</span>` : ""}
            ${q.editedPractice ? `<span class="meta-tag edited">Liên hệ thực tế đã chỉnh sửa</span>` : ""}
          </div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-sm btn-success ${q.mastered ? "is-mastered" : ""}" data-action="toggle-mastered" data-id="${q.id}">
            ${q.mastered ? "✓ Đã thuộc" : "○ Đánh dấu đã thuộc"}
          </button>
          ${q.isCustom ? `<button type="button" class="btn btn-sm btn-ghost danger-text" data-action="delete-question" data-id="${q.id}">Xóa</button>` : ""}
        </div>
      </div>

      <!-- Phần 1: Lý thuyết (Tự chỉnh sửa) -->
      <section class="section-block">
        <div class="section-head">
          <span class="section-label">📘 Nội dung lý thuyết</span>
          <div class="section-tools">
            ${
              isEditingTheory
                ? `
                  <button type="button" class="btn btn-sm btn-primary" data-action="save-theory" data-id="${q.id}">💾 Lưu lý thuyết</button>
                  <button type="button" class="btn btn-sm btn-ghost" data-action="cancel-theory" data-id="${q.id}">Hủy</button>
                `
                : `
                  <button type="button" class="btn btn-sm btn-secondary" data-action="edit-theory" data-id="${q.id}">✏️ Chỉnh sửa nội dung</button>
                  ${hasOriginal && q.editedTheory ? `<button type="button" class="btn btn-sm btn-ghost" data-action="reset-theory" data-id="${q.id}">↺ Bản gốc Notion</button>` : ""}
                `
            }
          </div>
        </div>

        <div class="${isHidden ? "recall-hidden" : ""}">
          ${isHidden ? `<div class="recall-overlay"><button type="button" class="btn btn-primary" data-action="reveal" data-id="${q.id}">👁 Hiện đáp án để kiểm tra</button></div>` : ""}
          ${isEditingTheory ? buildToolbarHtml(`theory-editor-${q.id}`) : ""}
          <div class="rich-content ${isEditingTheory ? "editable-area" : ""}" id="theory-editor-${q.id}" ${isEditingTheory ? 'contenteditable="true"' : ""}>
            ${q.theoryHtml}
          </div>
        </div>
      </section>

      <!-- Phần 2: Liên hệ thực tế (Có thể chỉnh sửa) -->
      <section class="section-block practice-block">
        <div class="section-head">
          <span class="section-label">🌍 Liên hệ thực tế (Tự chỉnh sửa theo nhu cầu)</span>
          <div class="section-tools">
            ${
              isEditingPractice
                ? `
                  <button type="button" class="btn btn-sm btn-primary" data-action="save-practice" data-id="${q.id}">💾 Lưu liên hệ</button>
                  <button type="button" class="btn btn-sm btn-ghost" data-action="cancel-practice" data-id="${q.id}">Hủy</button>
                `
                : `
                  <button type="button" class="btn btn-sm btn-secondary" data-action="edit-practice" data-id="${q.id}">✏️ Chỉnh sửa liên hệ thực tế</button>
                  ${hasOriginal && q.editedPractice ? `<button type="button" class="btn btn-sm btn-ghost" data-action="reset-practice" data-id="${q.id}">↺ Gợi ý gốc</button>` : ""}
                `
            }
          </div>
        </div>

        <div class="${isHidden ? "recall-hidden" : ""}">
          ${isEditingPractice ? buildToolbarHtml(`practice-editor-${q.id}`) : ""}
          <div class="rich-content ${isEditingPractice ? "editable-area" : ""}" id="practice-editor-${q.id}" ${isEditingPractice ? 'contenteditable="true"' : ""}>
            ${q.practiceHtml}
          </div>
        </div>
      </section>
    `;

    // Bind toolbar commands inside this card
    card.querySelectorAll(".editor-toolbar .tb-btn").forEach((btn) => {
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault(); // Giữ vùng chọn văn bản trong contenteditable
        const cmd = btn.dataset.cmd;
        const val = btn.dataset.val || null;
        document.execCommand(cmd, false, val);
      });
    });

    // Prev/Next pager in single mode
    if (state.viewMode === "single" && totalFiltered > 1) {
      const pager = document.createElement("div");
      pager.className = "pager";
      pager.innerHTML = `
        <button type="button" class="btn btn-secondary" id="prevQuestionBtn" ${idxInFiltered <= 0 ? "disabled" : ""}>← Câu trước</button>
        <span style="font-size:0.84rem; color: var(--text-muted); align-self:center;">Câu ${idxInFiltered + 1} / ${totalFiltered}</span>
        <button type="button" class="btn btn-secondary" id="nextQuestionBtn" ${idxInFiltered >= totalFiltered - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
      `;
      const wrapper = document.createElement("div");
      wrapper.appendChild(card);
      wrapper.appendChild(pager);
      return wrapper;
    }

    return card;
  }

  function renderContent() {
    const list = getFilteredQuestions();
    contentEl.innerHTML = "";

    if (list.length === 0) {
      contentEl.innerHTML = `
        <div class="empty-state">
          <p><b>Không có câu hỏi nào khớp với bộ lọc hiện tại.</b></p>
          <p>Thử xóa từ khóa tìm kiếm hoặc chọn bộ lọc "Tất cả".</p>
        </div>
      `;
      return;
    }

    if (state.viewMode === "all") {
      list.forEach((q, i) => {
        contentEl.appendChild(buildQuestionCard(q, i, list.length));
      });
      return;
    }

    // Single view
    let idx = list.findIndex((q) => q.id === state.selectedId);
    if (idx === -1) {
      idx = 0;
      state.selectedId = list[0].id;
    }
    const q = list[idx];
    contentEl.appendChild(buildQuestionCard(q, idx, list.length));

    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (idx > 0) {
          state.selectedId = list[idx - 1].id;
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (idx < list.length - 1) {
          state.selectedId = list[idx + 1].id;
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
  }

  function render() {
    viewSingleBtn.classList.toggle("active", state.viewMode === "single");
    viewAllBtn.classList.toggle("active", state.viewMode === "all");
    recallToggle.checked = state.recallMode;
    renderProgress();
    renderSidebar();
    renderContent();
  }

  // Event delegation for card actions
  contentEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;
    const q = state.questions.find((item) => item.id === id);
    if (!q) return;

    if (action === "toggle-mastered") {
      q.mastered = !q.mastered;
      saveState();
      render();
      showToast(q.mastered ? "Đã đánh dấu thuộc câu này!" : "Đã bỏ đánh dấu thuộc.");
    } else if (action === "reveal") {
      state.revealedIds.add(id);
      renderContent();
    } else if (action === "edit-theory") {
      state.editing[`${id}:theory`] = true;
      state.revealedIds.add(id);
      renderContent();
      document.getElementById(`theory-editor-${id}`)?.focus();
    } else if (action === "cancel-theory") {
      delete state.editing[`${id}:theory`];
      renderContent();
    } else if (action === "save-theory") {
      const titleEl = document.getElementById(`title-${id}`);
      const editorEl = document.getElementById(`theory-editor-${id}`);
      const newTitle = titleEl?.textContent.trim();
      if (newTitle) q.title = newTitle;
      if (editorEl) q.theoryHtml = editorEl.innerHTML;
      q.editedTheory = true;
      delete state.editing[`${id}:theory`];
      saveState();
      render();
      showToast("Đã lưu nội dung lý thuyết!");
    } else if (action === "reset-theory") {
      const orig = INITIAL_QUESTIONS.find((item) => item.id === id);
      if (orig && confirm("Khôi phục phần lý thuyết và tiêu đề câu này về bản gốc Notion?")) {
        q.title = orig.title;
        q.theoryHtml = orig.theoryHtml;
        q.editedTheory = false;
        saveState();
        render();
        showToast("Đã khôi phục lý thuyết về bản gốc Notion.");
      }
    } else if (action === "edit-practice") {
      state.editing[`${id}:practice`] = true;
      state.revealedIds.add(id);
      renderContent();
      document.getElementById(`practice-editor-${id}`)?.focus();
    } else if (action === "cancel-practice") {
      delete state.editing[`${id}:practice`];
      renderContent();
    } else if (action === "save-practice") {
      const editorEl = document.getElementById(`practice-editor-${id}`);
      if (editorEl) q.practiceHtml = editorEl.innerHTML;
      q.editedPractice = true;
      delete state.editing[`${id}:practice`];
      saveState();
      render();
      showToast("Đã lưu mục Liên hệ thực tế!");
    } else if (action === "reset-practice") {
      const orig = INITIAL_QUESTIONS.find((item) => item.id === id);
      if (orig && confirm("Khôi phục mục Liên hệ thực tế về gợi ý ban đầu?")) {
        q.practiceHtml = orig.practiceHtml;
        q.editedPractice = false;
        saveState();
        render();
        showToast("Đã khôi phục gợi ý Liên hệ thực tế.");
      }
    } else if (action === "delete-question") {
      if (confirm(`Xóa câu hỏi "${q.title}"?`)) {
        state.questions = state.questions.filter((item) => item.id !== id);
        if (state.selectedId === id) {
          state.selectedId = state.questions[0]?.id || null;
        }
        saveState();
        render();
        showToast("Đã xóa câu hỏi.");
      }
    }
  });

  // Search & filter
  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    render();
  });

  document.querySelectorAll(".filter-pills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pills .pill").forEach((p) => {
        p.classList.remove("active");
        p.setAttribute("aria-selected", "false");
      });
      pill.classList.add("active");
      pill.setAttribute("aria-selected", "true");
      state.filter = pill.dataset.filter;
      render();
    });
  });

  // View mode & recall mode
  viewSingleBtn.addEventListener("click", () => {
    state.viewMode = "single";
    saveState();
    render();
  });

  viewAllBtn.addEventListener("click", () => {
    state.viewMode = "all";
    saveState();
    render();
  });

  recallToggle.addEventListener("change", () => {
    state.recallMode = recallToggle.checked;
    state.revealedIds.clear();
    renderContent();
  });

  // Mobile sidebar
  document.getElementById("openSidebarBtn").addEventListener("click", () => {
    sidebarEl.classList.add("open");
  });
  document.getElementById("closeSidebarBtn").addEventListener("click", () => {
    sidebarEl.classList.remove("open");
  });

  // Add Question Modal
  function openModal() {
    addModal.classList.remove("hidden");
    document.getElementById("newQTitle").focus();
  }
  function closeModal() {
    addModal.classList.add("hidden");
    addForm.reset();
  }

  document.getElementById("addQuestionBtn").addEventListener("click", openModal);
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
  addModal.addEventListener("click", (e) => {
    if (e.target === addModal) closeModal();
  });

  addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("newQTitle").value.trim();
    const theory = document.getElementById("newQTheory").value.trim();
    const practice = document.getElementById("newQPractice").value.trim();
    if (!title || !theory) return;

    const newItem = {
      id: "custom-" + Date.now(),
      title,
      theoryHtml: textToHtml(theory),
      practiceHtml: practice
        ? textToHtml(practice)
        : "<p>Chưa có liên hệ thực tế. Nhấn <b>Chỉnh sửa liên hệ thực tế</b> để tự viết ví dụ của bạn.</p>",
      mastered: false,
      editedTheory: false,
      editedPractice: false,
      isCustom: true
    };
    state.questions.push(newItem);
    state.selectedId = newItem.id;
    state.filter = "all";
    state.search = "";
    searchInput.value = "";
    saveState();
    closeModal();
    render();
    showToast("Đã thêm câu hỏi mới!");
  });

  // Export / Import / Reset All
  document.getElementById("exportBtn").addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      source: "Kinh tế chính trị MLN",
      questions: state.questions
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ktct-mac-lenin-notes.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file sao lưu JSON!");
  });

  document.getElementById("importFile").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!Array.isArray(data.questions) || data.questions.length === 0) {
          throw new Error("invalid");
        }
        state.questions = data.questions;
        state.selectedId = state.questions[0].id;
        state.editing = {};
        saveState();
        render();
        showToast(`Đã nhập thành công ${state.questions.length} câu hỏi!`);
      } catch {
        showToast("File JSON không hợp lệ.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("resetAllBtn").addEventListener("click", () => {
    if (confirm("Khôi phục TOÀN BỘ nội dung về bản gốc Notion và xóa các chỉnh sửa/câu tự thêm?")) {
      state.questions = cloneDefaults();
      state.selectedId = state.questions[0]?.id || null;
      state.editing = {};
      saveState();
      render();
      showToast("Đã khôi phục toàn bộ về bản gốc Notion.");
    }
  });

  // Init
  loadState();
  render();
})();
