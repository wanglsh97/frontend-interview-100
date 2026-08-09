const IS_SOURCE_PREVIEW = /\/website(?:\/index\.html|\/)?$/.test(location.pathname);
const CONTENT_BASE = IS_SOURCE_PREVIEW ? "../" : "./content/";
const CONTENT_FILES = [
  ["foundation", "网络", `${CONTENT_BASE}lesson01-网络/index.md`],
  ["foundation", "HTML 与 Web 标准", `${CONTENT_BASE}lesson02-HTML与Web标准/index.md`],
  ["foundation", "CSS 与视觉布局", `${CONTENT_BASE}lesson03-CSS与视觉布局/index.md`],
  ["foundation", "JavaScript", `${CONTENT_BASE}lesson04-JavaScript/index.md`],
  ["foundation", "TypeScript", `${CONTENT_BASE}lesson05-TypeScript/index.md`],
  ["foundation", "浏览器与 Web API", `${CONTENT_BASE}lesson06-浏览器与WebAPI/index.md`],
  ["foundation", "算法与计算机基础", `${CONTENT_BASE}lesson07-算法与计算机基础/index.md`],
  ["foundation", "Git 与工程协作", `${CONTENT_BASE}lesson08-Git与工程协作/index.md`],
  ["foundation", "模块与包管理", `${CONTENT_BASE}lesson09-模块与包管理/index.md`],
  ["foundation", "前端框架", `${CONTENT_BASE}lesson10-前端框架/index.md`],
  ["advanced", "前端工程化", `${CONTENT_BASE}lesson11-前端工程化/index.md`],
  ["advanced", "构建工具与编译", `${CONTENT_BASE}lesson12-构建工具与编译/index.md`],
  ["advanced", "测试与质量保障", `${CONTENT_BASE}lesson13-测试与质量保障/index.md`],
  ["advanced", "状态管理与数据流", `${CONTENT_BASE}lesson14-状态管理与数据流/index.md`],
  ["advanced", "Web 性能", `${CONTENT_BASE}lesson15-Web性能/index.md`],
  ["advanced", "Web 安全与身份", `${CONTENT_BASE}lesson16-Web安全与身份/index.md`],
  ["advanced", "可访问性、国际化与设计系统", `${CONTENT_BASE}lesson17-可访问性国际化与设计系统/index.md`],
  ["advanced", "Node.js", `${CONTENT_BASE}lesson18-Node.js/index.md`],
  ["advanced", "API 设计与后端基础", `${CONTENT_BASE}lesson19-API设计与后端基础/index.md`],
  ["advanced", "数据库与缓存", `${CONTENT_BASE}lesson20-数据库与缓存/index.md`],
  ["advanced", "数据可视化", `${CONTENT_BASE}lesson21-数据可视化/index.md`],
  ["advanced", "图形、3D 与音视频", `${CONTENT_BASE}lesson22-图形3D与音视频/index.md`],
  ["advanced", "跨端与桌面应用", `${CONTENT_BASE}lesson23-跨端与桌面应用/index.md`],
  ["advanced", "DevOps、云与可观测性", `${CONTENT_BASE}lesson24-DevOps云与可观测性/index.md`],
  ["deep", "前端架构与大型应用", `${CONTENT_BASE}lesson25-前端架构与大型应用/index.md`],
  ["deep", "系统设计与分布式系统", `${CONTENT_BASE}lesson26-系统设计与分布式系统/index.md`],
  ["deep", "Rust、WASM 与高性能计算", `${CONTENT_BASE}lesson27-Rust-WASM与高性能计算/index.md`],
  ["deep", "Python 与自动化", `${CONTENT_BASE}lesson28-Python与自动化/index.md`],
  ["deep", "AI 应用工程", `${CONTENT_BASE}lesson29-AI应用工程/index.md`],
  ["deep", "RAG", `${CONTENT_BASE}lesson30-RAG/index.md`],
  ["deep", "Agent 工程", `${CONTENT_BASE}lesson31-Agent工程/index.md`],
  ["deep", "前沿 Web 与未来计算", `${CONTENT_BASE}lesson32-前沿Web与未来计算/index.md`],
];

