const STORAGE_KEY = 'heart_smp_site_data_v1';
const AUTH_SESSION_KEY = 'heart_smp_admin_authed';

const DEFAULT_LOGO = 'assets/logo.jpg';
const DEFAULT_BG = 'assets/bg.jpg';

const DEFAULT_DATA = {
  branding: {
    smpName: 'Heart SMP',
    welcomeTitle: 'Welcome to Heart SMP',
    heroSubtitle:
      'Enter a high-stakes survival realm where every heart counts. Battle rivals, forge alliances, climb the Heart Leaderboard, and carve your legacy with Rushiraj & the community.',
    serverIp: 'play.heartsmp.net',
    serverVersion: 'Season 1 Live • Java & Bedrock 1.21.4',
    serverMotd: 'MOTD: Season 1 Lifesteal • Custom Enchants & Events',
    logoUrl: DEFAULT_LOGO,
    bgUrl: DEFAULT_BG
  },
  server: {
    onlineCount: 42,
    maxCount: 100,
    status: 'online',
    discordName: 'Heart SMP Discord',
    discordInvite: 'https://discord.gg/heartsmp',
    discordOnline: 128,
    discordMembers: 640,
    discordVoice: 19
  },
  admin: {
    username: 'rushiraj',
    password: 'heartsmp123'
  },
  players: [
    { id: 1, name: 'Rushiraj', hearts: 32, kills: 68, deaths: 4, playtime: '142h', online: true },
    { id: 2, name: 'TechnoBlade', hearts: 28, kills: 59, deaths: 6, playtime: '128h', online: true },
    { id: 3, name: 'Dream', hearts: 25, kills: 51, deaths: 7, playtime: '115h', online: true },
    { id: 4, name: 'AaravMC', hearts: 22, kills: 41, deaths: 9, playtime: '96h', online: true },
    { id: 5, name: 'KaelenPVP', hearts: 20, kills: 36, deaths: 11, playtime: '84h', online: false },
    { id: 6, name: 'VortexOP', hearts: 19, kills: 33, deaths: 10, playtime: '79h', online: true },
    { id: 7, name: 'ZoyaCraft', hearts: 18, kills: 29, deaths: 8, playtime: '72h', online: true },
    { id: 8, name: 'RohanYT', hearts: 16, kills: 24, deaths: 12, playtime: '64h', online: false },
    { id: 9, name: 'ShadowX', hearts: 15, kills: 21, deaths: 14, playtime: '58h', online: true },
    { id: 10, name: 'NetherKing', hearts: 14, kills: 18, deaths: 13, playtime: '51h', online: false },
    { id: 11, name: 'BlazeQueen', hearts: 12, kills: 15, deaths: 11, playtime: '43h', online: true },
    { id: 12, name: 'PixelKnight', hearts: 10, kills: 11, deaths: 9, playtime: '35h', online: false }
  ],
  staff: [
    { id: 1, name: 'Rushiraj', role: 'Owner', bio: 'Founder & Lead Developer of Heart SMP', status: 'Online' },
    { id: 2, name: 'AaravMC', role: 'Administrator', bio: 'Server Infrastructure & Events Head', status: 'Online' },
    { id: 3, name: 'VortexOP', role: 'Administrator', bio: 'Anti-Cheat & Economy Balance', status: 'Online' },
    { id: 4, name: 'ZoyaCraft', role: 'Mod', bio: 'Community & PvP Dispute Moderator', status: 'Online' },
    { id: 5, name: 'KaelenPVP', role: 'Mod', bio: 'Chat & Discord Safety Moderator', status: 'Away' },
    { id: 6, name: 'BlazeQueen', role: 'Helper', bio: 'New Player Guide & Ticket Support', status: 'Online' },
    { id: 7, name: 'PixelKnight', role: 'Helper', bio: 'Spawn & Survival Assistance', status: 'Offline' }
  ]
};

