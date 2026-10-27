const modules = {
  nextsearch: {
    name: "NextSearch",
    short: "NS",
    color: "#2563eb",
    provider: "OpenSearch",
    providerNote: "Arama, indeksleme ve sorgu motoru",
    eyebrow: "Kurumsal arama",
    title: "Arama ve İndeks Yönetimi",
    description: "NextLife uygulamalarındaki içerikleri merkezi olarak indeksleyin, arayın ve sorgu performansını izleyin.",
    action: "Yeni indeks",
    nav: ["Genel Bakış", "İndeksler", "Arama Analizi", "Sözlükler", "Bağlantılar"],
    metrics: [["Toplam belge", "2,4 Mn", "Bugün +18.420"], ["İndeks", "28", "26 sağlıklı"], ["Ort. sorgu", "42 ms", "Hedef < 100 ms"], ["Başarı oranı", "%99,8", "Son 24 saat"]],
    columns: ["İndeks", "Belge", "Boyut", "Durum"],
    rows: [["nextdocs-files", "842.391", "18,6 GB", "Sağlıklı"], ["nexttask-items", "1.204.582", "9,2 GB", "Sağlıklı"], ["nextvote-results", "42.108", "860 MB", "Güncelleniyor"]],
    activities: [["Yeni indeks tamamlandı", "nextdocs-files-v4, 8 dakika önce"], ["Sözlük güncellendi", "Akademik terimler, 32 dakika önce"], ["Replika kontrolü", "Tüm shard'lar dengeli"]]
  },
  nextlog: {
    name: "NextLog",
    short: "NL",
    color: "#dc2626",
    provider: "OpenSearch",
    providerNote: "Merkezi log ve denetim indeksleri",
    eyebrow: "Denetim ve gözlemleme",
    title: "Log ve Audit Merkezi",
    description: "NextLife modüllerindeki teknik logları, kullanıcı hareketlerini ve güvenlik olaylarını tek ekranda inceleyin.",
    action: "Canlı akışı aç",
    nav: ["Genel Bakış", "Canlı Loglar", "Audit Kayıtları", "Alarm Kuralları", "Saklama"],
    metrics: [["Bugünkü olay", "1,8 Mn", "Saniyede 21"], ["Kritik alarm", "3", "İnceleme gerekli"], ["Uyarı", "48", "Son 24 saat"], ["Saklama", "90 gün", "Politika aktif"]],
    columns: ["Zaman", "Servis", "Olay", "Durum"],
    rows: [["10:42:18", "NextID", "LOGIN_SUCCESS", "Başarılı"], ["10:41:52", "NextApproval", "FLOW_COMPLETED", "Başarılı"], ["10:40:07", "NextDocs", "STORAGE_RETRY", "Uyarı"]],
    activities: [["Kritik alarm üretildi", "Kimlik doğrulama hata eşiği"], ["Audit arşivi tamamlandı", "Mayıs 2026 dönemi"], ["Yeni kural etkin", "Yönetici rol değişikliği"]]
  },
  nextflow: {
    name: "NextFlow",
    short: "NF",
    color: "#7c3aed",
    provider: "Flowable",
    providerNote: "BPMN ve süreç yürütme motoru",
    eyebrow: "Süreç otomasyonu",
    title: "Süreç Tasarım ve İzleme",
    description: "Kurumsal süreçleri modelleyin, çalışan örnekleri izleyin ve darboğazları yönetin.",
    action: "Yeni süreç",
    nav: ["Genel Bakış", "Süreçler", "Çalışan Örnekler", "Görevler", "BPMN Modelleri"],
    metrics: [["Aktif süreç", "34", "12 farklı model"], ["Çalışan örnek", "286", "Bugün +47"], ["Bekleyen görev", "73", "9 gecikmiş"], ["Ort. tamamlanma", "2,4 gün", "%12 iyileşme"]],
    columns: ["Süreç", "Örnek", "Sahip", "Durum"],
    rows: [["Satın Alma Talebi", "68", "İdari Mali İşler", "Çalışıyor"], ["İzin Süreci", "124", "Personel Daire", "Çalışıyor"], ["Belge İnceleme", "32", "Genel Sekreterlik", "Bekliyor"]],
    activities: [["Süreç yayınlandı", "Akademik izin v3"], ["Darboğaz algılandı", "Satın alma son onay adımı"], ["Zamanlayıcı çalıştı", "Geciken görev hatırlatmaları"]]
  },
  nextapproval: {
    name: "NextApproval",
    short: "NA",
    color: "#9333ea",
    provider: "Flowable",
    providerNote: "Onay ve karar akışı motoru",
    eyebrow: "Kurumsal onay",
    title: "Onay Süreçleri",
    description: "Bekleyen onayları, karar sürelerini ve birim bazlı iş yükünü merkezi olarak takip edin.",
    action: "Onay şablonu",
    nav: ["Genel Bakış", "Bekleyenler", "Tamamlananlar", "Şablonlar", "Yetki Devri"],
    metrics: [["Bekleyen onay", "42", "8 yüksek öncelik"], ["Bugün tamamlanan", "96", "%91 SLA içinde"], ["Ort. karar", "4,8 saat", "Geçen aya göre -%8"], ["Yetki devri", "6", "Aktif kayıt"]],
    columns: ["Talep", "İsteyen", "Adım", "Durum"],
    rows: [["2026-184 Satın Alma", "Ayşe Yılmaz", "Son onay", "Bekliyor"], ["2026-091 İzin", "Mehmet Kaya", "Birim amiri", "Bekliyor"], ["2026-044 Görevlendirme", "Selin Ak", "Rektörlük", "Tamamlandı"]],
    activities: [["Yeni onay talebi", "2026-184 satın alma"], ["Yetki devri başladı", "15-22 Haziran tarihleri"], ["SLA uyarısı", "3 kayıt son 2 saat içinde"]]
  },
  nextview: {
    name: "NextView",
    short: "NV",
    color: "#0891b2",
    provider: "Apache Superset",
    providerNote: "Analitik ve dashboard altyapısı",
    eyebrow: "Kurumsal analitik",
    title: "Dashboard ve Rapor Merkezi",
    description: "Akademik ve idari verileri güvenli dashboard'larla izleyin, raporlayın ve paylaşın.",
    action: "Yeni dashboard",
    nav: ["Genel Bakış", "Dashboardlar", "Grafikler", "Veri Setleri", "Paylaşımlar"],
    metrics: [["Dashboard", "46", "18 aktif paylaşım"], ["Aylık görüntüleme", "28,4 B", "+%16 büyüme"], ["Veri seti", "82", "76 güncel"], ["Planlı rapor", "14", "Sonraki 08:00"]],
    columns: ["Dashboard", "Sahip", "Görüntüleme", "Durum"],
    rows: [["Öğrenci Başarı Analizi", "Öğrenci İşleri", "8.420", "Yayında"], ["Bütçe Gerçekleşme", "Strateji Daire", "4.218", "Yayında"], ["Araştırma Performansı", "BAP", "2.106", "Taslak"]],
    activities: [["Rapor gönderildi", "Haftalık yönetim özeti"], ["Veri seti yenilendi", "Öğrenci dönem kayıtları"], ["Dashboard paylaşıldı", "Bütçe gerçekleşme"]]
  },
  nextdocs: {
    name: "NextDocs",
    short: "ND",
    color: "#0284c7",
    provider: "MinIO",
    providerNote: "S3 uyumlu nesne depolama",
    eyebrow: "Belge ve içerik",
    title: "Kurumsal Belge Merkezi",
    description: "Belgeleri güvenli biçimde saklayın, sürümleyin, paylaşın ve erişim politikalarıyla yönetin.",
    action: "Belge yükle",
    nav: ["Genel Bakış", "Dosyalarım", "Paylaşılanlar", "Arşiv", "Erişim Politikaları"],
    metrics: [["Toplam belge", "842 B", "18,6 GB"], ["Bu ay eklenen", "12.408", "+%9 artış"], ["Paylaşılan", "3.241", "312 dış kullanıcı"], ["Depolama", "%38", "48 GB boş"]],
    columns: ["Belge", "Sahip", "Boyut", "Durum"],
    rows: [["2026 Stratejik Plan.pdf", "Strateji Daire", "8,4 MB", "Güncel"], ["Akademik Takvim.xlsx", "Öğrenci İşleri", "2,1 MB", "Paylaşıldı"], ["Senato Kararları.zip", "Genel Sekreterlik", "148 MB", "Arşiv"]],
    activities: [["Belge paylaşıldı", "2026 Stratejik Plan"], ["Yeni sürüm yüklendi", "Akademik Takvim v5"], ["Arşiv politikası çalıştı", "2024 yılı kararları"]]
  },
  nextai: {
    name: "NextAI",
    short: "AI",
    color: "#4f46e5",
    provider: "Ollama",
    providerNote: "Yerel büyük dil modeli çalıştırma",
    eyebrow: "Yapay zeka servisleri",
    title: "Model ve Asistan Merkezi",
    description: "Yerel yapay zeka modellerini, NextLife asistanlarını ve güvenli kurumsal kullanım politikalarını yönetin.",
    action: "Yeni asistan",
    nav: ["Genel Bakış", "Modeller", "Asistanlar", "İstek Geçmişi", "Politikalar"],
    metrics: [["Aktif model", "3", "2 model hazır"], ["Bugünkü istek", "8.492", "Ort. 1,8 sn"], ["Asistan", "12", "8 üretimde"], ["Token kullanımı", "18,2 Mn", "Aylık kota %42"]],
    columns: ["Model / Asistan", "Tür", "İstek", "Durum"],
    rows: [["llama3.2", "Yerel model", "4.218", "Hazır"], ["Belge Asistanı", "RAG asistanı", "2.105", "Aktif"], ["Mevzuat Asistanı", "Kurumsal asistan", "1.242", "Test"]],
    activities: [["Model indirildi", "llama3.2:latest"], ["Bilgi tabanı güncellendi", "YÖK mevzuatı"], ["Güvenlik filtresi çalıştı", "12 istek denetlendi"]]
  },
  nextdata: {
    name: "NextData",
    short: "DT",
    color: "#ea580c",
    provider: "Kafka / Airflow / NiFi",
    providerNote: "Veri entegrasyonu ve pipeline altyapısı",
    eyebrow: "Veri platformu",
    title: "Veri Akış ve Pipeline Merkezi",
    description: "Kurumsal veri kaynaklarını bağlayın, iş akışlarını zamanlayın ve veri kalitesini izleyin.",
    action: "Yeni pipeline",
    nav: ["Genel Bakış", "Pipeline'lar", "Kaynaklar", "Akışlar", "Veri Kalitesi"],
    metrics: [["Aktif pipeline", "24", "23 başarılı"], ["Günlük kayıt", "12,8 Mn", "46 kaynaktan"], ["Başarı oranı", "%99,2", "Son 7 gün"], ["Kalite skoru", "94/100", "+3 puan"]],
    columns: ["Pipeline", "Kaynak", "Son çalışma", "Durum"],
    rows: [["Öğrenci Senkronizasyonu", "OBS", "10:30", "Başarılı"], ["Personel Güncelleme", "PBS", "10:15", "Başarılı"], ["Araştırma Verisi", "BAP", "09:45", "Uyarı"]],
    activities: [["Pipeline tamamlandı", "Öğrenci senkronizasyonu"], ["Şema değişikliği", "Personel kaynağına 2 alan eklendi"], ["Kalite uyarısı", "Araştırma verisinde eksik kayıt"]]
  },
  nextdeveloper: {
    name: "NextDeveloper",
    short: "DEV",
    color: "#475569",
    provider: "Backstage",
    providerNote: "Geliştirici portalı ve yazılım kataloğu",
    eyebrow: "Platform mühendisliği",
    title: "Geliştirici Portalı",
    description: "NextLife servis kataloğunu, API'leri, deployment durumlarını ve geliştirici şablonlarını tek yerde yönetin.",
    action: "Servis oluştur",
    nav: ["Genel Bakış", "Servis Kataloğu", "API'ler", "Şablonlar", "Dokümantasyon"],
    metrics: [["Servis", "28", "24 üretimde"], ["API", "64", "58 dokümante"], ["Takım", "9", "42 geliştirici"], ["Deployment", "116", "Bu ay"]],
    columns: ["Bileşen", "Sahip", "Yaşam döngüsü", "Durum"],
    rows: [["nextid-core", "Platform", "Production", "Sağlıklı"], ["nextapproval-core", "Workflow", "Production", "Sağlıklı"], ["nextmessage-service", "Communication", "Experimental", "Planlandı"]],
    activities: [["Yeni servis kaydı", "NextMessage eklendi"], ["API dokümanı güncellendi", "NextID Admin API"], ["Deployment tamamlandı", "NextSearch v3.7"]]
  }
};