const LEVELS = {
  foundation: { name: "基础", color: "var(--foundation)", summary: "建立 Web、编程与计算机系统的共同语言" },
  advanced: { name: "进阶", color: "var(--advanced)", summary: "处理真实项目中的工程、协作与复杂状态" },
  deep: { name: "深入", color: "var(--deep)", summary: "理解运行机制、系统边界与架构权衡" },
};

const LEVEL_BY_NAME = Object.fromEntries(Object.entries(LEVELS).map(([key, value]) => [value.name, key]));

const DOMAIN_META = {
  "HTML 与 CSS": ["标记、布局、样式与 Web 平台", "#4f8cff"],
  "JavaScript 与 TypeScript": ["语言、类型系统与运行时", "#f0bd36"],
  "浏览器与网络": ["渲染、协议、存储与 Web API", "#39b9b0"],
  "算法与计算机基础": ["复杂度、数据结构、内存与操作系统", "#7992a8"],
  "框架与状态管理": ["React、Vue、编译与状态模型", "#9b77ee"],
  "工程化与质量": ["构建、测试、规范与研发效能", "#eb6f84"],
  "性能与安全": ["体验指标、攻防与可靠性", "#e15c4f"],
  "可访问性与用户体验": ["无障碍、国际化与设计协作", "#54a86b"],
  "Node.js 与后端": ["服务端 JavaScript 与分布式服务", "#4ea86e"],
  "数据库与 API": ["数据建模、查询与接口设计", "#cf70a9"],
  "DevOps 与云": ["交付、容器、云平台与可观测性", "#4b9fdd"],
  "跨端与桌面": ["移动端、小程序、桌面与多端复用", "#df8552"],
  "图形、音视频与可视化": ["Canvas、GPU、媒体与实时互动", "#55b4d3"],
  "架构与团队": ["系统设计、技术决策与工程组织", "#7c8ba1"],
  "AI 工程": ["模型接入、智能体与 AI 原生产品", "#bf6fe3"],
  "前沿与未来": ["新标准、新平台与技术趋势", "#d6c842"],
};

const state = { questions: [], level: "all", domain: "all", query: "", done: new Set(), dialogQuestion: null };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function escapeHTML(value) {
  return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function inlineMarkdown(value) {
  return escapeHTML(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function stableId(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `q-${(hash >>> 0).toString(36)}`;
}

function readFrontmatter(markdown) {
  const frontmatter = {};
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!match) return frontmatter;
  match[1].split(/\r?\n/).forEach((line) => {
    const field = line.match(/^([^:]+):\s*(.*)$/);
    if (field) frontmatter[field[1].trim()] = field[2].trim();
  });
  return frontmatter;
}

function parseDocumentMap(markdown) {
  const documents = [];
  let inDocumentMap = false;
  markdown.split(/\r?\n/).forEach((rawLine) => {
    const line = rawLine.trim();
    if (line.startsWith("## ")) {
      inDocumentMap = line.slice(3).trim() === "文档地图";
      return;
    }
    if (!inDocumentMap) return;
    const match = line.match(/^\d+\.\s+\[([^\]]+)\]\(([^)]+)\)[：:]\s*(.+)$/);
    if (match) documents.push({ title: match[1], path: match[2], description: match[3] });
  });
  return documents;
}

function parseKnowledgeMarkdown(markdown, metadata) {
  const frontmatter = readFrontmatter(markdown);
  const sections = markdown.split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("## "))
    .map((line) => line.slice(3).trim())
    .filter((heading) => !["相关知识", "参考资料"].includes(heading));
  const item = {
    level: metadata.level,
    domain: metadata.domain,
    title: frontmatter.title || metadata.title,
    points: [frontmatter.description || metadata.description, ...sections],
    path: metadata.path,
    searchText: markdown,
  };
  item.id = stableId(`${item.level}:${item.domain}:${item.title}`);
  return item;
}

