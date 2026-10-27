const nextLifeLocales = ["tr", "en"];
const storedNextLifeLocale = window.localStorage.getItem("nextlife.locale");
let nextLifeLocale = nextLifeLocales.includes(storedNextLifeLocale)
  ? storedNextLifeLocale
  : "tr";

const nextLifeCommonEnglish = {
  "Açık Kaynak Uygulama Template'leri": "Open Source Application Templates",
  "NextLife markası altında kullanılan açık kaynak altyapılar için ortak, responsive ve ürün bağımsız arayüz önizlemeleri.": "Shared, responsive and product-independent interface previews for open-source infrastructure used under the NextLife brand.",
  "NextMessage'i aç": "Open NextMessage",
  "Açık kaynak altyapı": "Open-source infrastructure",
  "Platform yöneticisi": "Platform administrator",
  "Operasyon görünümü": "Operations overview",
  "Güncel sistem kayıtları": "Current system records",
  "Sistem aktif": "System active",
  "Son hareketler": "Recent activity",
  "Servis ve kullanıcı olayları": "Service and user events",
  "İşlem tamamlandı": "Operation completed"
};

const nextLifeEnglishModules = {
  nextsearch: {
    providerNote: "Search, indexing and query engine",
    eyebrow: "Enterprise search",
    title: "Search and Index Management",
    description: "Centrally index and search content across NextLife applications while monitoring query performance.",
    action: "New index",
    nav: ["Overview", "Indexes", "Search Analytics", "Dictionaries", "Connections"],
    metrics: [["Total documents", "2.4 M", "Today +18,420"], ["Indexes", "28", "26 healthy"], ["Avg. query", "42 ms", "Target < 100 ms"], ["Success rate", "99.8%", "Last 24 hours"]],
    columns: ["Index", "Documents", "Size", "Status"],
    rows: [["nextdocs-files", "842,391", "18.6 GB", "Healthy"], ["nexttask-items", "1,204,582", "9.2 GB", "Healthy"], ["nextvote-results", "42,108", "860 MB", "Updating"]],
    activities: [["New index completed", "nextdocs-files-v4, 8 minutes ago"], ["Dictionary updated", "Academic terms, 32 minutes ago"], ["Replica check", "All shards are balanced"]]
  },
  nextlog: {
    providerNote: "Centralized log and audit indexes",
    eyebrow: "Audit and observability",
    title: "Log and Audit Center",
    description: "Review technical logs, user activity and security events from NextLife modules in one place.",
    action: "Open live stream",
    nav: ["Overview", "Live Logs", "Audit Records", "Alert Rules", "Retention"],
    metrics: [["Events today", "1.8 M", "21 per second"], ["Critical alerts", "3", "Review required"], ["Warnings", "48", "Last 24 hours"], ["Retention", "90 days", "Policy active"]],
    columns: ["Time", "Service", "Event", "Status"],
    rows: [["10:42:18", "NextID", "LOGIN_SUCCESS", "Successful"], ["10:41:52", "NextApproval", "FLOW_COMPLETED", "Successful"], ["10:40:07", "NextDocs", "STORAGE_RETRY", "Warning"]],
    activities: [["Critical alert created", "Authentication error threshold"], ["Audit archive completed", "May 2026 period"], ["New rule enabled", "Administrator role change"]]
  },
  nextflow: {
    providerNote: "BPMN and process execution engine",
    eyebrow: "Process automation",
    title: "Process Design and Monitoring",
    description: "Model institutional processes, monitor running instances and manage bottlenecks.",
    action: "New process",
    nav: ["Overview", "Processes", "Running Instances", "Tasks", "BPMN Models"],
    metrics: [["Active processes", "34", "12 different models"], ["Running instances", "286", "Today +47"], ["Pending tasks", "73", "9 overdue"], ["Avg. completion", "2.4 days", "12% improvement"]],
    columns: ["Process", "Instances", "Owner", "Status"],
    rows: [["Purchase Request", "68", "Administrative Affairs", "Running"], ["Leave Process", "124", "Human Resources", "Running"], ["Document Review", "32", "General Secretariat", "Waiting"]],
    activities: [["Process published", "Academic leave v3"], ["Bottleneck detected", "Purchase final approval step"], ["Timer executed", "Overdue task reminders"]]
  },
  nextapproval: {
    providerNote: "Approval and decision workflow engine",
    eyebrow: "Enterprise approval",
    title: "Approval Processes",
    description: "Centrally monitor pending approvals, decision times and department workloads.",
    action: "Approval template",
    nav: ["Overview", "Pending", "Completed", "Templates", "Delegation"],
    metrics: [["Pending approvals", "42", "8 high priority"], ["Completed today", "96", "91% within SLA"], ["Avg. decision", "4.8 hours", "8% faster than last month"], ["Delegations", "6", "Active records"]],
    columns: ["Request", "Requester", "Step", "Status"],
    rows: [["2026-184 Purchase", "Ayşe Yılmaz", "Final approval", "Waiting"], ["2026-091 Leave", "Mehmet Kaya", "Department manager", "Waiting"], ["2026-044 Assignment", "Selin Ak", "Rectorate", "Completed"]],
    activities: [["New approval request", "2026-184 purchase"], ["Delegation started", "June 15-22"], ["SLA warning", "3 records within the last 2 hours"]]
  },
  nextview: {
    providerNote: "Analytics and dashboard infrastructure",
    eyebrow: "Enterprise analytics",
    title: "Dashboard and Report Center",
    description: "Monitor, report and securely share academic and administrative data through dashboards.",
    action: "New dashboard",
    nav: ["Overview", "Dashboards", "Charts", "Datasets", "Shares"],
    metrics: [["Dashboards", "46", "18 active shares"], ["Monthly views", "28.4 K", "16% growth"], ["Datasets", "82", "76 current"], ["Scheduled reports", "14", "Next at 08:00"]],
    columns: ["Dashboard", "Owner", "Views", "Status"],
    rows: [["Student Success Analysis", "Student Affairs", "8,420", "Published"], ["Budget Performance", "Strategy Office", "4,218", "Published"], ["Research Performance", "BAP", "2,106", "Draft"]],
    activities: [["Report delivered", "Weekly management summary"], ["Dataset refreshed", "Student term records"], ["Dashboard shared", "Budget performance"]]
  },
  nextdocs: {
    providerNote: "S3-compatible object storage",
    eyebrow: "Documents and content",
    title: "Enterprise Document Center",
    description: "Securely store, version and share documents while managing access policies.",
    action: "Upload document",
    nav: ["Overview", "My Files", "Shared", "Archive", "Access Policies"],
    metrics: [["Total documents", "842 K", "18.6 GB"], ["Added this month", "12,408", "9% increase"], ["Shared", "3,241", "312 external users"], ["Storage", "38%", "48 GB free"]],
    columns: ["Document", "Owner", "Size", "Status"],
    rows: [["2026 Strategic Plan.pdf", "Strategy Office", "8.4 MB", "Current"], ["Academic Calendar.xlsx", "Student Affairs", "2.1 MB", "Shared"], ["Senate Decisions.zip", "General Secretariat", "148 MB", "Archived"]],
    activities: [["Document shared", "2026 Strategic Plan"], ["New version uploaded", "Academic Calendar v5"], ["Archive policy executed", "2024 decisions"]]
  },
  nextai: {
    providerNote: "Local large language model runtime",
    eyebrow: "AI services",
    title: "Model and Assistant Center",
    description: "Manage local AI models, NextLife assistants and secure enterprise usage policies.",
    action: "New assistant",
    nav: ["Overview", "Models", "Assistants", "Request History", "Policies"],
    metrics: [["Active models", "3", "2 models ready"], ["Requests today", "8,492", "Avg. 1.8 sec"], ["Assistants", "12", "8 in production"], ["Token usage", "18.2 M", "42% monthly quota"]],
    columns: ["Model / Assistant", "Type", "Requests", "Status"],
    rows: [["llama3.2", "Local model", "4,218", "Ready"], ["Document Assistant", "RAG assistant", "2,105", "Active"], ["Regulation Assistant", "Enterprise assistant", "1,242", "Testing"]],
    activities: [["Model downloaded", "llama3.2:latest"], ["Knowledge base updated", "YÖK regulations"], ["Security filter executed", "12 requests reviewed"]]
  },
  nextdata: {
    providerNote: "Data integration and pipeline infrastructure",
    eyebrow: "Data platform",
    title: "Data Flow and Pipeline Center",
    description: "Connect enterprise data sources, schedule workflows and monitor data quality.",
    action: "New pipeline",
    nav: ["Overview", "Pipelines", "Sources", "Flows", "Data Quality"],
    metrics: [["Active pipelines", "24", "23 successful"], ["Daily records", "12.8 M", "From 46 sources"], ["Success rate", "99.2%", "Last 7 days"], ["Quality score", "94/100", "+3 points"]],
    columns: ["Pipeline", "Source", "Last run", "Status"],
    rows: [["Student Synchronization", "SIS", "10:30", "Successful"], ["Personnel Update", "HRIS", "10:15", "Successful"], ["Research Data", "BAP", "09:45", "Warning"]],
    activities: [["Pipeline completed", "Student synchronization"], ["Schema changed", "2 fields added to personnel source"], ["Quality warning", "Missing research data records"]]
  },
  nextdeveloper: {
    providerNote: "Developer portal and software catalog",
    eyebrow: "Platform engineering",
    title: "Developer Portal",
    description: "Manage the NextLife service catalog, APIs, deployments and developer templates in one place.",
    action: "Create service",
    nav: ["Overview", "Service Catalog", "APIs", "Templates", "Documentation"],
    metrics: [["Services", "28", "24 in production"], ["APIs", "64", "58 documented"], ["Teams", "9", "42 developers"], ["Deployments", "116", "This month"]],
    columns: ["Component", "Owner", "Lifecycle", "Status"],
    rows: [["nextid-core", "Platform", "Production", "Healthy"], ["nextapproval-core", "Workflow", "Production", "Healthy"], ["nextmessage-service", "Communication", "Experimental", "Planned"]],
    activities: [["New service registered", "NextMessage added"], ["API documentation updated", "NextID Admin API"], ["Deployment completed", "NextSearch v3.7"]]
  }
};