const moduleLinks = Object.entries(modules);
const moduleKey = document.body.dataset.module;
const config = modules[moduleKey];
const app = document.getElementById("app");

function moduleUrl(key) {
  return `/themes/${key}/`;
}

function renderHub() {
  document.documentElement.style.setProperty("--module-color", "#0f766e");
  app.innerHTML = `
    <div class="template-content">
      <div class="template-heading">
        <div>
          <span class="template-eyebrow">NextLife design system</span>
          <h1>Açık Kaynak Uygulama Template'leri</h1>
          <p>NextLife markası altında kullanılan açık kaynak altyapılar için ortak, responsive ve ürün bağımsız arayüz önizlemeleri.</p>
        </div>
        <a class="template-action" href="/themes/nextmessage/">NextMessage'i aç</a>
      </div>
      <section class="live-apps" id="liveApps" aria-live="polite">
        <div class="live-apps-heading">
          <div><span class="template-eyebrow">Canlı ortam</span><h2>Çalışan Uygulamalar</h2></div>
          <span class="live-apps-count" id="liveAppsCount">Kontrol ediliyor</span>
        </div>
        <div class="live-apps-grid" id="liveAppsGrid"><p>Docker servisleri kontrol ediliyor.</p></div>
      </section>
      <div class="module-switcher">
        ${moduleLinks.map(([key, item]) => `
          <article class="module-card" style="--card-color:${item.color}" data-module-card="${key}">
            <span>${item.short}</span>
            <div><strong>${item.name}</strong><small>${item.provider} tabanlı NextLife template'i</small></div>
            <div class="module-card-actions">
              <a href="${moduleUrl(key)}">NextLife Template</a>
              <a class="module-live-link" target="_blank" rel="noreferrer" hidden>Canlı uygulama</a>
            </div>
          </article>`).join("")}
      </div>
    </div>`;
  refreshHubRuntime();
}