function parseMarkdown(markdown, fallbackLevel) {
  const questions = [];
  const frontmatter = readFrontmatter(markdown);
  const fixedDomain = frontmatter.domain || null;
  let domain = fixedDomain || "未分类";
  let level = fallbackLevel;
  let current = null;
  let inFrontmatter = false;

  if (frontmatter.status === "outline") {
    let inDocumentMap = false;
    markdown.split(/\r?\n/).forEach((rawLine) => {
      const line = rawLine.trim();
      if (line.startsWith("## ")) {
        inDocumentMap = line.slice(3).trim() === "文档地图";
        return;
      }
      if (!inDocumentMap) return;
      const match = line.match(/^\d+\.\s+\[([^\]]+)\]\(([^)]+)\)[：:]\s*(.+)$/);
      if (!match) return;
      const item = {
        level: frontmatter.stage || fallbackLevel,
        domain,
        title: match[1],
        points: [match[3]],
        path: match[2],
      };
      item.id = stableId(`${item.level}:${domain}:${item.title}`);
      questions.push(item);
    });
    return questions;
  }

  const flush = () => {
    if (!current) return;
    current.id = stableId(`${current.level}:${domain}:${current.title}`);
    questions.push(current);
    current = null;
  };

  markdown.split(/\r?\n/).forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (index === 0 && line === "---") { inFrontmatter = true; return; }
    if (inFrontmatter) { if (line === "---") inFrontmatter = false; return; }
    if (line.startsWith("## ")) {
      flush();
      const heading = line.slice(3).trim();
      if (fixedDomain && LEVEL_BY_NAME[heading]) level = LEVEL_BY_NAME[heading];
      else domain = heading;
      return;
    }
    if (line.startsWith("### ")) { flush(); current = { level, domain, title: line.slice(4).trim(), points: [] }; return; }
    if (current && /^[-*]\s+/.test(line)) current.points.push(line.replace(/^[-*]\s+/, ""));
  });
  flush();
  return questions;
}

async function loadCourse([level, , path]) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`无法读取 ${path}`);
  const markdown = await response.text();
  const frontmatter = readFrontmatter(markdown);
  const documents = parseDocumentMap(markdown);

  if (frontmatter.status === "complete" && documents.length) {
    return Promise.all(documents.map(async (document) => {
      const documentUrl = new URL(document.path, new URL(path, location.href));
      const documentResponse = await fetch(documentUrl);
      if (!documentResponse.ok) throw new Error(`无法读取 ${documentUrl.pathname}`);
      return parseKnowledgeMarkdown(await documentResponse.text(), {
        ...document,
        level: frontmatter.stage || level,
        domain: frontmatter.domain || "未分类",
        path: documentUrl.pathname,
      });
    }));
  }

  return parseMarkdown(markdown, level);
}

async function loadContent() {
  const results = await Promise.all(CONTENT_FILES.map(loadCourse));
  state.questions = results.flat();
  const validIds = new Set(state.questions.map((question) => question.id));
  state.done = new Set([...state.done].filter((id) => validIds.has(id)));
  localStorage.setItem("fi100-progress", JSON.stringify([...state.done]));
  updateStats();
  buildDomainFilter();
  buildAtlas();
  renderQuestions();
}

function filteredQuestions() {
  const needle = state.query.trim().toLocaleLowerCase("zh-CN");
  return state.questions.filter((question) => {
    if (state.level !== "all" && question.level !== state.level) return false;
    if (state.domain !== "all" && question.domain !== state.domain) return false;
    if (!needle) return true;
    return [question.title, question.domain, ...question.points, question.searchText || ""].join(" ").toLocaleLowerCase("zh-CN").includes(needle);
  });
}

function updateStats() {
  const domains = new Set(state.questions.map((item) => item.domain));
  const percent = state.questions.length ? Math.round((state.done.size / state.questions.length) * 100) : 0;
  $("#stat-questions").textContent = state.questions.length;
  $("#stat-domains").textContent = domains.size;
  $("#stat-progress").textContent = `${percent}%`;
  $("#done-count").textContent = state.done.size;
  $("#total-count").textContent = state.questions.length;
  $("#progress-bar").style.width = `${percent}%`;
}

function buildDomainFilter() {
  const domains = [...new Set(state.questions.map((item) => item.domain))];
  $("#domain-filter").innerHTML = ["all", ...domains].map((domain) =>
    `<button type="button" data-domain="${escapeHTML(domain)}" class="${domain === state.domain ? "active" : ""}">${domain === "all" ? "全部领域" : escapeHTML(domain)}</button>`
  ).join("");
}