function rememberText(element) {
  if (element && !element.dataset.trText) element.dataset.trText = element.textContent;
}

function setText(element, value) {
  if (!element) return;
  rememberText(element);
  element.textContent = nextLifeLocale === "en" ? value : element.dataset.trText;
}

function setList(selector, values) {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (values[index] !== undefined) setText(element, values[index]);
  });
}

function setNavigation(values) {
  document.querySelectorAll(".template-nav button").forEach((button, index) => {
    if (values[index] === undefined) return;
    const textNode = Array.from(button.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
    if (!textNode) return;
    if (!button.dataset.trLabel) button.dataset.trLabel = textNode.textContent.trim();
    textNode.textContent = nextLifeLocale === "en"
      ? values[index]
      : button.dataset.trLabel;
  });
}

function translateCommonText() {
  document.querySelectorAll("h1, h2, p, strong, small, span, a, button, .template-toast").forEach(element => {
    const original = element.dataset.trText || element.textContent.trim();
    if (!nextLifeCommonEnglish[original]) return;
    if (!element.dataset.trText) element.dataset.trText = original;
    element.textContent = nextLifeLocale === "en"
      ? nextLifeCommonEnglish[original]
      : element.dataset.trText;
  });
}

function translateHub() {
  translateCommonText();
  document.querySelectorAll(".module-card small").forEach(element => {
    rememberText(element);
    if (nextLifeLocale === "en") {
      element.textContent = element.textContent.replace(
        "tabanlı NextLife template'i",
        "based NextLife template"
      );
    } else {
      element.textContent = element.dataset.trText;
    }
  });
}

function translateModule(moduleKey) {
  const translation = nextLifeEnglishModules[moduleKey];
  if (!translation) return;

  translateCommonText();
  setText(document.querySelector(".provider-card small"), translation.providerNote);
  setText(document.querySelector(".template-eyebrow"), translation.eyebrow);
  setText(document.querySelector(".template-heading h1"), translation.title);
  setText(document.querySelector(".template-heading p"), translation.description);
  setText(document.getElementById("templateAction"), translation.action);
  setNavigation(translation.nav);

  const metrics = document.querySelectorAll(".template-metric");
  metrics.forEach((metric, index) => {
    const values = translation.metrics[index];
    if (!values) return;
    setText(metric.querySelector("span"), values[0]);
    setText(metric.querySelector("strong"), values[1]);
    setText(metric.querySelector("small"), values[2]);
  });

  setList(".template-table th", translation.columns);
  document.querySelectorAll(".template-table tbody tr").forEach((row, rowIndex) => {
    const values = translation.rows[rowIndex];
    if (!values) return;
    row.querySelectorAll("td").forEach((cell, cellIndex) => {
      const target = cell.querySelector("strong, .state") || cell;
      setText(target, values[cellIndex]);
    });
  });

  document.querySelectorAll(".activity").forEach((activity, index) => {
    const values = translation.activities[index];
    if (!values) return;
    setText(activity.querySelector("strong"), values[0]);
    setText(activity.querySelector("small"), values[1]);
  });

  const search = document.getElementById("templateSearch");
  if (!search.dataset.trPlaceholder) search.dataset.trPlaceholder = search.placeholder;
  const moduleName = document.querySelector(".template-brand strong")?.textContent || "NextLife";
  search.placeholder = nextLifeLocale === "en"
    ? `Search in ${moduleName}`
    : search.dataset.trPlaceholder;
  search.setAttribute("aria-label", nextLifeLocale === "en"
    ? `Search in ${moduleName}`
    : `${moduleName} içinde ara`);

  const navigation = document.querySelector(".template-nav");
  if (navigation) navigation.setAttribute("aria-label", nextLifeLocale === "en"
    ? `${moduleName} menu`
    : `${moduleName} menüsü`);

  const menuButton = document.getElementById("templateMenu");
  if (menuButton) menuButton.setAttribute("aria-label", nextLifeLocale === "en"
    ? "Open menu"
    : "Menüyü aç");
}

function addLanguageControl() {
  const container = document.querySelector(".template-topbar") || document.querySelector(".template-content");
  if (!container || document.querySelector(".language-control")) return;

  const label = document.createElement("label");
  label.className = "language-control";
  label.innerHTML = `
    <span>${nextLifeLocale === "tr" ? "Dil" : "Language"}</span>
    <select aria-label="${nextLifeLocale === "tr" ? "Dil" : "Language"}">
      <option value="tr">TR</option>
      <option value="en">EN</option>
    </select>`;
  label.querySelector("select").value = nextLifeLocale;
  label.querySelector("select").addEventListener("change", event => {
    nextLifeLocale = event.target.value;
    window.localStorage.setItem("nextlife.locale", nextLifeLocale);
    applyNextLifeLocale();
  });

  if (container.classList.contains("template-topbar")) {
    const user = container.querySelector(".template-user");
    container.insertBefore(label, user);
  } else {
    label.classList.add("hub-language-control");
    container.prepend(label);
  }
}

function applyNextLifeLocale() {
  document.documentElement.lang = nextLifeLocale;
  const moduleKey = document.body.dataset.module;
  if (moduleKey === "hub") translateHub();
  else translateModule(moduleKey);

  const label = document.querySelector(".language-control span");
  const select = document.querySelector(".language-control select");
  if (label) label.textContent = nextLifeLocale === "tr" ? "Dil" : "Language";
  if (select) {
    select.value = nextLifeLocale;
    select.setAttribute("aria-label", nextLifeLocale === "tr" ? "Dil" : "Language");
  }
  if (window.refreshHubRuntime) window.refreshHubRuntime();
  if (window.refreshModuleRuntime) window.refreshModuleRuntime();
}

addLanguageControl();
applyNextLifeLocale();
