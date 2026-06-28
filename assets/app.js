/* ============================================================
   Deep Learning I — Neural Networks · Exam Prep
   Dependency-free SPA. Works offline via file://
   ============================================================ */
(function () {
  "use strict";
  var NOTES = window.NOTES || [];
  var QUIZ = window.QUIZ || [];
  var MATCH = window.MATCH || [];
  var CODING = window.CODING || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- View routing ---------------- */
  var views = {
    home: $("#view-home"), notes: $("#view-notes"), quiz: $("#view-quiz"),
    matching: $("#view-matching"), coding: $("#view-coding")
  };
  function show(view, arg) {
    Object.keys(views).forEach(function (k) { views[k].classList.toggle("hidden", k !== view); });
    $$(".tab").forEach(function (t) { t.classList.toggle("active", t.dataset.view === view); });
    window.scrollTo(0, 0);
    if (view === "notes") renderNote(arg != null ? arg : currentNote);
    location.hash = view + (view === "notes" && arg != null ? ":" + NOTES[arg].id : "");
  }
  $$("[data-view]").forEach(function (el) {
    el.addEventListener("click", function () { show(el.dataset.view); });
  });
  $("#goHome").addEventListener("click", function () { show("home"); });

  /* ---------------- Theme ---------------- */
  var root = document.documentElement;
  var savedTheme = localStorage.getItem("nn-theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  syncThemeIcon();
  var themeCycle = ["light", "dark", "Gay"];
  $("#themeToggle").addEventListener("click", function () {
    var cur = root.getAttribute("data-theme") || "light";
    var next = themeCycle[(themeCycle.indexOf(cur) + 1) % themeCycle.length];
    root.setAttribute("data-theme", next);
    localStorage.setItem("nn-theme", next);
    syncThemeIcon();
  });
  function syncThemeIcon() {
    var t = root.getAttribute("data-theme");
    var icon = t === "dark" ? "☀" : t === "Gay" ? "🌸" : "☾";
    $("#themeToggle").textContent = icon;
    $("#themeToggle").setAttribute("data-tip",
      t === "dark" ? "Switch to Gay mode" :
      t === "Gay" ? "Switch to light mode" : "Switch to dark mode");
  }

  /* ---------------- Home ---------------- */
  function buildHome() {
    var exam = QUIZ.filter(function (q) { return q.exam; }).length;
    $("#heroStats").innerHTML =
      stat(NOTES.length, "Topics") + stat(QUIZ.length, "MCQs") +
      stat(MATCH.length, "Matching") + stat(CODING.length, "Coding") +
      stat(exam, "From past exam ★");
    $("#homeGrid").innerHTML = NOTES.map(function (n, i) {
      return '<button class="topic-card" data-note="' + i + '">' +
        '<div class="wk">' + esc(n.week) + '</div>' +
        '<h3>' + esc(n.title) + '</h3>' +
        '<p>' + esc(n.blurb || "") + '</p></button>';
    }).join("");
    $$("#homeGrid .topic-card").forEach(function (c) {
      c.addEventListener("click", function () { show("notes", +c.dataset.note); });
    });
  }
  function stat(b, s) { return '<div class="stat"><b>' + b + '</b><span>' + s + '</span></div>'; }

  /* ---------------- Notes ---------------- */
  var currentNote = 0;
  function buildSidebar() {
    var groups = {}, order = [];
    NOTES.forEach(function (n, i) {
      var wk = n.week || "Other";
      if (!groups[wk]) { groups[wk] = []; order.push(wk); }
      groups[wk].push(i);
    });
    $("#notesSidebar").innerHTML = order.map(function (wk) {
      return '<div class="wk-group"><div class="wk-label">' + esc(wk) + '</div>' +
        groups[wk].map(function (i) {
          return '<a data-note="' + i + '">' + esc(NOTES[i].title) + '</a>';
        }).join("") + '</div>';
    }).join("");
    $$("#notesSidebar a").forEach(function (a) {
      a.addEventListener("click", function () { renderNote(+a.dataset.note); window.scrollTo(0, 0); });
    });
  }
  function renderNote(i) {
    if (i < 0 || i >= NOTES.length) i = 0;
    currentNote = i;
    var n = NOTES[i];
    $("#noteContent").innerHTML =
      '<div class="wk">' + esc(n.week) + '</div><h1>' + esc(n.title) + '</h1>' +
      (n.lead ? '<p class="lead">' + n.lead + '</p>' : '') +
      n.html + noteNav(i);
    $$("#notesSidebar a").forEach(function (a) { a.classList.toggle("active", +a.dataset.note === i); });
    $$("#noteContent [data-go]").forEach(function (b) {
      b.addEventListener("click", function () { renderNote(+b.dataset.go); window.scrollTo(0, 0); });
    });
    location.hash = "notes:" + n.id;
  }
  function noteNav(i) {
    var prev = i > 0
      ? '<button data-go="' + (i - 1) + '"><small>← Previous</small>' + esc(NOTES[i - 1].title) + '</button>'
      : '<button disabled><small>← Previous</small>—</button>';
    var next = i < NOTES.length - 1
      ? '<button data-go="' + (i + 1) + '" style="text-align:right"><small>Next →</small>' + esc(NOTES[i + 1].title) + '</button>'
      : '<button disabled style="text-align:right"><small>Next →</small>—</button>';
    return '<div class="note-nav">' + prev + next + '</div>';
  }

  /* ---------------- Quiz ---------------- */
  var state = loadJSON("nn-quiz-state", {});   // qid -> { selected:[], graded:bool, correct:bool }
  var filter = "all";

  function loadJSON(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function saveJSON(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) {}
  }
  function stampStudied() {
    try { localStorage.setItem("nn-last-studied", String(Date.now())); } catch (e) {}
  }
  function relTime(ts) {
    if (!ts) return "";
    var diff = Date.now() - ts, m = 60000, h = 3600000, d = 86400000;
    if (diff < m) return "just now";
    if (diff < h) return Math.floor(diff / m) + " min ago";
    if (diff < d) return Math.floor(diff / h) + (Math.floor(diff / h) === 1 ? " hour ago" : " hours ago");
    if (diff < 7 * d) return Math.floor(diff / d) + (Math.floor(diff / d) === 1 ? " day ago" : " days ago");
    return new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  }
  function saveQuiz() { saveJSON("nn-quiz-state", state); stampStudied(); }

  function buildFilters() {
    var topics = [];
    QUIZ.forEach(function (q) { if (topics.indexOf(q.topic) < 0) topics.push(q.topic); });
    var chips = [["all", "All questions"], ["exam", "★ Past exam"]]
      .concat(topics.map(function (t) { return [t, t]; }));
    $("#quizFilters").innerHTML = chips.map(function (c) {
      return '<button class="chip" data-f="' + esc(c[0]) + '">' + esc(c[1]) + '</button>';
    }).join("");
    $$("#quizFilters .chip").forEach(function (ch) {
      ch.addEventListener("click", function () { filter = ch.dataset.f; renderQuiz(); });
    });
  }

  function filtered() {
    if (filter === "all") return QUIZ;
    if (filter === "exam") return QUIZ.filter(function (q) { return q.exam; });
    return QUIZ.filter(function (q) { return q.topic === filter; });
  }

  function renderQuiz() {
    $$("#quizFilters .chip").forEach(function (c) { c.classList.toggle("active", c.dataset.f === filter); });
    var list = filtered();
    var html = list.map(function (q, idx) { return qcard(q, idx); }).join("");
    $("#quizList").innerHTML = html || '<div class="empty">No questions in this filter.</div>';
    list.forEach(function (q) { wireCard(q); });
    updateScore();
  }

  function qcard(q, idx) {
    var multi = q.type === "multi";
    var st = state[q.id] || { selected: [], graded: false };
    var optsHtml = q.options.map(function (o, oi) {
      var cls = "opt" + (multi ? " multi" : "");
      var sel = st.selected.indexOf(oi) >= 0;
      if (st.graded) {
        var isCorrect = q.answer.indexOf(oi) >= 0;
        if (sel && isCorrect) cls += " correct";
        else if (sel && !isCorrect) cls += " wrong";
        else if (!sel && isCorrect) cls += " missed";
      } else if (sel) cls += " selected";
      return '<div class="' + cls + '" data-q="' + q.id + '" data-o="' + oi + '">' +
        '<span class="mark"></span><span class="otext">' + o + '</span></div>';
    }).join("");

    var meta = '<span class="qnum">Q' + (idx + 1) + '</span>' +
      (q.exam ? '<span class="badge exam">★ Past exam</span>' : '') +
      '<span class="badge multi">' + (multi ? "Select all" : "Single") + '</span>' +
      '<span class="badge">' + esc(q.topic) + '</span>';

    var graded = st.graded;
    var verdict = "";
    if (graded) {
      verdict = st.correct
        ? '<span class="verdict ok">✓ Correct</span>'
        : '<span class="verdict bad">✕ Not quite</span>';
    }
    var btn = graded
      ? '<button class="check-btn secondary" data-act="retry" data-q="' + q.id + '">Try again</button>'
      : '<button class="check-btn" data-act="check" data-q="' + q.id + '">Check answer</button>';

    return '<div class="qcard' + (graded ? ' graded' : '') + '" id="card-' + q.id + '">' +
      '<div class="qtop"><div class="qmeta">' + meta + '</div></div>' +
      '<h3>' + q.q + '</h3>' +
      (q.hint ? '<p class="qhint">' + esc(q.hint) + '</p>' : '') +
      (q.figSvg ? '<div class="qfig qfig-svg">' + q.figSvg + '</div>'
                : q.fig ? '<div class="qfig">' + esc(q.fig) + '</div>' : '') +
      '<div class="opts">' + optsHtml + '</div>' +
      '<div class="qactions">' + btn + verdict + '</div>' +
      (graded ? '<div class="explain"><b>Why:</b> ' + q.explain + '</div>' : '') +
      '</div>';
  }

  function wireCard(q) {
    var card = $("#card-" + q.id);
    if (!card) return;
    $$(".opt", card).forEach(function (op) {
      op.addEventListener("click", function () {
        var st = state[q.id] || { selected: [], graded: false };
        if (st.graded) return;
        var oi = +op.dataset.o;
        if (q.type === "multi") {
          var k = st.selected.indexOf(oi);
          if (k >= 0) st.selected.splice(k, 1); else st.selected.push(oi);
        } else {
          st.selected = [oi];
        }
        state[q.id] = st;
        saveQuiz();
        rerenderCard(q);
      });
    });
    $$("[data-act]", card).forEach(function (b) {
      b.addEventListener("click", function () {
        var st = state[q.id] || { selected: [], graded: false };
        if (b.dataset.act === "check") {
          if (!st.selected.length) { flash(b); return; }
          st.graded = true;
          st.correct = sameSet(st.selected, q.answer);
        } else {
          st.selected = []; st.graded = false; st.correct = false;
        }
        state[q.id] = st;
        saveQuiz();
        rerenderCard(q);
        updateScore();
      });
    });
  }

  function rerenderCard(q) {
    var list = filtered();
    var idx = list.indexOf(q);
    var card = $("#card-" + q.id);
    var tmp = document.createElement("div");
    tmp.innerHTML = qcard(q, idx);
    card.parentNode.replaceChild(tmp.firstChild, card);
    wireCard(q);
  }

  function flash(btn) {
    btn.textContent = "Pick an option first";
    setTimeout(function () { btn.textContent = "Check answer"; }, 1100);
  }

  function updateScore() {
    var answered = 0, correct = 0;
    QUIZ.forEach(function (q) {
      var st = state[q.id];
      if (st && st.graded) { answered++; if (st.correct) correct++; }
    });
    $("#scorecard").innerHTML =
      '<div class="s ok"><b>' + correct + '</b><span>Correct</span></div>' +
      '<div class="s bad"><b>' + (answered - correct) + '</b><span>Wrong</span></div>' +
      '<div class="s"><b>' + answered + "/" + QUIZ.length + '</b><span>Answered</span></div>' +
      '<button id="resetQuiz">Reset</button>';
    $("#resetQuiz").addEventListener("click", function () {
      state = {}; saveQuiz(); renderQuiz();
    });
    renderProgress();
  }

  function renderProgress() {
    var panel = $("#quizProgress");
    if (!panel) return;

    // Per-topic tally
    var topics = {}, order = [];
    QUIZ.forEach(function (q) {
      if (!topics[q.topic]) { topics[q.topic] = { total: 0, answered: 0, correct: 0 }; order.push(q.topic); }
      var t = topics[q.topic];
      t.total++;
      var st = state[q.id];
      if (st && st.graded) { t.answered++; if (st.correct) t.correct++; }
    });

    var anyAnswered = order.some(function (k) { return topics[k].answered > 0; });
    var last = +localStorage.getItem("nn-last-studied") || 0;

    if (!anyAnswered) {
      panel.innerHTML = '<div class="progress-empty">No progress yet — answer a question and your per-topic breakdown will appear here. Your progress is saved automatically.</div>';
      return;
    }

    var rows = order.map(function (k) {
      var t = topics[k];
      var pct = t.answered ? Math.round((t.correct / t.answered) * 100) : 0;
      var width = Math.round((t.answered / t.total) * 100);
      var grade = t.answered === 0 ? "none" : pct >= 80 ? "good" : pct >= 50 ? "mid" : "low";
      return '<div class="tp-row">' +
        '<div class="tp-name">' + esc(k) + '</div>' +
        '<div class="tp-bar"><span class="tp-fill ' + grade + '" style="width:' + width + '%"></span></div>' +
        '<div class="tp-stat">' + t.correct + '/' + t.answered +
          ' <span class="muted">of ' + t.total + '</span></div>' +
      '</div>';
    }).join("");

    panel.innerHTML =
      '<div class="progress-head">' +
        '<b>Progress by topic</b>' +
        (last ? '<span class="muted">Last studied ' + esc(relTime(last)) + '</span>' : '') +
      '</div>' + rows;
  }

  /* ---------------- Matching ---------------- */
  var mstate = loadJSON("nn-match-state", {}); // qid -> { sel:[], graded:bool }
  function saveMatch() { saveJSON("nn-match-state", mstate); stampStudied(); }

  function buildMatching() {
    $("#matchList").innerHTML = MATCH.map(function (m, i) { return mcard(m, i); }).join("");
    MATCH.forEach(function (m) { wireMatch(m); });
    updateMatchScore();
  }

  function mcard(m, idx) {
    var st = mstate[m.id] || { sel: m.left.map(function () { return ""; }), graded: false };
    mstate[m.id] = st;
    var multi = m.kind === "multi";
    var rows = m.left.map(function (lt, li) {
      var opts = '<option value="">— choose —</option>' + m.options.map(function (o, oi) {
        var seld = st.sel[li] === oi ? " selected" : "";
        return '<option value="' + oi + '"' + seld + '>' + esc(o) + '</option>';
      }).join("");
      var rowCls = "mrow";
      if (st.graded) rowCls += st.sel[li] === m.answer[li] ? " mok" : " mbad";
      var fix = "";
      if (st.graded && st.sel[li] !== m.answer[li]) {
        fix = '<span class="mfix">✓ ' + esc(m.options[m.answer[li]]) + '</span>';
      }
      return '<div class="' + rowCls + '">' +
        '<span class="mleft">' + esc(lt) + '</span>' +
        '<select class="msel" data-q="' + m.id + '" data-i="' + li + '"' + (st.graded ? " disabled" : "") + '>' + opts + '</select>' +
        fix + '</div>';
    }).join("");

    var meta = '<span class="qnum">M' + (idx + 1) + '</span>' +
      (m.exam ? '<span class="badge exam">★ Past exam</span>' : '') +
      '<span class="badge ' + (multi ? "multi" : "") + '">' + (multi ? "Multiple match" : "Single match") + '</span>' +
      '<span class="badge">' + esc(m.topic) + '</span>';

    var verdict = "", btn;
    if (st.graded) {
      var nRight = 0;
      st.sel.forEach(function (s, i) { if (s === m.answer[i]) nRight++; });
      verdict = '<span class="verdict ' + (nRight === m.left.length ? "ok" : "bad") + '">' +
        nRight + " / " + m.left.length + " correct</span>";
      btn = '<button class="check-btn secondary" data-mact="retry" data-q="' + m.id + '">Try again</button>';
    } else {
      btn = '<button class="check-btn" data-mact="check" data-q="' + m.id + '">Check answer</button>';
    }

    return '<div class="qcard mcard" id="mc-' + m.id + '">' +
      '<div class="qtop"><div class="qmeta">' + meta + '</div></div>' +
      '<h3>' + esc(m.q) + '</h3>' +
      '<div class="mrows">' + rows + '</div>' +
      '<div class="qactions">' + btn + verdict + '</div>' +
      (st.graded ? '<div class="explain"><b>Why:</b> ' + m.explain + '</div>' : '') +
      '</div>';
  }

  function wireMatch(m) {
    var card = $("#mc-" + m.id);
    if (!card) return;
    $$(".msel", card).forEach(function (sel) {
      sel.addEventListener("change", function () {
        var st = mstate[m.id];
        var li = +sel.dataset.i;
        st.sel[li] = sel.value === "" ? "" : +sel.value;
        saveMatch();
      });
    });
    $$("[data-mact]", card).forEach(function (b) {
      b.addEventListener("click", function () {
        var st = mstate[m.id];
        if (b.dataset.mact === "check") {
          if (st.sel.some(function (s) { return s === ""; })) {
            b.textContent = "Match every row first";
            setTimeout(function () { b.textContent = "Check answer"; }, 1200);
            return;
          }
          st.graded = true;
        } else {
          st.sel = m.left.map(function () { return ""; });
          st.graded = false;
        }
        saveMatch();
        rerenderMatch(m);
        updateMatchScore();
      });
    });
  }

  function rerenderMatch(m) {
    var idx = MATCH.indexOf(m);
    var card = $("#mc-" + m.id);
    var tmp = document.createElement("div");
    tmp.innerHTML = mcard(m, idx);
    card.parentNode.replaceChild(tmp.firstChild, card);
    wireMatch(m);
  }

  function updateMatchScore() {
    var graded = 0, perfect = 0;
    MATCH.forEach(function (m) {
      var st = mstate[m.id];
      if (st && st.graded) {
        graded++;
        if (st.sel.every(function (s, i) { return s === m.answer[i]; })) perfect++;
      }
    });
    $("#matchScore").innerHTML =
      '<div class="s ok"><b>' + perfect + '</b><span>All-correct</span></div>' +
      '<div class="s"><b>' + graded + "/" + MATCH.length + '</b><span>Done</span></div>' +
      '<button id="resetMatch">Reset</button>';
    $("#resetMatch").addEventListener("click", function () { mstate = {}; saveMatch(); buildMatching(); });
  }

  /* ---------------- Coding ---------------- */
  function buildCoding() {
    $("#codeList").innerHTML = CODING.map(function (c, i) {
      var meta = '<span class="qnum">C' + (i + 1) + '</span>' +
        (c.exam ? '<span class="badge exam">★ Past exam</span>' : '') +
        '<span class="badge multi">' + esc(c.level || "Code") + '</span>' +
        '<span class="badge">' + esc(c.topic) + '</span>';
      return '<div class="qcard ccard">' +
        '<div class="qtop"><div class="qmeta">' + meta + '</div></div>' +
        '<h3>' + esc(c.q) + '</h3>' +
        (c.prompt ? '<pre class="code">' + esc(c.prompt) + '</pre>' : '') +
        '<button class="check-btn reveal" data-code="' + i + '">Show solution ▾</button>' +
        '<div class="solution hidden" id="sol-' + i + '">' +
          '<pre class="code sol">' + esc(c.solution) + '</pre>' +
          '<div class="explain"><b>Why:</b> ' + c.explain + '</div>' +
        '</div></div>';
    }).join("");
    $$("#codeList .reveal").forEach(function (b) {
      b.addEventListener("click", function () {
        var sol = $("#sol-" + b.dataset.code);
        var open = sol.classList.toggle("hidden") === false;
        b.textContent = open ? "Hide solution ▴" : "Show solution ▾";
      });
    });
  }

  /* ---------------- helpers ---------------- */
  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    var x = a.slice().sort(), y = b.slice().sort();
    return x.every(function (v, i) { return v === y[i]; });
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------------- boot ---------------- */
  buildHome();
  buildSidebar();
  buildFilters();
  renderQuiz();
  buildMatching();
  buildCoding();

  // deep-link support: #quiz, #notes:topic-id
  var hash = location.hash.replace(/^#/, "");
  if (hash.indexOf("notes") === 0) {
    var id = hash.split(":")[1];
    var idx = 0;
    if (id) NOTES.forEach(function (n, i) { if (n.id === id) idx = i; });
    show("notes", idx);
  } else if (views[hash]) {
    show(hash);
  } else {
    show("home");
  }
})();