function renderQuestions() {
  const questions = filteredQuestions();
  $("#result-count").textContent = questions.length;
  if (!questions.length) {
    $("#question-list").innerHTML = `<div class="empty-state"><b>没有找到匹配的知识点</b><span>换个关键词或清除筛选后再试。</span></div>`;
    return;
  }

  const groups = new Map();
  questions.forEach((question) => {
    if (!groups.has(question.domain)) groups.set(question.domain, []);
    groups.get(question.domain).push(question);
  });

  $("#question-list").innerHTML = [...groups.entries()].map(([domain, items]) => `
    <section class="question-group">
      <header class="group-heading">
        <h3>${escapeHTML(domain)}</h3>
        <p>${items.length} TOPICS · ${escapeHTML(DOMAIN_META[domain]?.[0] || "知识主题")}</p>
      </header>
      <div class="group-items">
        ${items.map((question) => `
          <details class="question-card" data-id="${question.id}" style="--level-color:${LEVELS[question.level].color}">
            <summary>
              <button class="review-check ${state.done.has(question.id) ? "done" : ""}" type="button" data-review="${question.id}" aria-label="${state.done.has(question.id) ? "取消已复习" : "标记已复习"}"></button>
              <span class="question-title">${escapeHTML(question.title)}</span>
              <span class="question-meta"><span class="level-pill">${LEVELS[question.level].name}</span><span class="chevron">＋</span></span>
            </summary>
            <ul class="question-points">${question.points.map((point) => `<li>${inlineMarkdown(point)}</li>`).join("")}</ul>
          </details>`).join("")}
      </div>
    </section>`).join("");
}