let state = loadState();
let currentFilter = 'all';
let currentSearch = '';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return {
      branding: { ...DEFAULT_DATA.branding, ...(parsed.branding || {}) },
      server: { ...DEFAULT_DATA.server, ...(parsed.server || {}) },
      admin: { ...DEFAULT_DATA.admin, ...(parsed.admin || {}) },
      players: Array.isArray(parsed.players) ? parsed.players : structuredClone(DEFAULT_DATA.players),
      staff: Array.isArray(parsed.staff) ? parsed.staff : structuredClone(DEFAULT_DATA.staff)
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getFallbackHeadSvg(name) {
  const letter = (name || '?').charAt(0).toUpperCase();
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="10" fill="hsl(${hue}, 58%, 32%)"/>
    <rect x="12" y="20" width="12" height="10" rx="2" fill="#fff" opacity="0.9"/>
    <rect x="40" y="20" width="12" height="10" rx="2" fill="#fff" opacity="0.9"/>
    <rect x="16" y="23" width="6" height="6" fill="#111"/>
    <rect x="44" y="23" width="6" height="6" fill="#111"/>
    <text x="32" y="54" font-family="sans-serif" font-size="14" font-weight="bold" fill="#fff" text-anchor="middle">${letter}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function getHeadUrl(name) {
  const clean = encodeURIComponent((name || 'Steve').trim());
  return `https://mc-heads.net/avatar/${clean}/64`;
}

function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 250);
  }, 2600);
}

function copyServerIp() {
  const ip = state.branding.serverIp;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(ip).then(() => showToast(`Copied IP: ${ip}`));
  } else {
    showToast(`Server IP: ${ip}`);
  }
}

/* RENDER ENTIRE SITE */
function renderAll() {
  renderBranding();
  renderOnlineAndDiscord();
  renderLeaderboard();
  renderStaff();
  renderAdminLists();
}

function renderBranding() {
  const b = state.branding;
  document.title = `${b.smpName} — Official Minecraft Server`;
  document.getElementById('navSmpName').textContent = b.smpName;
  document.getElementById('footerSmpName').textContent = b.smpName;
  document.getElementById('logoCaptionName').textContent = b.smpName;
  document.getElementById('adminSidebarName').textContent = b.smpName;
  document.querySelectorAll('.smp-name-inline').forEach((el) => {
    el.textContent = b.smpName;
  });

  document.getElementById('heroWelcomeTitle').textContent = b.welcomeTitle;
  document.getElementById('heroSubtitle').textContent = b.heroSubtitle;
  document.getElementById('heroServerStatusText').textContent = b.serverVersion;
  document.getElementById('navServerIp').textContent = b.serverIp;
  document.getElementById('heroIpDisplay').textContent = b.serverIp;
  document.getElementById('footerIpText').textContent = b.serverIp;
  document.getElementById('serverMotdDisplay').textContent = b.serverMotd;

  const logoSrc = b.logoUrl || DEFAULT_LOGO;
  ['navLogo', 'heroBigLogo', 'footerLogo', 'loginLogoImg', 'adminSidebarLogo', 'adminLogoPreview'].forEach((id) => {
    const img = document.getElementById(id);
    if (img) img.src = logoSrc;
  });

  const bgSrc = b.bgUrl || DEFAULT_BG;
  document.getElementById('bgLayer').style.backgroundImage = `url('${bgSrc}')`;
  const bgPrev = document.getElementById('adminBgPreview');
  if (bgPrev) bgPrev.src = bgSrc;
}