async function refreshHubRuntime() {
  const grid = document.getElementById("liveAppsGrid");
  if (!grid) return;
  const english = document.documentElement.lang === "en";
  try {
    const response = await fetch("/api/modules", {cache: "no-store"});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const runtimes = await response.json();
    const activeApps = Object.values(runtimes)
      .filter(runtime => runtime.status === "active" && runtime.url)
      .filter((runtime, index, list) => list.findIndex(item => item.url === runtime.url) === index);
    document.getElementById("liveAppsCount").textContent = english
      ? `${activeApps.length} applications active`
      : `${activeApps.length} uygulama aktif`;
    grid.innerHTML = activeApps.map(runtime => `
      <a class="live-app-link" href="${runtime.url}" target="_blank" rel="noreferrer">
        <i class="live-app-dot"></i>
        <div><strong>${runtime.name}</strong><small>${runtime.kind === "api" ? "API" : (english ? "Application" : "Uygulama")}</small></div>
        <b>↗</b>
      </a>`).join("");

    moduleLinks.forEach(([key]) => {
      const runtime = runtimes[key];
      const link = document.querySelector(`[data-module-card="${key}"] .module-live-link`);
      if (!link || runtime?.status !== "active" || !runtime.url) return;
      link.hidden = false;
      link.href = runtime.url;
      link.textContent = english ? "Live application" : "Canlı uygulama";
    });
  } catch (error) {
    document.getElementById("liveAppsCount").textContent = english ? "Unavailable" : "Erişilemiyor";
    grid.innerHTML = `<p>${english ? "Live application status could not be loaded." : "Canlı uygulama durumları yüklenemedi."}</p>`;
  }
}