function selectLevel(level, scroll = false) {
  state.level = level;
  $$("#level-tabs button").forEach((button) => {
    const active = button.dataset.level === level;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  $$(".orbit").forEach((orbit) => orbit.classList.toggle("active", orbit.dataset.level === level));
  renderQuestions();
  if (scroll) $("#library").scrollIntoView({ behavior: "smooth" });
}

function selectDomain(domain, scroll = false) {
  state.domain = domain;
  $$("#domain-filter button").forEach((button) => button.classList.toggle("active", button.dataset.domain === domain));
  $$(".atlas-node").forEach((node) => node.classList.toggle("active", node.dataset.domain === domain));
  renderQuestions();
  updateAtlasDetail(domain);
  if (scroll) $("#library").scrollIntoView({ behavior: "smooth" });
}

function toggleDone(id) {
  if (state.done.has(id)) state.done.delete(id); else state.done.add(id);
  localStorage.setItem("fi100-progress", JSON.stringify([...state.done]));
  updateStats();
  const button = $(`[data-review="${id}"]`);
  if (button) {
    button.classList.toggle("done", state.done.has(id));
    button.setAttribute("aria-label", state.done.has(id) ? "取消已复习" : "标记已复习");
  }
}

function buildAtlas() {
  const canvas = $("#atlas-canvas");
  const domains = [...new Set(state.questions.map((item) => item.domain))];
  canvas.innerHTML = `<button class="atlas-core" type="button">WEB<br />CORE</button>`;
  const orbitLevels = Object.keys(LEVELS);
  orbitLevels.slice().reverse().forEach((level, reverseIndex) => {
    const index = orbitLevels.length - reverseIndex - 1;
    const orbit = document.createElement("button");
    orbit.type = "button";
    orbit.className = "orbit";
    orbit.dataset.level = level;
    orbit.style.setProperty("--orbit-color", LEVELS[level].color);
    orbit.innerHTML = `<span class="orbit-label">${index + 1} · ${LEVELS[level].name}</span>`;
    orbit.addEventListener("click", () => selectLevel(level, true));
    canvas.append(orbit);
  });
  domains.forEach((domain) => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = "atlas-node";
    node.dataset.domain = domain;
    node.setAttribute("aria-label", domain);
    node.style.setProperty("--node-color", DOMAIN_META[domain]?.[1] || "#fff");
    node.addEventListener("click", () => selectDomain(domain));
    canvas.append(node);
  });
  $(".atlas-core", canvas).addEventListener("click", () => { selectLevel("all"); selectDomain("all"); updateAtlasDetail("all"); });
  positionAtlas();
}

function positionAtlas() {
  const canvas = $("#atlas-canvas");
  if (!canvas) return;
  const box = canvas.getBoundingClientRect();
  const diameter = Math.min(box.width, box.height) * .87;
  const orbits = $$(".orbit", canvas).reverse();
  orbits.forEach((orbit, index) => {
    const size = diameter * (.25 + index * .1875);
    orbit.style.width = `${size}px`;
    orbit.style.height = `${size}px`;
  });
  const nodes = $$(".atlas-node", canvas);
  nodes.forEach((node, index) => {
    const angle = (-90 + index * (360 / nodes.length)) * Math.PI / 180;
    const band = 0.27 + (index % 4) * .065;
    const radius = diameter * band;
    node.style.left = `${box.width / 2 + Math.cos(angle) * radius - 5}px`;
    node.style.top = `${box.height / 2 + Math.sin(angle) * radius - 5}px`;
  });
}

function updateAtlasDetail(domain) {
  const meta = domain === "all" ? ["前端全域知识", "从浏览器中的一行代码出发，逐步连接产品、服务、基础设施与智能系统。"] : [domain, DOMAIN_META[domain]?.[0] || "知识领域"];
  $("#atlas-detail .atlas-code").textContent = domain === "all" ? "MAP / ALL" : `DOMAIN / ${domain}`;
  $("#atlas-detail h3").textContent = meta[0];
  $("#atlas-detail p").textContent = meta[1];
}

function showRandomQuestion() {
  const pool = filteredQuestions().length ? filteredQuestions() : state.questions;
  if (!pool.length) return;
  const question = pool[Math.floor(Math.random() * pool.length)];
  state.dialogQuestion = question;
  $("#dialog-meta").textContent = `${LEVELS[question.level].name} · ${question.domain}`;
  $("#dialog-question").textContent = question.title;
  $("#dialog-points").innerHTML = question.points.map((point) => `<li>${inlineMarkdown(point)}</li>`).join("");
  $("#dialog-points").hidden = true;
  $("#reveal-answer").hidden = false;
  $("#dialog-done").textContent = state.done.has(question.id) ? "取消已复习" : "标记已复习";
  const dialog = $("#interview-dialog");
  if (!dialog.open) dialog.showModal();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function initializeEvents() {
  $("#level-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-level]");
    if (button) selectLevel(button.dataset.level);
  });
  $("#domain-filter").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-domain]");
    if (button) selectDomain(button.dataset.domain);
  });
  $("#question-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-review]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    toggleDone(button.dataset.review);
  });
  $("#search-input").addEventListener("input", (event) => { state.query = event.target.value; renderQuestions(); });
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#search-input").focus(); }
  });
  $("#expand-all").addEventListener("click", (event) => {
    const cards = $$(".question-card");
    const shouldOpen = cards.some((card) => !card.open);
    cards.forEach((card) => { card.open = shouldOpen; });
    event.currentTarget.textContent = shouldOpen ? "收起全部" : "展开全部";
  });
  $("#clear-progress").addEventListener("click", () => {
    if (!state.done.size || !window.confirm("确定清空本地保存的全部复习进度吗？")) return;
    state.done.clear();
    localStorage.removeItem("fi100-progress");
    updateStats(); renderQuestions(); showToast("复习进度已重置");
  });
  ["#random-button", "#random-hero"].forEach((selector) => $(selector).addEventListener("click", showRandomQuestion));
  $("#reveal-answer").addEventListener("click", (event) => { $("#dialog-points").hidden = false; event.currentTarget.hidden = true; });
  $("#dialog-next").addEventListener("click", showRandomQuestion);
  $("#dialog-done").addEventListener("click", (event) => {
    if (!state.dialogQuestion) return;
    toggleDone(state.dialogQuestion.id);
    event.currentTarget.textContent = state.done.has(state.dialogQuestion.id) ? "取消已复习" : "标记已复习";
    showToast(state.done.has(state.dialogQuestion.id) ? "已加入复习进度" : "已取消标记");
  });
  $("#atlas-view").addEventListener("click", () => $("#library").scrollIntoView({ behavior: "smooth" }));
  $("#theme-toggle").addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("fi100-theme", theme);
  });
  window.addEventListener("resize", positionAtlas);
}

function initializePreferences() {
  try { state.done = new Set(JSON.parse(localStorage.getItem("fi100-progress") || "[]")); } catch { state.done = new Set(); }
  const savedTheme = localStorage.getItem("fi100-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  else if (matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.dataset.theme = "dark";
}

initializePreferences();
initializeEvents();
loadContent().catch((error) => {
  console.error(error);
  $("#question-list").innerHTML = `<div class="error-state"><b>知识集加载失败</b><span>请通过本地服务器或 GitHub Pages 访问本站。</span></div>`;
});