function renderOnlineAndDiscord() {
  const s = state.server;
  const isMaint = s.status === 'maintenance';
  ['navStatusDot', 'heroStatusDot'].forEach((id) => {
    const dot = document.getElementById(id);
    dot.classList.toggle('maintenance', isMaint);
  });

  document.getElementById('heroOnlineCount').textContent = `${s.onlineCount} / ${s.maxCount}`;
  document.getElementById('panelOnlineBadge').textContent = isMaint
    ? 'Maintenance'
    : `${s.onlineCount} / ${s.maxCount} Online`;

  document.getElementById('heroDiscordOnline').textContent = s.discordOnline;
  document.getElementById('heroTotalPlayers').textContent = state.players.length;

  document.getElementById('discordServerTitle').textContent = s.discordName;
  document.getElementById('discordOnlineBadge').textContent = `${s.discordOnline} Online`;
  document.getElementById('discordOnlineNum').textContent = s.discordOnline;
  document.getElementById('discordMembersNum').textContent = s.discordMembers;
  document.getElementById('discordVoiceNum').textContent = s.discordVoice;
  document.getElementById('discordInviteDisplay').textContent = s.discordInvite.replace(/^https?:\/\//, '');
  document.getElementById('discordJoinBtn').href = s.discordInvite;
  document.getElementById('heroDiscordLink').href = s.discordInvite;

  // Render online player heads
  const grid = document.getElementById('onlineHeadsGrid');
  const onlinePlayers = state.players.filter((p) => p.online);
  if (onlinePlayers.length === 0) {
    grid.innerHTML = `<p class="muted-note">No players currently online.</p>`;
    return;
  }
  grid.innerHTML = onlinePlayers
    .map(
      (p) => `
      <div class="online-player-chip">
        <img class="mc-head" src="${getHeadUrl(p.name)}" alt="${p.name}" onerror="this.onerror=null;this.src='${getFallbackHeadSvg(p.name)}'" />
        <div class="online-chip-info">
          <span class="online-chip-name">${escapeHtml(p.name)}</span>
          <span class="online-chip-hearts">❤ ${p.hearts} Hearts</span>
        </div>
      </div>
    `
    )
    .join('');
}

function renderLeaderboard() {
  const sortedAll = [...state.players].sort((a, b) => {
    if (currentFilter === 'kills') return b.kills - a.kills || b.hearts - a.hearts;
    return b.hearts - a.hearts || b.kills - a.kills;
  });

  // Top 3 Podium
  const top3 = sortedAll.slice(0, 3);
  const podiumGrid = document.getElementById('podiumGrid');
  podiumGrid.innerHTML = top3
    .map(
      (p, idx) => `
      <div class="podium-card rank-${idx + 1}">
        <span class="podium-rank-badge">#${idx + 1}</span>
        <img class="mc-head mc-head-lg" src="${getHeadUrl(p.name)}" alt="${p.name}" onerror="this.onerror=null;this.src='${getFallbackHeadSvg(p.name)}'" />
        <div class="podium-info">
          <h3>${escapeHtml(p.name)}</h3>
          <div class="podium-stats">
            <span>❤ ${p.hearts}</span>
            <span>⚔ ${p.kills} Kills</span>
            <span>⏱ ${escapeHtml(p.playtime)}</span>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  // Filter + Search for Table
  const filtered = sortedAll.filter((p) => {
    if (currentFilter === 'online' && !p.online) return false;
    if (currentSearch && !p.name.toLowerCase().includes(currentSearch.toLowerCase())) return false;
    return true;
  });

  const tbody = document.getElementById('leaderboardTableBody');
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="muted-note">No matching players found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((p) => {
      const rank = sortedAll.findIndex((x) => x.id === p.id) + 1;
      return `
        <tr>
          <td><strong>#${rank}</strong></td>
          <td>
            <div class="table-player-cell">
              <img class="mc-head" src="${getHeadUrl(p.name)}" alt="${p.name}" onerror="this.onerror=null;this.src='${getFallbackHeadSvg(p.name)}'" />
              <span>${escapeHtml(p.name)}</span>
            </div>
          </td>
          <td><span class="hearts-pill">❤ ${p.hearts}</span></td>
          <td>${p.kills}</td>
          <td>${p.deaths}</td>
          <td>${escapeHtml(p.playtime)}</td>
          <td>
            <span class="status-pill ${p.online ? 'online' : 'offline'}">
              <span class="status-dot ${p.online ? '' : 'maintenance'}" style="${p.online ? '' : 'background:#64748b;box-shadow:none;'}"></span>
              ${p.online ? 'Online' : 'Offline'}
            </span>
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderStaff() {
  const tiers = [
    { key: 'Owner', title: 'Server Owner' },
    { key: 'Administrator', title: 'Server Administrators' },
    { key: 'Mod', title: 'Moderators (Mod)' },
    { key: 'Helper', title: 'Helpers' }
  ];

  const wrap = document.getElementById('staffTiersWrap');
  wrap.innerHTML = tiers
    .map((tier) => {
      const members = state.staff.filter((m) => m.role === tier.key);
      if (members.length === 0) return '';
      return `
        <div class="staff-tier-group">
          <h3><span class="role-badge role-${tier.key}">${tier.title}</span></h3>
          <div class="staff-grid">
            ${members
              .map(
                (m) => `
              <div class="staff-card">
                <img class="mc-head mc-head-lg" src="${getHeadUrl(m.name)}" alt="${m.name}" onerror="this.onerror=null;this.src='${getFallbackHeadSvg(m.name)}'" />
                <div>
                  <span class="role-badge role-${m.role}">${m.role}</span>
                  <div class="staff-name">${escapeHtml(m.name)}</div>
                  <p class="staff-bio">${escapeHtml(m.bio)}</p>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');
}

/* ADMIN PANEL LOGIC */
function populateAdminInputs() {
  const b = state.branding;
  document.getElementById('editSmpName').value = b.smpName;
  document.getElementById('editServerIp').value = b.serverIp;
  document.getElementById('editWelcomeTitle').value = b.welcomeTitle;
  document.getElementById('editHeroSubtitle').value = b.heroSubtitle;
  document.getElementById('editServerVersion').value = b.serverVersion;
  document.getElementById('editServerMotd').value = b.serverMotd;
  document.getElementById('editLogoUrl').value = b.logoUrl.startsWith('data:') ? '' : b.logoUrl;
  document.getElementById('editBgUrl').value = b.bgUrl.startsWith('data:') ? '' : b.bgUrl;

  const s = state.server;
  document.getElementById('editDiscordName').value = s.discordName;
  document.getElementById('editDiscordInvite').value = s.discordInvite;
  document.getElementById('editDiscordOnline').value = s.discordOnline;
  document.getElementById('editDiscordMembers').value = s.discordMembers;
  document.getElementById('editDiscordVoice').value = s.discordVoice;
  document.getElementById('editServerOnlineCount').value = s.onlineCount;
  document.getElementById('editServerMaxCount').value = s.maxCount;
  document.getElementById('editServerStatus').value = s.status;

  document.getElementById('editAdminUser').value = state.admin.username;
  document.getElementById('editAdminPass').value = '';
}

function renderAdminLists() {
  // Players list
  const pList = document.getElementById('adminPlayersList');
  if (pList) {
    pList.innerHTML = state.players
      .map(
        (p) => `
      <div class="admin-list-item">
        <div class="admin-item-left">
          <img class="mc-head" src="${getHeadUrl(p.name)}" alt="${p.name}" onerror="this.onerror=null;this.src='${getFallbackHeadSvg(p.name)}'" />
          <div>
            <strong>${escapeHtml(p.name)}</strong>
            <div class="muted-note">${escapeHtml(p.playtime)} • ${p.deaths} deaths</div>
          </div>
        </div>
        <div class="admin-item-actions">
          <label class="muted-note">❤</label>
          <input type="number" class="mini-num-input" value="${p.hearts}" onchange="updatePlayerField(${p.id}, 'hearts', Number(this.value))" aria-label="Hearts for ${p.name}" />
          <label class="muted-note">⚔</label>
          <input type="number" class="mini-num-input" value="${p.kills}" onchange="updatePlayerField(${p.id}, 'kills', Number(this.value))" aria-label="Kills for ${p.name}" />
          <button type="button" class="glass-pill-btn" onclick="togglePlayerOnline(${p.id})">${p.online ? 'Online' : 'Offline'}</button>
          <button type="button" class="danger-glass-btn" onclick="deletePlayer(${p.id})">Delete</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  // Staff list
  const sList = document.getElementById('adminStaffList');
  if (sList) {
    sList.innerHTML = state.staff
      .map(
        (m) => `
      <div class="admin-list-item">
        <div class="admin-item-left">
          <img class="mc-head" src="${getHeadUrl(m.name)}" alt="${m.name}" onerror="this.onerror=null;this.src='${getFallbackHeadSvg(m.name)}'" />
          <div>
            <strong>${escapeHtml(m.name)}</strong>
            <span class="role-badge role-${m.role}">${m.role}</span>
            <div class="muted-note">${escapeHtml(m.bio)}</div>
          </div>
        </div>
        <div class="admin-item-actions">
          <select onchange="updateStaffRole(${m.id}, this.value)" aria-label="Role for ${m.name}">
            <option value="Owner" ${m.role === 'Owner' ? 'selected' : ''}>Owner</option>
            <option value="Administrator" ${m.role === 'Administrator' ? 'selected' : ''}>Administrator</option>
            <option value="Mod" ${m.role === 'Mod' ? 'selected' : ''}>Mod</option>
            <option value="Helper" ${m.role === 'Helper' ? 'selected' : ''}>Helper</option>
          </select>
          <button type="button" class="danger-glass-btn" onclick="deleteStaff(${m.id})">Remove</button>
        </div>
      </div>
    `
      )
      .join('');
  }
}

window.updatePlayerField = (id, field, val) => {
  const player = state.players.find((p) => p.id === id);
  if (!player) return;
  player[field] = Math.max(0, val || 0);
  saveState();
  renderOnlineAndDiscord();
  renderLeaderboard();
  showToast(`Updated ${player.name}`);
};

window.togglePlayerOnline = (id) => {
  const player = state.players.find((p) => p.id === id);
  if (!player) return;
  player.online = !player.online;
  saveState();
  renderAll();
};

window.deletePlayer = (id) => {
  state.players = state.players.filter((p) => p.id !== id);
  saveState();
  renderAll();
  showToast('Player removed');
};

window.updateStaffRole = (id, role) => {
  const member = state.staff.find((m) => m.id === id);
  if (!member) return;
  member.role = role;
  saveState();
  renderStaff();
  showToast(`Updated ${member.name} to ${role}`);
};

window.deleteStaff = (id) => {
  state.staff = state.staff.filter((m) => m.id !== id);
  saveState();
  renderAll();
  showToast('Staff member removed');
};

function openAdminModal() {
  const modal = document.getElementById('adminModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  const isAuthed = sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
  toggleAdminView(isAuthed);
}

function closeAdminModal() {
  const modal = document.getElementById('adminModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function toggleAdminView(isAuthed) {
  document.getElementById('adminLoginView').classList.toggle('hidden', isAuthed);
  document.getElementById('adminDashboardView').classList.toggle('hidden', !isAuthed);
  if (isAuthed) {
    populateAdminInputs();
    renderAdminLists();
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* EVENT LISTENERS */
document.addEventListener('DOMContentLoaded', () => {
  renderAll();

  document.getElementById('navCopyIpBtn').addEventListener('click', copyServerIp);
  document.getElementById('heroCopyIpBtn').addEventListener('click', copyServerIp);
  document.getElementById('footerCopyIpBtn').addEventListener('click', copyServerIp);

  document.getElementById('showAllPlayersBtn').addEventListener('click', () => {
    currentFilter = 'all';
    currentSearch = '';
    document.getElementById('playerSearchInput').value = '';
    document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
    renderLeaderboard();
    document.getElementById('leaderboard').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('playerSearchInput').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderLeaderboard();
  });

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderLeaderboard();
    });
  });

  // Modal Triggers
  document.getElementById('openAdminBtn').addEventListener('click', openAdminModal);
  document.getElementById('footerAdminBtn').addEventListener('click', openAdminModal);
  document.getElementById('closeAdminLoginBtn').addEventListener('click', closeAdminModal);
  document.getElementById('closeAdminDashBtn').addEventListener('click', closeAdminModal);
  document.getElementById('adminModal').addEventListener('click', (e) => {
    if (e.target.id === 'adminModal') closeAdminModal();
  });

  // Show/Hide Password
  document.getElementById('togglePwBtn').addEventListener('click', () => {
    const pw = document.getElementById('loginPassword');
    const isPw = pw.type === 'password';
    pw.type = isPw ? 'text' : 'password';
    document.getElementById('togglePwBtn').textContent = isPw ? 'Hide' : 'Show';
  });

  // Admin Login Submit
  document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('loginUsername').value.trim();
    const p = document.getElementById('loginPassword').value;
    const err = document.getElementById('loginErrorMsg');
    if (u === state.admin.username && p === state.admin.password) {
      err.textContent = '';
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      toggleAdminView(true);
      showToast(`Welcome back, ${u}!`);
    } else {
      err.textContent = 'Invalid username or password. Try rushiraj / heartsmp123';
    }
  });

  document.getElementById('adminLogoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    toggleAdminView(false);
    showToast('Logged out of Admin Panel');
  });

  // Admin Tabs
  document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.admin-tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // File Upload for Logo & Background
  document.getElementById('uploadLogoFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.branding.logoUrl = reader.result;
      saveState();
      renderBranding();
      showToast('Custom logo uploaded & applied!');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('resetLogoBtn').addEventListener('click', () => {
    state.branding.logoUrl = DEFAULT_LOGO;
    document.getElementById('editLogoUrl').value = '';
    saveState();
    renderBranding();
    showToast('Logo reset to default');
  });

  document.getElementById('uploadBgFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.branding.bgUrl = reader.result;
      saveState();
      renderBranding();
      showToast('Custom background uploaded & applied!');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('resetBgBtn').addEventListener('click', () => {
    state.branding.bgUrl = DEFAULT_BG;
    document.getElementById('editBgUrl').value = '';
    saveState();
    renderBranding();
    showToast('Background reset to default');
  });

  // Save Branding Form
  document.getElementById('brandingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.branding.smpName = document.getElementById('editSmpName').value.trim() || 'Heart SMP';
    state.branding.serverIp = document.getElementById('editServerIp').value.trim() || 'play.heartsmp.net';
    state.branding.welcomeTitle = document.getElementById('editWelcomeTitle').value.trim();
    state.branding.heroSubtitle = document.getElementById('editHeroSubtitle').value.trim();
    state.branding.serverVersion = document.getElementById('editServerVersion').value.trim();
    state.branding.serverMotd = document.getElementById('editServerMotd').value.trim();

    const logoUrlInput = document.getElementById('editLogoUrl').value.trim();
    if (logoUrlInput) state.branding.logoUrl = logoUrlInput;

    const bgUrlInput = document.getElementById('editBgUrl').value.trim();
    if (bgUrlInput) state.branding.bgUrl = bgUrlInput;

    saveState();
    renderAll();
    showToast('SMP Name, Logo & Branding saved!');
  });

  // Add Player Form
  document.getElementById('addPlayerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newPlayer = {
      id: Date.now(),
      name: document.getElementById('newPlayerName').value.trim(),
      hearts: Number(document.getElementById('newPlayerHearts').value) || 10,
      kills: Number(document.getElementById('newPlayerKills').value) || 0,
      deaths: Number(document.getElementById('newPlayerDeaths').value) || 0,
      playtime: document.getElementById('newPlayerPlaytime').value.trim() || '1h',
      online: document.getElementById('newPlayerOnline').checked
    };
    state.players.push(newPlayer);
    saveState();
    renderAll();
    e.target.reset();
    document.getElementById('newPlayerHearts').value = 20;
    document.getElementById('newPlayerOnline').checked = true;
    showToast(`Added player ${newPlayer.name}`);
  });

  // Add Staff Form
  document.getElementById('addStaffForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newStaff = {
      id: Date.now(),
      name: document.getElementById('newStaffName').value.trim(),
      role: document.getElementById('newStaffRole').value,
      bio: document.getElementById('newStaffBio').value.trim(),
      status: document.getElementById('newStaffStatus').value
    };
    state.staff.push(newStaff);
    saveState();
    renderAll();
    e.target.reset();
    showToast(`Added ${newStaff.name} (${newStaff.role})`);
  });

  // Save Discord & Server Form
  document.getElementById('discordForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.server.discordName = document.getElementById('editDiscordName').value.trim();
    state.server.discordInvite = document.getElementById('editDiscordInvite').value.trim();
    state.server.discordOnline = Number(document.getElementById('editDiscordOnline').value) || 0;
    state.server.discordMembers = Number(document.getElementById('editDiscordMembers').value) || 0;
    state.server.discordVoice = Number(document.getElementById('editDiscordVoice').value) || 0;
    state.server.onlineCount = Number(document.getElementById('editServerOnlineCount').value) || 0;
    state.server.maxCount = Number(document.getElementById('editServerMaxCount').value) || 100;
    state.server.status = document.getElementById('editServerStatus').value;
    saveState();
    renderAll();
    showToast('Discord & Server stats updated!');
  });

  // Security Form
  document.getElementById('securityForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newUser = document.getElementById('editAdminUser').value.trim();
    const newPass = document.getElementById('editAdminPass').value;
    if (newUser) state.admin.username = newUser;
    if (newPass) state.admin.password = newPass;
    saveState();
    document.getElementById('editAdminPass').value = '';
    showToast('Admin credentials updated!');
  });

  document.getElementById('resetAllDataBtn').addEventListener('click', () => {
    state = structuredClone(DEFAULT_DATA);
    saveState();
    populateAdminInputs();
    renderAll();
    showToast('All site data reset to defaults');
  });
});
