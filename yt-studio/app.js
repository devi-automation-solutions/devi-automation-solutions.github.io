(() => {
  'use strict';

  const STORAGE_KEY = 'devi_yt_studio_state_v1';
  const COMPANY_EMAIL = 'deviautomationsolutions@gmail.com';
  const STAGES = ['idea', 'scripted', 'visuals', 'edited', 'uploaded'];

  const STAGE_LABELS = {
    ta: {
      idea: 'ஐடியா (Idea)',
      scripted: 'ஸ்கிரிப்ட் Ready',
      visuals: 'Visuals Ready',
      edited: 'Edit முடிந்தது',
      uploaded: 'Uploaded ✅'
    },
    en: {
      idea: 'Idea',
      scripted: 'Scripted',
      visuals: 'Visuals Ready',
      edited: 'Edited',
      uploaded: 'Uploaded ✅'
    }
  };

  const I18N = {
    ta: {
      appTitle: 'YouTube & AI Content Studio',
      appSubtitle: 'Devi Automation Solutions • Offline Content Automation',
      navPipeline: 'ஐடியா போர்டு',
      navScript: 'ஸ்கிரிப்ட் & Prompts',
      navSeo: 'SEO & தம்நெயில்',
      navChecklist: 'அப்லோட் சரிபார்ப்பு',
      navExport: 'Export & Backup',
      bnavBoard: 'போர்டு',
      bnavScript: 'ஸ்கிரிப்ட்',
      bnavSeo: 'SEO',
      bnavCheck: 'சரிபார்ப்பு',
      bnavExport: 'Export',
      btnInstall: 'Install',
      activeVideo: 'தற்போதைய வீடியோ:',
      btnNewIdea: 'புதிய வீடியோ',
      btnExportPack: 'Pack Export',
      kpiTotal: 'மொத்த வீடியோக்கள்',
      kpiActive: 'தயாரிப்பில்',
      kpiUploaded: 'அப்லோட் ஆனவை',
      kpiScenes: 'AI Scenes',
      scriptHeader: 'ஸ்கிரிப்ட் & Google Flow / Muse AI Scene Prompts',
      scriptDesc: 'ஒவ்வொரு காட்சிக்கும் narration மற்றும் AI video/image prompt-ஐ ஒரே click-ல் copy செய்யுங்கள்.',
      btnApplyTemplate: 'Brand Template நிரப்பு',
      btnCopyAllPrompts: 'எல்லா Prompts Copy',
      btnAddScene: '+ Scene சேர்',
      seoTitle: 'YouTube SEO Details',
      seoDesc: 'Title, Description (download link உடன்), Tags & Hashtags தயாரிக்கவும்.',
      lblYtTitle: 'YouTube Title',
      lblDownloadLink: 'Public Download / App Link',
      lblDescription: 'SEO Description',
      lblTags: 'Tags (comma separated)',
      lblHashtags: 'Hashtags',
      btnAutoDesc: 'Auto Brand Description',
      btnCopySeo: 'Description Copy',
      btnCopyTags: 'Tags Copy',
      thumbTitle: '1280×720 Thumbnail Studio',
      thumbDesc: 'Devi Automation Solutions official logo & brand colors உடன் PNG download செய்யுங்கள்.',
      lblThumbBadge: 'Top Badge',
      lblThumbLine1: 'Headline Line 1',
      lblThumbLine2: 'Headline Line 2 (Orange)',
      lblThumbSub: 'Subtitle / CTA',
      lblThumbTheme: 'Background Style',
      btnDownloadThumb: 'Thumbnail PNG Download',
      btnRefreshThumb: 'Preview Refresh',
      checkTitle: 'YouTube Upload சரிபார்ப்பு பட்டியல்',
      checkDone: 'முடிந்தது',
      btnResetCheck: 'Reset',
      exportTitle: 'Video Pack Export',
      exportDesc: 'தேர்ந்தெடுத்த வீடியோவிற்கான script, AI prompts & SEO-ஐ file-ஆக download செய்யுங்கள்.',
      btnDlMd: 'Download script-pack.md',
      btnDlPrompts: 'Download ai-prompts.txt',
      backupTitle: 'App Backup & Restore (JSON)',
      backupDesc: 'எல்லா ideas, scripts & settings-ஐ லேப்டாப் ↔ போன் இடையே மாற்றிக் கொள்ளலாம்.',
      btnBackupJson: 'Backup JSON Download',
      btnRestoreJson: 'Restore JSON Import',
      btnDeleteVideo: 'தற்போதைய வீடியோ நீக்கு',
      installGuideTitle: 'Devi Automation Solutions — Windows & Android Install Guide',
      modalNewTitle: 'புதிய YouTube வீடியோ சேர்',
      lblIdeaTitle: 'வீடியோ தலைப்பு / Idea Title',
      lblCategory: 'சேவை / Category',
      lblStage: 'நிலை / Stage',
      lblDate: 'Target Date',
      btnCancel: 'ரத்து',
      btnCreate: 'உருவாக்கு',
      copyDone: 'Copy செய்யப்பட்டது! ✅',
      saved: 'சேமிக்கப்பட்டது ✅',
      openInScript: 'திற',
      copyPrompt: 'Prompt Copy',
      narration: 'Voiceover / Narration (Tamil / English)',
      aiPrompt: 'AI Image / Video Prompt (Google Flow / Muse AI)',
      deleteScene: 'நீக்கு'
    },
    en: {
      appTitle: 'YouTube & AI Content Studio',
      appSubtitle: 'Devi Automation Solutions • Offline Content Automation',
      navPipeline: 'Idea Pipeline',
      navScript: 'Script & Prompts',
      navSeo: 'SEO & Thumbnail',
      navChecklist: 'Upload Checklist',
      navExport: 'Export & Backup',
      bnavBoard: 'Board',
      bnavScript: 'Script',
      bnavSeo: 'SEO',
      bnavCheck: 'Check',
      bnavExport: 'Export',
      btnInstall: 'Install',
      activeVideo: 'Active Video:',
      btnNewIdea: 'New Video',
      btnExportPack: 'Export Pack',
      kpiTotal: 'Total Videos',
      kpiActive: 'In Progress',
      kpiUploaded: 'Uploaded',
      kpiScenes: 'AI Scenes',
      scriptHeader: 'Script & Google Flow / Muse AI Scene Prompts',
      scriptDesc: 'Manage narration and copy ready-to-paste AI video/image prompts for every scene.',
      btnApplyTemplate: 'Fill Brand Template',
      btnCopyAllPrompts: 'Copy All Prompts',
      btnAddScene: '+ Add Scene',
      seoTitle: 'YouTube SEO Details',
      seoDesc: 'Prepare Title, Description with download link, Tags & Hashtags.',
      lblYtTitle: 'YouTube Title',
      lblDownloadLink: 'Public Download / App Link',
      lblDescription: 'SEO Description',
      lblTags: 'Tags (comma separated)',
      lblHashtags: 'Hashtags',
      btnAutoDesc: 'Auto Brand Description',
      btnCopySeo: 'Copy Description',
      btnCopyTags: 'Copy Tags',
      thumbTitle: '1280×720 Thumbnail Studio',
      thumbDesc: 'Export a crisp PNG thumbnail using Devi Automation Solutions official logo & palette.',
      lblThumbBadge: 'Top Badge',
      lblThumbLine1: 'Headline Line 1',
      lblThumbLine2: 'Headline Line 2 (Orange)',
      lblThumbSub: 'Subtitle / CTA',
      lblThumbTheme: 'Background Style',
      btnDownloadThumb: 'Download Thumbnail PNG',
      btnRefreshThumb: 'Refresh Preview',
      checkTitle: 'YouTube Upload Checklist',
      checkDone: 'completed',
      btnResetCheck: 'Reset',
      exportTitle: 'Video Pack Export',
      exportDesc: 'Download script, AI prompts & SEO details for the active video.',
      btnDlMd: 'Download script-pack.md',
      btnDlPrompts: 'Download ai-prompts.txt',
      backupTitle: 'App Backup & Restore (JSON)',
      backupDesc: 'Transfer all ideas, scripts & settings between laptop and Android phone.',
      btnBackupJson: 'Download Backup JSON',
      btnRestoreJson: 'Import Backup JSON',
      btnDeleteVideo: 'Delete Active Video',
      installGuideTitle: 'Devi Automation Solutions — Windows & Android Install Guide',
      modalNewTitle: 'Add New YouTube Video',
      lblIdeaTitle: 'Video Idea Title',
      lblCategory: 'Service / Category',
      lblStage: 'Stage',
      lblDate: 'Target Date',
      btnCancel: 'Cancel',
      btnCreate: 'Create',
      copyDone: 'Copied to clipboard! ✅',
      saved: 'Saved ✅',
      openInScript: 'Open',
      copyPrompt: 'Copy Prompt',
      narration: 'Voiceover / Narration (Tamil / English)',
      aiPrompt: 'AI Image / Video Prompt (Google Flow / Muse AI)',
      deleteScene: 'Delete'
    }
  };

  const DEFAULT_CHECKLIST = [
    { id: 'c1', text: 'Script finalized (Hook + Demo + Devi Automation CTA)', done: false },
    { id: 'c2', text: 'Tamil / English Voiceover recorded or TTS generated', done: false },
    { id: 'c3', text: 'AI B-Roll clips created (Google Flow / Muse AI) or screen recorded', done: false },
    { id: 'c4', text: 'Video edited in 1080p MP4 with clear captions', done: false },
    { id: 'c5', text: '1280×720 Branded Thumbnail PNG exported & verified', done: false },
    { id: 'c6', text: 'Public download link / GitHub Pages URL pasted in Description', done: false },
    { id: 'c7', text: 'Official email (deviautomationsolutions@gmail.com) & 4 services added', done: false },
    { id: 'c8', text: 'End screen, tags, hashtags checked & manually published', done: false }
  ];

  function createBrandTemplateScenes(title, category) {
    return [
      {
        id: 'sc-' + Date.now() + '-1',
        label: 'Scene 1 — Hook (0:00 - 0:15)',
        narration: `வணக்கம் நண்பர்களே! "${title}" — உங்கள் தினசரி வேலையை 10 மடங்கு சுலபமாக்கும் smart solution இது!`,
        prompt: `Cinematic 16:9 high-tech intro animation, deep navy (#021E4D) background with bright orange (#FA5903) energy lightning spark and subtle green (#177A17) digital circuit accents, futuristic glowing technology aesthetic representing ${category}, clean space for Tamil title overlay, 4K crisp lighting.`
      },
      {
        id: 'sc-' + Date.now() + '-2',
        label: 'Scene 2 — Company Intro (0:15 - 0:30)',
        narration: `நாம் DEVI AUTOMATION SOLUTIONS. Industrial Automation, Home Automation, AI & IIoT Solutions மற்றும் Smart Agriculture ஆகிய 4 துறைகளிலும் smart solutions வழங்குகிறோம்.`,
        prompt: `Modern split-screen showcase featuring four clean tech visuals: industrial robotic arm (navy lighting), smart connected home (warm orange accent), cloud AI microchip network, and green smart agriculture sensors, clean corporate style matching deep navy #021E4D, orange #FA5903, and green #177A17.`
      },
      {
        id: 'sc-' + Date.now() + '-3',
        label: 'Scene 3 — Live Demo / Walkthrough (0:30 - 1:30)',
        narration: `இப்போது இந்த "${title}" solution எப்படி step-by-step வேலை செய்கிறது என்பதை நேரடியாகப் பார்க்கலாம்.`,
        prompt: `Sleek over-the-shoulder studio shot of a Windows laptop and Android smartphone side-by-side running a modern clean app interface with navy blue and orange accents, soft studio desk lighting, sharp focus, realistic tech demo aesthetic, 16:9 aspect ratio.`
      },
      {
        id: 'sc-' + Date.now() + '-4',
        label: 'Scene 4 — Install & Outro CTA (1:30 - 2:00)',
        narration: `Description-ல் இருக்கும் link மூலம் இப்போதே download செய்து install பண்ணுங்க. Business enquiry-க்கு ${COMPANY_EMAIL}-க்கு mail பண்ணுங்க. Subscribe செய்ய மறக்காதீங்க!`,
        prompt: `Minimal clean corporate outro frame on crisp white and deep navy #021E4D background with subtle orange #FA5903 and green #177A17 geometric wave accent bar, space in center for official company logo and email contact card, professional broadcast finish, 16:9.`
      }
    ];
  }

  function createDefaultState() {
    const firstId = 'vid-daily-hub';
    const secondId = 'vid-smart-agri';
    return {
      lang: 'ta',
      theme: 'light',
      activeId: firstId,
      projects: [
        {
          id: firstId,
          title: 'FREE Daily Utility App — Windows & Android (Tamil Promo)',
          category: 'Tech Tutorial',
          stage: 'scripted',
          targetDate: '2026-12-26',
          scenes: createBrandTemplateScenes('Daily Utility Hub App', 'AI & Productivity App'),
          seo: {
            title: 'FREE Daily Utility App in Tamil | Windows + Android | Devi Automation Solutions',
            downloadLink: '[PASTE_GITHUB_PAGES_OR_ZIP_LINK]',
            description: buildBrandDescription('Daily Utility Hub App', '[PASTE_GITHUB_PAGES_OR_ZIP_LINK]'),
            tags: 'devi automation solutions, tamil tech, free utility app, daily expense tracker tamil, pwa app, android app, windows app, ai automation tamil',
            hashtags: '#DeviAutomationSolutions #TamilTech #AIAutomation #FreeApp #SmartTechnology'
          },
          thumb: {
            badge: 'FREE APP • TAMIL',
            line1: 'DAILY UTILITY',
            line2: 'HUB APP',
            sub: 'Windows + Android • Offline Ready',
            theme: 'navy'
          },
          checklist: DEFAULT_CHECKLIST.map((c, idx) => ({ ...c, done: idx < 2 }))
        },
        {
          id: secondId,
          title: 'Smart Agriculture & IoT Drip Irrigation Automation (Tamil)',
          category: 'Smart Agriculture',
          stage: 'idea',
          targetDate: '2026-12-30',
          scenes: createBrandTemplateScenes('Smart Agriculture IoT Automation', 'Smart Agriculture'),
          seo: {
            title: 'Smart Agriculture IoT Automation in Tamil | Devi Automation Solutions',
            downloadLink: '[PASTE_LINK]',
            description: buildBrandDescription('Smart Agriculture IoT Automation', '[PASTE_LINK]'),
            tags: 'smart agriculture tamil, iiot solutions, devi automation solutions, farm automation, esp32 irrigation',
            hashtags: '#SmartAgriculture #IIoT #DeviAutomationSolutions #TamilTech'
          },
          thumb: {
            badge: 'SMART FARMING',
            line1: 'SMART AGRI',
            line2: 'AUTOMATION',
            sub: 'IIoT Sensors • Save Water & Time',
            theme: 'split'
          },
          checklist: DEFAULT_CHECKLIST.map((c) => ({ ...c, done: false }))
        }
      ]
    };
  }

  function buildBrandDescription(title, link) {
    return [
      `${title} — Presented by DEVI AUTOMATION SOLUTIONS`,
      `Smart Technology. Powerful Solutions. • Better Tomorrow.`,
      ``,
      `📥 Download / Live App Link:`,
      `${link || '[PASTE_PUBLIC_DOWNLOAD_LINK]'}`,
      ``,
      `⏱️ Video Chapters:`,
      `00:00 - Intro & Hook`,
      `00:15 - About Devi Automation Solutions`,
      `00:30 - Full Features & Live Demo`,
      `01:30 - How to Download & Install (Windows & Android)`,
      ``,
      `🚀 Our Core Services:`,
      `• Industrial Automation`,
      `• Home Automation`,
      `• AI & IIoT Solutions`,
      `• Smart Agriculture`,
      ``,
      `📩 Contact Us: ${COMPANY_EMAIL}`,
      ``,
      `#DeviAutomationSolutions #TamilTech #AIAutomation #IIoT #SmartAgriculture`
    ].join('\n');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.projects) && parsed.projects.length > 0) {
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to default state if storage is corrupt or blocked
    }
    return createDefaultState();
  }

  let state = loadState();
  let deferredInstallPrompt = null;
  let logoImg = new Image();
  let logoLoaded = false;
  const logoSrc = document.getElementById('sidebar-logo')?.getAttribute('src') || './assets/devi-logo.jpg';
  logoImg.onload = () => {
    logoLoaded = true;
    drawThumbnail();
  };
  logoImg.src = logoSrc;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota issues in private tabs
    }
  }

  function getActiveProject() {
    return state.projects.find((p) => p.id === state.activeId) || state.projects[0];
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(t('copyDone')),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(t('copyDone'));
    } catch (_) {
      showToast('Copy failed — select text manually');
    }
    ta.remove();
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function slugify(str) {
    return (str || 'video-pack')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'video-pack';
  }

  // Apply Language & Theme
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.innerHTML =
        state.theme === 'dark'
          ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.getElementById('lang-label').textContent = state.lang === 'ta' ? 'EN / த' : 'த / EN';
  }

  function switchView(viewName) {
    document.querySelectorAll('.view-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `view-${viewName}`);
    });
    document.querySelectorAll('.nav-btn, .bnav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
    });
    if (viewName === 'seo') {
      drawThumbnail();
    }
  }

  function renderProjectSelector() {
    const sel = document.getElementById('active-project-select');
    if (!sel) return;
    sel.innerHTML = '';
    state.projects.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.title} (${STAGE_LABELS[state.lang][p.stage] || p.stage})`;
      if (p.id === state.activeId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderKPIs() {
    const total = state.projects.length;
    const uploaded = state.projects.filter((p) => p.stage === 'uploaded').length;
    const inProgress = total - uploaded;
    const scenes = state.projects.reduce((acc, p) => acc + (p.scenes?.length || 0), 0);
    document.getElementById('kpi-total').textContent = String(total);
    document.getElementById('kpi-progress').textContent = String(inProgress);
    document.getElementById('kpi-uploaded').textContent = String(uploaded);
    document.getElementById('kpi-scenes').textContent = String(scenes);
  }

  function badgeColorForCategory(cat) {
    if (cat === 'Home Automation') return 'orange';
    if (cat === 'Smart Agriculture') return 'green';
    return 'navy';
  }

  function renderPipeline() {
    const board = document.getElementById('pipeline-board');
    if (!board) return;
    board.innerHTML = '';

    STAGES.forEach((stage) => {
      const items = state.projects.filter((p) => p.stage === stage);
      const col = document.createElement('div');
      col.className = 'pipeline-col';
      col.innerHTML = `<div class="col-head"><span>${STAGE_LABELS[state.lang][stage]}</span><span class="col-count">${items.length}</span></div>`;

      items.forEach((proj) => {
        const card = document.createElement('div');
        card.className = 'idea-card' + (proj.id === state.activeId ? ' selected' : '');

        const title = document.createElement('p');
        title.className = 'idea-title';
        title.textContent = proj.title;

        const meta = document.createElement('div');
        meta.className = 'idea-meta';
        meta.innerHTML = `<span class="badge ${badgeColorForCategory(proj.category)}">${escapeHtml(proj.category)}</span>` +
          (proj.targetDate ? `<span class="badge">${escapeHtml(proj.targetDate)}</span>` : '');

        const actions = document.createElement('div');
        actions.className = 'idea-actions';

        const openBtn = document.createElement('button');
        openBtn.className = 'btn btn-primary btn-sm';
        openBtn.textContent = t('openInScript');
        openBtn.addEventListener('click', () => {
          state.activeId = proj.id;
          saveState();
          renderAll();
          switchView('script');
        });

        const moveSel = document.createElement('select');
        moveSel.style.width = 'auto';
        moveSel.style.padding = '4px 6px';
        moveSel.style.fontSize = '0.75rem';
        STAGES.forEach((st) => {
          const o = document.createElement('option');
          o.value = st;
          o.textContent = STAGE_LABELS[state.lang][st];
          if (st === proj.stage) o.selected = true;
          moveSel.appendChild(o);
        });
        moveSel.addEventListener('change', () => {
          proj.stage = moveSel.value;
          saveState();
          renderAll();
          showToast(t('saved'));
        });

        actions.appendChild(openBtn);
        actions.appendChild(moveSel);
        card.appendChild(title);
        card.appendChild(meta);
        card.appendChild(actions);
        col.appendChild(card);
      });

      board.appendChild(col);
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderScenes() {
    const list = document.getElementById('scene-list');
    const proj = getActiveProject();
    if (!list || !proj) return;
    list.innerHTML = '';

    if (!Array.isArray(proj.scenes)) proj.scenes = [];

    proj.scenes.forEach((sc, idx) => {
      const card = document.createElement('div');
      card.className = 'scene-card';

      const top = document.createElement('div');
      top.className = 'scene-top';

      const labelInput = document.createElement('input');
      labelInput.type = 'text';
      labelInput.value = sc.label;
      labelInput.className = 'scene-num';
      labelInput.style.maxWidth = '340px';
      labelInput.style.fontWeight = '700';
      labelInput.addEventListener('input', () => {
        sc.label = labelInput.value;
        saveState();
      });

      const rightBtns = document.createElement('div');
      rightBtns.style.display = 'flex';
      rightBtns.style.gap = '6px';

      const copyBtn = document.createElement('button');
      copyBtn.className = 'btn btn-accent btn-sm';
      copyBtn.textContent = t('copyPrompt');
      copyBtn.addEventListener('click', () => copyText(sc.prompt || ''));

      const delBtn = document.createElement('button');
      delBtn.className = 'btn btn-danger btn-sm';
      delBtn.textContent = t('deleteScene');
      delBtn.addEventListener('click', () => {
        proj.scenes.splice(idx, 1);
        saveState();
        renderKPIs();
        renderScenes();
      });

      rightBtns.appendChild(copyBtn);
      rightBtns.appendChild(delBtn);
      top.appendChild(labelInput);
      top.appendChild(rightBtns);

      const grid = document.createElement('div');
      grid.className = 'scene-grid';

      const narField = document.createElement('div');
      narField.className = 'field';
      const narLabel = document.createElement('label');
      narLabel.textContent = t('narration');
      const narTa = document.createElement('textarea');
      narTa.value = sc.narration || '';
      narTa.addEventListener('input', () => {
        sc.narration = narTa.value;
        saveState();
      });
      narField.appendChild(narLabel);
      narField.appendChild(narTa);

      const prField = document.createElement('div');
      prField.className = 'field';
      const prLabel = document.createElement('label');
      prLabel.textContent = t('aiPrompt');
      const prTa = document.createElement('textarea');
      prTa.value = sc.prompt || '';
      prTa.addEventListener('input', () => {
        sc.prompt = prTa.value;
        saveState();
      });
      prField.appendChild(prLabel);
      prField.appendChild(prTa);

      grid.appendChild(narField);
      grid.appendChild(prField);
      card.appendChild(top);
      card.appendChild(grid);
      list.appendChild(card);
    });
  }

  function renderSEO() {
    const proj = getActiveProject();
    if (!proj) return;
    if (!proj.seo) {
      proj.seo = { title: proj.title, downloadLink: '', description: '', tags: '', hashtags: '' };
    }
    if (!proj.thumb) {
      proj.thumb = { badge: 'FREE APP • TAMIL', line1: 'AI AUTOMATION', line2: 'FULL GUIDE', sub: 'Windows + Android', theme: 'navy' };
    }

    document.getElementById('seo-video-title').value = proj.seo.title || '';
    document.getElementById('title-char-count').textContent = String((proj.seo.title || '').length);
    document.getElementById('seo-download-link').value = proj.seo.downloadLink || '';
    document.getElementById('seo-description').value = proj.seo.description || '';
    document.getElementById('seo-tags').value = proj.seo.tags || '';
    document.getElementById('seo-hashtags').value = proj.seo.hashtags || '';

    document.getElementById('thumb-badge').value = proj.thumb.badge || '';
    document.getElementById('thumb-line1').value = proj.thumb.line1 || '';
    document.getElementById('thumb-line2').value = proj.thumb.line2 || '';
    document.getElementById('thumb-sub').value = proj.thumb.sub || '';
    document.getElementById('thumb-theme').value = proj.thumb.theme || 'navy';

    drawThumbnail();
  }

  function drawThumbnail() {
    const canvas = document.getElementById('thumbnail-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1280;
    const H = 720;

    const badge = (document.getElementById('thumb-badge')?.value || 'DEVI AUTOMATION').toUpperCase();
    const line1 = (document.getElementById('thumb-line1')?.value || 'AI AUTOMATION').toUpperCase();
    const line2 = (document.getElementById('thumb-line2')?.value || 'FULL WORKFLOW').toUpperCase();
    const sub = document.getElementById('thumb-sub')?.value || 'Windows + Android';
    const theme = document.getElementById('thumb-theme')?.value || 'navy';

    ctx.clearRect(0, 0, W, H);

    // Background
    if (theme === 'light') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#021E4D';
      ctx.fillRect(0, 0, W, 16);
      ctx.fillStyle = '#FA5903';
      ctx.fillRect(0, H - 18, W * 0.65, 18);
      ctx.fillStyle = '#177A17';
      ctx.fillRect(W * 0.65, H - 18, W * 0.35, 18);
    } else if (theme === 'split') {
      ctx.fillStyle = '#021E4D';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#FA5903';
      ctx.beginPath();
      ctx.moveTo(W * 0.56, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, H);
      ctx.lineTo(W * 0.44, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#177A17';
      ctx.fillRect(0, H - 16, W, 16);
    } else {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#011330');
      grad.addColorStop(1, '#021E4D');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      // Bold diagonal geometric accent
      ctx.fillStyle = 'rgba(250, 89, 3, 0.14)';
      ctx.beginPath();
      ctx.moveTo(W * 0.64, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, H);
      ctx.lineTo(W * 0.52, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FA5903';
      ctx.fillRect(0, H - 16, W * 0.72, 16);
      ctx.fillStyle = '#177A17';
      ctx.fillRect(W * 0.72, H - 16, W * 0.28, 16);
    }

    // Top badge pill
    ctx.font = '700 28px Montserrat, "Segoe UI", sans-serif';
    const badgeW = Math.min(540, ctx.measureText(badge).width + 54);
    roundRect(ctx, 64, 70, badgeW, 56, 10);
    ctx.fillStyle = theme === 'split' ? '#177A17' : '#FA5903';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textBaseline = 'middle';
    ctx.fillText(badge, 91, 99);

    // Main Headlines
    ctx.textBaseline = 'alphabetic';
    ctx.font = '800 84px Orbitron, Montserrat, "Segoe UI", sans-serif';
    ctx.fillStyle = theme === 'light' ? '#021E4D' : '#FFFFFF';
    ctx.fillText(line1, 64, 278, 690);

    ctx.font = '800 84px Orbitron, Montserrat, "Segoe UI", sans-serif';
    ctx.fillStyle = theme === 'split' ? '#FFFFFF' : '#FA5903';
    ctx.fillText(line2, 64, 382, 690);

    // Accent bar
    ctx.fillStyle = theme === 'light' ? '#177A17' : '#FFFFFF';
    ctx.fillRect(64, 418, 180, 7);

    // Subtitle
    ctx.font = '700 36px Inter, "Noto Sans Tamil", "Segoe UI", sans-serif';
    ctx.fillStyle = theme === 'light' ? '#243652' : '#E6EEF9';
    ctx.fillText(sub, 64, 488, 690);

    // Company Strip
    ctx.font = '700 24px Montserrat, "Segoe UI", sans-serif';
    ctx.fillStyle = theme === 'light' ? '#021E4D' : '#AFC7E8';
    ctx.fillText('DEVI AUTOMATION SOLUTIONS', 64, 608);
    ctx.font = '500 22px Inter, "Segoe UI", sans-serif';
    ctx.fillStyle = theme === 'light' ? '#177A17' : '#FFFFFF';
    ctx.fillText(COMPANY_EMAIL, 64, 646);

    // Official Logo Card on the right
    const cardX = 790;
    const cardY = 165;
    const cardW = 426;
    const cardH = 340;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    roundRect(ctx, cardX, cardY, cardW, cardH, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    if (logoLoaded) {
      const pad = 22;
      const lw = logoImg.naturalWidth || 1024;
      const lh = logoImg.naturalHeight || 683;
      const scale = Math.min((cardW - pad * 2) / lw, (cardH - pad * 2) / lh);
      const dw = lw * scale;
      const dh = lh * scale;
      ctx.drawImage(logoImg, cardX + (cardW - dw) / 2, cardY + (cardH - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = '#021E4D';
      ctx.font = '800 44px Orbitron, sans-serif';
      ctx.fillText('DEVI', cardX + 120, cardY + 185);
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderChecklist() {
    const container = document.getElementById('checklist-items');
    const proj = getActiveProject();
    if (!container || !proj) return;
    if (!Array.isArray(proj.checklist) || proj.checklist.length === 0) {
      proj.checklist = DEFAULT_CHECKLIST.map((c) => ({ ...c }));
    }
    container.innerHTML = '';
    let doneCount = 0;

    proj.checklist.forEach((item) => {
      if (item.done) doneCount++;
      const row = document.createElement('label');
      row.className = 'check-row' + (item.done ? ' done' : '');

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!item.done;
      cb.addEventListener('change', () => {
        item.done = cb.checked;
        saveState();
        renderChecklist();
      });

      const span = document.createElement('span');
      span.className = 'check-text';
      span.textContent = item.text;

      row.appendChild(cb);
      row.appendChild(span);
      container.appendChild(row);
    });

    const pct = proj.checklist.length ? Math.round((doneCount / proj.checklist.length) * 100) : 0;
    document.getElementById('checklist-percent').textContent = `${pct}%`;
    document.getElementById('checklist-progress-bar').style.width = `${pct}%`;
  }

  function exportMarkdownPack() {
    const proj = getActiveProject();
    if (!proj) return;
    const lines = [
      `# ${proj.seo?.title || proj.title}`,
      ``,
      `**Company:** DEVI AUTOMATION SOLUTIONS`,
      `**Tagline:** SMART TECHNOLOGY. POWERFUL SOLUTIONS. • BETTER TOMORROW.`,
      `**Email:** ${COMPANY_EMAIL}`,
      `**Category:** ${proj.category}`,
      `**Stage:** ${proj.stage}`,
      `**Download / Live Link:** ${proj.seo?.downloadLink || '[PASTE_LINK]'}`,
      ``,
      `---`,
      ``,
      `## Script & AI Scene Prompts`,
      ``
    ];
    (proj.scenes || []).forEach((sc, i) => {
      lines.push(`### ${i + 1}. ${sc.label}`);
      lines.push(`**Narration:** ${sc.narration || ''}`);
      lines.push(`**AI Prompt (Google Flow / Muse AI):** ${sc.prompt || ''}`);
      lines.push(``);
    });
    lines.push(`---`, ``, `## YouTube SEO Description`, ``, proj.seo?.description || '', ``);
    lines.push(`**Tags:** ${proj.seo?.tags || ''}`);
    lines.push(`**Hashtags:** ${proj.seo?.hashtags || ''}`);

    downloadFile(`${slugify(proj.title)}-pack.md`, lines.join('\n'), 'text/markdown;charset=utf-8');
    showToast('Downloaded script-pack.md ✅');
  }

  function exportPromptsTxt() {
    const proj = getActiveProject();
    if (!proj) return;
    const content = (proj.scenes || [])
      .map((sc, i) => `[SCENE ${i + 1}: ${sc.label}]\n${sc.prompt || ''}\n`)
      .join('\n');
    downloadFile(`${slugify(proj.title)}-ai-prompts.txt`, content, 'text/plain;charset=utf-8');
    showToast('Downloaded ai-prompts.txt ✅');
  }

  function renderAll() {
    applyTheme();
    applyLanguage();
    renderProjectSelector();
    renderKPIs();
    renderPipeline();
    renderScenes();
    renderSEO();
    renderChecklist();
  }

  // Event Wiring
  function wireEvents() {
    document.querySelectorAll('.nav-btn, .bnav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-view');
        if (view) switchView(view);
      });
    });

    document.getElementById('lang-toggle-btn').addEventListener('click', () => {
      state.lang = state.lang === 'ta' ? 'en' : 'ta';
      saveState();
      renderAll();
    });

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState();
      applyTheme();
    });

    document.getElementById('active-project-select').addEventListener('change', (e) => {
      state.activeId = e.target.value;
      saveState();
      renderAll();
    });

    // New Idea Modal
    const modal = document.getElementById('new-idea-modal');
    document.getElementById('open-new-idea-btn').addEventListener('click', () => {
      modal.classList.add('open');
      document.getElementById('new-idea-title').focus();
    });
    document.getElementById('cancel-modal-btn').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });

    document.getElementById('new-idea-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('new-idea-title').value.trim();
      const category = document.getElementById('new-idea-category').value;
      const stage = document.getElementById('new-idea-stage').value;
      const targetDate = document.getElementById('new-idea-date').value;
      if (!title) return;

      const id = 'vid-' + Date.now();
      state.projects.unshift({
        id,
        title,
        category,
        stage,
        targetDate,
        scenes: createBrandTemplateScenes(title, category),
        seo: {
          title: `${title} | Devi Automation Solutions`,
          downloadLink: '',
          description: buildBrandDescription(title, ''),
          tags: `devi automation solutions, ${category.toLowerCase()}, tamil tech, automation`,
          hashtags: '#DeviAutomationSolutions #TamilTech #AIAutomation'
        },
        thumb: {
          badge: category.toUpperCase().slice(0, 20),
          line1: title.toUpperCase().split(' ').slice(0, 2).join(' ') || 'NEW VIDEO',
          line2: 'FULL GUIDE',
          sub: 'Devi Automation Solutions',
          theme: category === 'Smart Agriculture' ? 'split' : 'navy'
        },
        checklist: DEFAULT_CHECKLIST.map((c) => ({ ...c, done: false }))
      });
      state.activeId = id;
      saveState();
      e.target.reset();
      modal.classList.remove('open');
      renderAll();
      showToast(t('saved'));
    });

    // Scenes actions
    document.getElementById('add-scene-btn').addEventListener('click', () => {
      const proj = getActiveProject();
      const num = (proj.scenes?.length || 0) + 1;
      proj.scenes.push({
        id: 'sc-' + Date.now(),
        label: `Scene ${num}`,
        narration: '',
        prompt: ''
      });
      saveState();
      renderKPIs();
      renderScenes();
    });

    document.getElementById('apply-template-btn').addEventListener('click', () => {
      const proj = getActiveProject();
      proj.scenes = createBrandTemplateScenes(proj.title, proj.category);
      saveState();
      renderKPIs();
      renderScenes();
      showToast(t('saved'));
    });

    document.getElementById('copy-all-prompts-btn').addEventListener('click', () => {
      const proj = getActiveProject();
      const all = (proj.scenes || []).map((s, i) => `Scene ${i + 1}: ${s.prompt}`).join('\n\n');
      copyText(all);
    });

    // SEO bindings
    const syncSeo = (id, fn) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        const proj = getActiveProject();
        fn(proj, el.value);
        saveState();
      });
    };
    syncSeo('seo-video-title', (p, v) => {
      p.seo.title = v;
      document.getElementById('title-char-count').textContent = String(v.length);
    });
    syncSeo('seo-download-link', (p, v) => (p.seo.downloadLink = v));
    syncSeo('seo-description', (p, v) => (p.seo.description = v));
    syncSeo('seo-tags', (p, v) => (p.seo.tags = v));
    syncSeo('seo-hashtags', (p, v) => (p.seo.hashtags = v));

    document.getElementById('auto-build-desc-btn').addEventListener('click', () => {
      const proj = getActiveProject();
      proj.seo.description = buildBrandDescription(proj.title, proj.seo.downloadLink);
      document.getElementById('seo-description').value = proj.seo.description;
      saveState();
      showToast(t('saved'));
    });

    document.getElementById('copy-seo-btn').addEventListener('click', () => {
      copyText(document.getElementById('seo-description').value || '');
    });

    document.getElementById('copy-tags-btn').addEventListener('click', () => {
      const tags = document.getElementById('seo-tags').value || '';
      const hashtags = document.getElementById('seo-hashtags').value || '';
      copyText(`${tags}\n\n${hashtags}`);
    });

    // Thumbnail bindings
    ['thumb-badge', 'thumb-line1', 'thumb-line2', 'thumb-sub', 'thumb-theme'].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener('input', () => {
        const proj = getActiveProject();
        const key = id.replace('thumb-', '');
        proj.thumb[key] = el.value;
        saveState();
        drawThumbnail();
      });
    });

    document.getElementById('redraw-thumb-btn').addEventListener('click', drawThumbnail);

    document.getElementById('download-thumb-btn').addEventListener('click', () => {
      drawThumbnail();
      const canvas = document.getElementById('thumbnail-canvas');
      const proj = getActiveProject();
      const a = document.createElement('a');
      a.download = `${slugify(proj.title)}-thumbnail.png`;
      a.href = canvas.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Thumbnail PNG downloaded ✅');
    });

    // Checklist reset
    document.getElementById('reset-checklist-btn').addEventListener('click', () => {
      const proj = getActiveProject();
      proj.checklist.forEach((c) => (c.done = false));
      saveState();
      renderChecklist();
    });

    // Exports & Backup
    document.getElementById('quick-export-md-btn').addEventListener('click', exportMarkdownPack);
    document.getElementById('export-md-btn').addEventListener('click', exportMarkdownPack);
    document.getElementById('export-prompts-btn').addEventListener('click', exportPromptsTxt);

    document.getElementById('backup-json-btn').addEventListener('click', () => {
      downloadFile('devi-yt-studio-backup.json', JSON.stringify(state, null, 2), 'application/json');
      showToast('Backup JSON downloaded ✅');
    });

    document.getElementById('restore-json-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.projects) || parsed.projects.length === 0) {
            throw new Error('Invalid backup structure');
          }
          state = parsed;
          saveState();
          renderAll();
          showToast('Backup restored ✅');
        } catch (_) {
          showToast('Invalid JSON backup file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('delete-active-btn').addEventListener('click', () => {
      if (state.projects.length <= 1) {
        showToast('At least 1 video project is required');
        return;
      }
      state.projects = state.projects.filter((p) => p.id !== state.activeId);
      state.activeId = state.projects[0].id;
      saveState();
      renderAll();
      showToast('Deleted video project');
    });

    // PWA Install Prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById('install-app-btn').classList.remove('hidden');
    });

    document.getElementById('install-app-btn').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('install-app-btn').classList.add('hidden');
    });

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }

  wireEvents();
  renderAll();
})();