window.refreshHubRuntime = refreshHubRuntime;

function renderModule() {
  document.documentElement.style.setProperty("--module-color", config.color);
  document.title = `${config.name} | NextLife Harran`;
  app.innerHTML = `
    <div class="template-shell">
      <aside class="template-sidebar" id="templateSidebar">
        <a class="template-brand" href="/">
          <span class="template-logo">${config.short}</span>
          <span><strong>${config.name}</strong><small>NextLife Harran</small></span>
        </a>
        <nav class="template-nav" aria-label="${config.name} menüsü">
          ${config.nav.map((item, index) => `<button class="${index === 0 ? "active" : ""}" data-section="${index}"><span class="nav-glyph">${index === 0 ? "●" : "◆"}</span>${item}</button>`).join("")}
        </nav>
        <div class="provider-card">
          <span>Açık kaynak altyapı</span>
          <strong>${config.provider}</strong>
          <small>${config.providerNote}</small>
        </div>
      </aside>
      <main class="template-main">
        <header class="template-topbar">
          <button class="template-menu" id="templateMenu" aria-label="Menüyü aç">☰</button>
          <label class="template-search"><span>⌕</span><input id="templateSearch" type="search" placeholder="${config.name} içinde ara"></label>
          <div class="template-user"><span class="template-avatar">MD</span><div><strong>Murat Delen</strong><small>Platform yöneticisi</small></div></div>
        </header>
        <section class="template-content">
          <div class="template-heading">
            <div><span class="template-eyebrow">${config.eyebrow}</span><h1>${config.title}</h1><p>${config.description}</p></div>
            <button class="template-action" id="templateAction">${config.action}</button>
          </div>
          <section class="runtime-panel checking" id="runtimePanel" aria-live="polite">
            <div class="runtime-panel-head">
              <div>
                <span class="runtime-kicker">Açık kaynak uygulama</span>
                <h2 id="runtimeTitle">${config.provider}</h2>
                <p id="runtimeDescription">Canlı Docker servisi kontrol ediliyor.</p>
              </div>
              <div class="runtime-actions">
                <span class="runtime-state" id="runtimeState">Kontrol ediliyor</span>
                <a class="runtime-open" id="runtimeOpen" href="#" target="_blank" rel="noreferrer" hidden>Uygulamayı aç</a>
              </div>
            </div>
            <div class="runtime-frame-wrap" id="runtimeFrameWrap" hidden>
              <iframe class="runtime-frame" id="runtimeFrame" title="${config.provider}" loading="lazy"></iframe>
            </div>
            <div class="runtime-api" id="runtimeApi" hidden>
              <code id="runtimeApiUrl"></code>
              <span>Servis API üzerinden çalışıyor.</span>
            </div>
          </section>
          <div class="template-metrics">
            ${config.metrics.map(metric => `<article class="template-metric"><span>${metric[0]}</span><strong>${metric[1]}</strong><small>${metric[2]}</small></article>`).join("")}
          </div>
          <div class="template-grid">
            <section class="template-panel">
              <div class="template-panel-head"><div><h2>Operasyon görünümü</h2><p>Güncel sistem kayıtları</p></div><span class="template-status">Sistem aktif</span></div>
              <table class="template-table">
                <thead><tr>${config.columns.map(column => `<th>${column}</th>`).join("")}</tr></thead>
                <tbody>${config.rows.map((row, rowIndex) => `<tr>${row.map((cell, index) => `<td>${index === 0 ? `<strong>${cell}</strong><small>${config.name}</small>` : index === row.length - 1 ? `<span class="state ${rowIndex === 2 ? "warning" : ""}">${cell}</span>` : cell}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </section>
            <aside class="template-panel">
              <div class="template-panel-head"><div><h2>Son hareketler</h2><p>Servis ve kullanıcı olayları</p></div></div>
              <div class="activity-list">${config.activities.map(item => `<div class="activity"><span class="activity-dot"></span><div><strong>${item[0]}</strong><small>${item[1]}</small></div></div>`).join("")}</div>
            </aside>
          </div>
        </section>
      </main>
    </div>
    <div class="template-toast" id="templateToast">İşlem tamamlandı</div>`;

  const sidebar = document.getElementById("templateSidebar");
  refreshModuleRuntime();
  document.getElementById("templateMenu").addEventListener("click", () => sidebar.classList.toggle("open"));
  document.getElementById("templateAction").addEventListener("click", event => showToast(
    localizedText(`${config.action} prototipi hazır.`, `${event.currentTarget.textContent.trim()} prototype is ready.`)
  ));
  document.querySelectorAll(".template-nav button").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".template-nav button").forEach(item => item.classList.toggle("active", item === button));
    sidebar.classList.remove("open");
    showToast(localizedText(
      `${button.textContent.trim()} görünümü seçildi.`,
      `${button.textContent.trim()} view selected.`
    ));
  }));
  document.getElementById("templateSearch").addEventListener("input", event => {
    const query = event.target.value.toLocaleLowerCase(document.documentElement.lang);
    document.querySelectorAll(".template-table tbody tr").forEach(row => {
      row.hidden = Boolean(query) && !row.textContent.toLocaleLowerCase(document.documentElement.lang).includes(query);
    });
  });
}

async function refreshModuleRuntime() {
  if (!config) return;
  const panel = document.getElementById("runtimePanel");
  const english = document.documentElement.lang === "en";
  try {
    const response = await fetch(`/api/modules/${moduleKey}`, {cache: "no-store"});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const runtime = await response.json();
    const active = runtime.status === "active";
    const planned = runtime.status === "planned";
    panel.classList.remove("checking", "active", "offline", "planned");
    panel.classList.add(runtime.status);

    document.getElementById("runtimeTitle").textContent = runtime.name;
    document.getElementById("runtimeState").textContent = active
      ? (english ? "Active" : "Aktif")
      : planned
        ? (english ? "Planned" : "Planlandı")
        : (english ? "Offline" : "Çevrim dışı");
    document.getElementById("runtimeDescription").textContent = active
      ? (english ? "The Docker service is live and connected to this template." : "Docker servisi canlı ve bu template'e bağlı.")
      : planned
        ? (english ? "The open-source application has not been deployed yet." : "Açık kaynak uygulama henüz kurulmadı.")
        : (english ? "Start the related Docker profile to use this application." : "Uygulamayı kullanmak için ilgili Docker profilini başlatın.");

    const open = document.getElementById("runtimeOpen");
    const frameWrap = document.getElementById("runtimeFrameWrap");
    const frame = document.getElementById("runtimeFrame");
    const api = document.getElementById("runtimeApi");
    open.hidden = !(active && runtime.url);
    if (active && runtime.url) {
      open.href = runtime.url;
      open.textContent = english ? "Open application" : "Uygulamayı aç";
    }

    frameWrap.hidden = !(active && runtime.kind === "application");
    if (!frameWrap.hidden && frame.src !== runtime.url) frame.src = runtime.url;
    api.hidden = !(active && runtime.kind === "api");
    if (!api.hidden) {
      document.getElementById("runtimeApiUrl").textContent = runtime.url;
      api.querySelector("span").textContent = english
        ? "The service is running through its API."
        : "Servis API üzerinden çalışıyor.";
    }
  } catch (error) {
    panel.classList.remove("checking");
    panel.classList.add("offline");
    document.getElementById("runtimeState").textContent = english ? "Unavailable" : "Erişilemiyor";
    document.getElementById("runtimeDescription").textContent = english
      ? "The template runtime API could not be reached."
      : "Template runtime API bağlantısı kurulamadı.";
  }
}

window.refreshModuleRuntime = refreshModuleRuntime;

function showToast(message) {
  const toast = document.getElementById("templateToast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2000);
}

function localizedText(turkish, english) {
  return document.documentElement.lang === "en" ? english : turkish;
}

if (config) renderModule();
else renderHub();
