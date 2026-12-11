const KEY = 'pianopile-demo-v1';
const now = Date.now();
const daysAgo = (n) => new Date(now - n * 86400000).toISOString();

const seed = {
  session: null,
  users: [
    { uid: 'demo-student', displayName: '林同學', email: 'student@example.com', photoURL: '', status: 'active', createdAt: daysAgo(20) },
    { uid: 'demo-admin', displayName: '平台管理者', email: 'admin@example.com', photoURL: '', status: 'active', createdAt: daysAgo(90) }
  ],
  admins: ['demo-admin'],
  categories: {
    difficulties: [{ id: 'beginner', name: '初級', enabled: true }, { id: 'intermediate', name: '中級', enabled: true }, { id: 'advanced', name: '高級', enabled: true }],
    types: [{ id: 'classical', name: '古典', enabled: true }, { id: 'pop', name: '流行', enabled: true }, { id: 'anime', name: '動漫', enabled: true }]
  },
  works: [
    { id: 'w1', title: '月光奏鳴曲', aliases: ['Moonlight Sonata'], composer: 'Ludwig van Beethoven', composerAliases: ['貝多芬'], category: 'classical', description: '貝多芬第十四號鋼琴奏鳴曲，第一樂章以沉靜的琶音聞名。', createdAt: daysAgo(18) },
    { id: 'w2', title: 'River Flows in You', aliases: ['River Flows In You'], composer: 'Yiruma', composerAliases: ['李閏珉'], category: 'pop', description: '韓國作曲家 Yiruma 的代表鋼琴作品。', createdAt: daysAgo(10) },
    { id: 'w3', title: '千本櫻', aliases: ['Senbonzakura'], composer: '黒うさP', composerAliases: ['WhiteFlame'], category: 'anime', description: '節奏鮮明的 VOCALOID 經典曲目。', createdAt: daysAgo(4) },
    { id: 'w4', title: 'Für Elise', aliases: ['給愛麗絲'], composer: 'Ludwig van Beethoven', composerAliases: ['貝多芬'], category: 'classical', description: '常見的鋼琴獨奏小品，適合練習不同段落。', createdAt: daysAgo(2) },
    { id: 'w5', title: 'One Summer’s Day', aliases: ['あの夏へ', '那年夏天'], composer: 'Joe Hisaishi', composerAliases: ['久石讓'], category: 'anime', description: '電影《神隱少女》配樂中的鋼琴曲。', createdAt: daysAgo(1) }
  ],
  versions: [
    { id: 'v1', workId: 'w1', arranger: '簡編版', difficulty: 'intermediate', format: 'pdf', sourceName: '譜集社群投稿（繁體中文）', sourceUrl: 'https://example.com/moonlight', storagePath: 'demo/moonlight.pdf', fileName: 'moonlight-sonata.pdf', fileSize: 1240000, licenseText: '依投稿者聲明，此版本可於本平台免費分享與下載。', rightsConfirmedBy: 'demo-student', status: 'published', submittedBy: 'demo-student', approvedBy: 'demo-admin', approvedAt: daysAgo(16), createdAt: daysAgo(17), youtubeUrl: 'https://www.youtube.com/watch?v=4Tr0otuiQuU', youtubePurpose: '演奏示範' },
    { id: 'v2', workId: 'w1', arranger: '', difficulty: 'advanced', format: 'link', sourceName: 'IMSLP 國際樂譜資料庫（英文來源）', sourceUrl: 'https://imslp.org/wiki/Piano_Sonata_No.14,_Op.27_No.2_(Beethoven,_Ludwig_van)', licenseText: '請依來源頁面標示的授權條款使用。', status: 'published', submittedBy: 'demo-student', approvedBy: 'demo-admin', approvedAt: daysAgo(8), createdAt: daysAgo(9) },
    { id: 'v3', workId: 'w2', arranger: '原曲版', difficulty: 'beginner', format: 'link', sourceName: 'Yiruma 官方網站（英文來源）', sourceUrl: 'https://www.yiruma.com/', licenseText: '來源頁面提供資訊；使用前請確認原站授權。', status: 'published', submittedBy: 'demo-student', approvedBy: 'demo-admin', approvedAt: daysAgo(9), createdAt: daysAgo(9), youtubeUrl: 'https://www.youtube.com/watch?v=7maJOI3QMu0', youtubePurpose: '演奏示範' },
    { id: 'v4', workId: 'w3', arranger: '', difficulty: 'advanced', format: 'pdf', sourceName: '創作者公開分享', sourceUrl: 'https://example.com/senbonzakura', storagePath: 'demo/senbonzakura.pdf', fileName: 'senbonzakura-piano.pdf', fileSize: 860000, licenseText: '創作者同意以免費方式分享此編曲。', status: 'published', submittedBy: 'demo-student', approvedBy: 'demo-admin', approvedAt: daysAgo(3), createdAt: daysAgo(3) },
    { id: 'v5', workId: 'w4', arranger: '', difficulty: 'beginner', format: 'pdf', sourceName: 'IMSLP 公共領域樂譜（英文來源）', sourceUrl: 'https://imslp.org/wiki/Bagatelle_in_A_minor,_WoO_59_(Beethoven,_Ludwig_van)', storagePath: 'demo/fur-elise.pdf', fileName: 'fur-elise.pdf', fileSize: 700000, licenseText: '樂曲已屬公共領域；此掃描檔依來源頁說明提供。', status: 'published', submittedBy: 'demo-student', approvedBy: 'demo-admin', approvedAt: daysAgo(1), createdAt: daysAgo(1) },
    { id: 'v6', workId: 'w5', arranger: '簡易編曲', difficulty: 'intermediate', format: 'link', sourceName: '吉卜力工作室官方網站（日文來源）', sourceUrl: 'https://www.ghibli.jp/', licenseText: '請依來源及權利人條款使用。', status: 'published', submittedBy: 'demo-student', approvedBy: 'demo-admin', approvedAt: daysAgo(0), createdAt: daysAgo(0) }
  ],
  submissions: [
    { id: 's1', workId: 'w2', submitterUid: 'demo-student', versionDraft: { workTitle: 'River Flows in You', composer: 'Yiruma', category: 'pop', difficulty: 'intermediate', format: 'link', sourceName: 'Yiruma Official', sourceUrl: 'https://www.yiruma.com/', licenseText: '待確認來源授權', rightsConfirmed: true }, status: 'needs_changes', reviewerUid: 'demo-admin', reviewNote: '請補充此來源頁面與樂譜版本的關聯說明。', reviewHistory: [{ status: 'needs_changes', note: '請補充此來源頁面與樂譜版本的關聯說明。', at: daysAgo(2), reviewerUid: 'demo-admin' }], createdAt: daysAgo(5), updatedAt: daysAgo(2) }
  ],
  favorites: [{ uid: 'demo-student', versionId: 'v1', createdAt: daysAgo(6) }],
  ratings: [{ uid: 'demo-student', versionId: 'v1', value: 5, createdAt: daysAgo(4), updatedAt: daysAgo(4) }, { uid: 'demo-student', versionId: 'v2', value: 4, createdAt: daysAgo(4), updatedAt: daysAgo(4) }],
  comments: [{ id: 'c1', uid: 'demo-student', versionId: 'v1', text: '第一樂章的指法標示很清楚，練習起來很順手。', status: 'visible', createdAt: daysAgo(2), updatedAt: daysAgo(2) }],
  reports: [{ id: 'r1', uid: 'demo-student', targetType: 'version', targetId: 'v3', reason: '連結失效', details: '目前來源頁面似乎無法開啟。', status: 'pending', createdAt: daysAgo(1) }, { id: 'r2', uid: 'demo-student', targetType: 'comment', targetId: 'c1', reason: '其他', details: '示範檢舉項目', status: 'pending', createdAt: daysAgo(0) }],
  events: [{ versionId: 'v1', eventType: 'pdf_download', createdAt: daysAgo(3) }, { versionId: 'v1', eventType: 'pdf_download', createdAt: daysAgo(1) }, { versionId: 'v2', eventType: 'external_click', createdAt: daysAgo(2) }, { versionId: 'v3', eventType: 'external_click', createdAt: daysAgo(1) }],
  logs: [], disabledUsers: []
};

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.works) {
      const legacyNames = { v1: '譜集社群投稿', v2: 'IMSLP', v3: 'Yiruma Official', v5: '公共領域樂譜', v6: 'Studio Ghibli' };
      for (const version of saved.versions || []) {
        const initial = seed.versions.find(item => item.id === version.id);
        if (initial && version.sourceName === legacyNames[version.id]) version.sourceName = initial.sourceName;
      }
      localStorage.setItem(KEY, JSON.stringify(saved));
      return saved;
    }
  } catch { /* start from demo data */ }
  localStorage.setItem(KEY, JSON.stringify(seed));
  return structuredClone(seed);
}
let db = load();
let firebaseAuthMode = false;
let firebaseSession = null;
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
const id = (prefix) => `${prefix}${Math.random().toString(36).slice(2, 9)}`;
const activeUser = () => firebaseAuthMode ? firebaseSession : db.session;
const requireUser = () => { const user = activeUser(); if (!user) throw new Error('請先登入後再繼續。'); if (!firebaseAuthMode && db.disabledUsers.includes(user.uid)) throw new Error('此帳號目前無法使用互動功能。'); return user; };
const requireAdmin = () => { const u = requireUser(); if (!db.admins.includes(u.uid)) throw new Error('此操作僅限管理者。'); return u; };
const getWork = (workId) => db.works.find(w => w.id === workId);
const getVersion = (versionId) => db.versions.find(v => v.id === versionId);
const audit = (admin, action, targetType, targetId, before, after, reason = '') => db.logs.unshift({ id: id('log'), adminUid: admin.uid, action, targetType, targetId, beforeSummary: before, afterSummary: after, reason, createdAt: new Date().toISOString() });
const normalize = (value) => String(value || '').trim().toLocaleLowerCase();

export const api = {
  getSession: () => activeUser(),
  signIn: (uid) => { if (firebaseAuthMode) throw new Error('Firebase 登入啟用時不提供示範帳號登入。'); const user = db.users.find(u => u.uid === uid); if (!user) throw new Error('找不到示範帳號。'); if (db.disabledUsers.includes(uid)) throw new Error('此帳號目前無法使用互動功能。'); db.session = { ...user }; save(); return db.session; },
  signOut: () => { firebaseSession = null; db.session = null; save(); },
  setFirebaseAuthMode: (enabled) => { firebaseAuthMode = !!enabled; firebaseSession = null; if (firebaseAuthMode && db.session) { db.session = null; save(); } },
  setFirebaseUser: (user) => { firebaseAuthMode = true; firebaseSession = user ? { uid: user.uid, displayName: user.displayName || user.email || 'Google 使用者', email: user.email || '', photoURL: user.photoURL || '', status: 'active', createdAt: user.metadata?.creationTime || new Date().toISOString(), authProvider: 'google' } : null; return firebaseSession; },
  isFirebaseAuthMode: () => firebaseAuthMode,
  isAdmin: () => !firebaseAuthMode && !!activeUser() && db.admins.includes(activeUser().uid),
  search: ({ q = '', difficulty = '', category = '', format = '', limit = 20 } = {}) => {
    const term = normalize(q);
    return db.versions.filter(v => v.status === 'published').map(v => ({ ...v, work: getWork(v.workId) })).filter(v => {
      const w = v.work; if (!w) return false;
      const words = [w.title, ...(w.aliases || []), w.composer, ...(w.composerAliases || [])].map(normalize);
      return (!term || words.some(word => word === term || word.startsWith(term))) && (!difficulty || v.difficulty === difficulty) && (!category || w.category === category) && (!format || v.format === format);
    }).sort((a, b) => (b.approvedAt || b.createdAt).localeCompare(a.approvedAt || a.createdAt)).slice(0, limit);
  },
  latest: (limit = 6) => api.search({ limit }),
  getWorkDetail: (workId) => { const work = getWork(workId); if (!work) return null; const versions = db.versions.filter(v => v.workId === workId && v.status === 'published').map(v => ({ ...v, ratings: db.ratings.filter(r => r.versionId === v.id), comments: db.comments.filter(c => c.versionId === v.id && c.status === 'visible') })); return { ...work, versions }; },
  getCategories: () => db.categories,
  getUser: (uid) => db.users.find(u => u.uid === uid) || (activeUser()?.uid === uid ? activeUser() : undefined),
  isFavorite: (versionId) => { const user = activeUser(); return !!user && db.favorites.some(f => f.uid === user.uid && f.versionId === versionId); },
  toggleFavorite: (versionId) => { const u = requireUser(); const v = getVersion(versionId); if (!v || v.status !== 'published') throw new Error('此版本目前無法收藏。'); const i = db.favorites.findIndex(f => f.uid === u.uid && f.versionId === versionId); if (i >= 0) db.favorites.splice(i, 1); else db.favorites.push({ uid: u.uid, versionId, createdAt: new Date().toISOString() }); save(); return i < 0; },
  getMyProfile: () => { const u = requireUser(); return { favorites: db.favorites.filter(f => f.uid === u.uid).map(f => getVersion(f.versionId)).filter(v => v?.status === 'published').map(v => ({ ...v, work: getWork(v.workId) })), submissions: db.submissions.filter(s => s.submitterUid === u.uid).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) }; },
  createSubmission: (form) => { const u = requireUser(); validateSubmission(form); const item = { id: id('s'), workId: form.workId || null, submitterUid: u.uid, versionDraft: { ...form }, status: 'pending', reviewerUid: null, reviewNote: '', reviewHistory: [{ status: 'pending', note: '投稿已送出，等待管理者審核。', at: new Date().toISOString(), reviewerUid: null }], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }; db.submissions.unshift(item); save(); return item; },
  updateSubmission: (submissionId, form) => { const u = requireUser(); const s = db.submissions.find(x => x.id === submissionId && x.submitterUid === u.uid); if (!s || s.status !== 'needs_changes') throw new Error('目前無法補充此投稿。'); validateSubmission(form); s.versionDraft = { ...form }; s.status = 'pending'; s.updatedAt = new Date().toISOString(); s.reviewHistory.push({ status: 'pending', note: '投稿者已補充資料並重新送審。', at: s.updatedAt, reviewerUid: null }); save(); return s; },
  recordEvent: (versionId, eventType) => { const v = getVersion(versionId); if (!v || v.status !== 'published') throw new Error('此版本目前無法使用。'); db.events.push({ versionId, eventType, createdAt: new Date().toISOString() }); save(); },
  rate: (versionId, value) => { const u = requireUser(); const v = getVersion(versionId); if (!v || v.status !== 'published') throw new Error('此版本目前無法評分。'); const n = Number(value); if (!Number.isInteger(n) || n < 1 || n > 5) throw new Error('請選擇 1 至 5 分。'); const existing = db.ratings.find(r => r.uid === u.uid && r.versionId === versionId); if (existing) { existing.value = n; existing.updatedAt = new Date().toISOString(); } else db.ratings.push({ uid: u.uid, versionId, value: n, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }); save(); },
  addComment: (versionId, text) => { const u = requireUser(); const v = getVersion(versionId); const value = String(text || '').trim(); if (!v || v.status !== 'published') throw new Error('此版本目前無法留言。'); if (value.length < 1 || value.length > 500) throw new Error('留言需為 1 至 500 字。'); db.comments.unshift({ id: id('c'), uid: u.uid, versionId, text: value, status: 'visible', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }); save(); },
  editComment: (commentId, text) => { const u = requireUser(); const c = db.comments.find(x => x.id === commentId && x.uid === u.uid && x.status === 'visible'); const value = String(text || '').trim(); if (!c) throw new Error('只能修改自己的公開留言。'); if (value.length < 1 || value.length > 500) throw new Error('留言需為 1 至 500 字。'); c.text = value; c.updatedAt = new Date().toISOString(); save(); },
  deleteComment: (commentId) => { const u = requireUser(); const c = db.comments.find(x => x.id === commentId && x.uid === u.uid && x.status === 'visible'); if (!c) throw new Error('只能刪除自己的公開留言。'); c.status = 'deleted'; c.deletedAt = new Date().toISOString(); save(); },
  report: (targetType, targetId, reason, details = '') => { const u = requireUser(); if (targetType === 'version' && db.reports.some(r => r.uid === u.uid && r.targetType === targetType && r.targetId === targetId && ['pending', 'needs_info'].includes(r.status))) throw new Error('已有一筆待處理的回報。'); if (!reason) throw new Error('請選擇原因。'); db.reports.unshift({ id: id('r'), uid: u.uid, targetType, targetId, reason, details: String(details).trim(), status: 'pending', createdAt: new Date().toISOString() }); save(); },
  adminData: () => { requireAdmin(); return { submissions: db.submissions, reports: db.reports, comments: db.comments, versions: db.versions.map(v => ({ ...v, work: getWork(v.workId) })), works: db.works, categories: db.categories, users: db.users, disabledUsers: db.disabledUsers, logs: db.logs, events: db.events }; },
  reviewSubmission: (submissionId, status, note) => { const a = requireAdmin(); const s = db.submissions.find(x => x.id === submissionId); if (!s) throw new Error('找不到投稿。'); if (s.status !== 'pending') throw new Error('目前只有待審核投稿可處理。'); if (!['published', 'needs_changes', 'rejected'].includes(status)) throw new Error('無效的審核狀態。'); if (status !== 'published' && !String(note).trim()) throw new Error('補件或拒絕時請填寫理由。'); const before = s.status; s.status = status; s.reviewerUid = a.uid; s.reviewNote = String(note || '').trim() || '審核通過'; s.updatedAt = new Date().toISOString(); s.reviewHistory.push({ status, note: s.reviewNote, at: s.updatedAt, reviewerUid: a.uid }); if (status === 'published') publishDraft(s, a); audit(a, `投稿${status === 'published' ? '核准' : status === 'needs_changes' ? '退回補件' : '拒絕'}`, 'submission', s.id, before, status, s.reviewNote); save(); },
  moderateComment: (commentId, status, reason) => { const a = requireAdmin(); const c = db.comments.find(x => x.id === commentId); if (!c || !['hidden', 'deleted', 'visible'].includes(status)) throw new Error('無法處理此留言。'); const before = c.status; c.status = status; if (status === 'deleted') c.deletedAt = new Date().toISOString(); audit(a, `留言${status === 'hidden' ? '隱藏' : status === 'deleted' ? '刪除' : '重新公開'}`, 'comment', c.id, before, status, reason); save(); },
  resolveReport: (reportId, resolution, note = '') => { const a = requireAdmin(); const r = db.reports.find(x => x.id === reportId); if (!r) throw new Error('找不到回報。'); const before = r.status; const next = resolution === 'needs_info' ? 'needs_info' : 'resolved'; r.status = next; r.resolution = resolution; r.assignedAdminUid = a.uid; r.updatedAt = new Date().toISOString(); if (next === 'resolved') r.resolvedAt = r.updatedAt; r.details = [r.details, note].filter(Boolean).join('\n管理處理：'); audit(a, `回報處理：${resolution}`, 'report', r.id, before, next, note || resolution); if (resolution === 'unpublish' && r.targetType === 'version') { const v = getVersion(r.targetId); if (v) { const versionBefore = v.status; v.status = 'unpublished'; v.updatedAt = r.updatedAt; audit(a, '依回報下架版本', 'version', v.id, versionBefore, v.status, note || resolution); } } save(); },
  setVersionStatus: (versionId, status, reason = '') => { const a = requireAdmin(); const v = getVersion(versionId); if (!v || !['published', 'unpublished'].includes(status)) throw new Error('無法更新版本。'); if (status === 'unpublished' && !reason.trim()) throw new Error('下架時請填寫理由。'); const before = v.status; v.status = status; audit(a, status === 'published' ? '重新公開版本' : '下架版本', 'version', v.id, before, status, reason); save(); },
  updateCategories: (categories) => { const a = requireAdmin(); const before = JSON.stringify(db.categories); for (const group of ['difficulties', 'types']) for (const c of categories[group]) { const original = db.categories[group].find(x => x.id === c.id); if (original) { original.enabled = !!c.enabled; if (String(c.name || '').trim()) original.name = String(c.name).trim().slice(0, 30); } } audit(a, '更新分類名稱與顯示狀態', 'categories', 'fixed-categories', before, JSON.stringify(db.categories)); save(); },
  editVersion: (versionId, changes) => { const a = requireAdmin(); const v = getVersion(versionId); if (!v) throw new Error('找不到版本。'); const before = JSON.stringify({ arranger: v.arranger, difficulty: v.difficulty, sourceName: v.sourceName, sourceUrl: v.sourceUrl, licenseText: v.licenseText }); const sourceName = String(changes.sourceName || '').trim(); const licenseText = String(changes.licenseText || '').trim(); const arranger = String(changes.arranger || '').trim(); if (!['beginner', 'intermediate', 'advanced'].includes(changes.difficulty)) throw new Error('請選擇有效的難度。'); let sourceUrl; try { const u = new URL(String(changes.sourceUrl || '').trim()); if (!['http:', 'https:'].includes(u.protocol)) throw 0; sourceUrl = u.href; } catch { throw new Error('請填寫有效的來源網址。'); } if (!sourceName || !licenseText) throw new Error('來源名稱及授權說明不可空白。'); Object.assign(v, { arranger, difficulty: changes.difficulty, sourceName, sourceUrl, licenseText, updatedAt: new Date().toISOString() }); audit(a, '編輯公開版本資料', 'version', v.id, before, JSON.stringify({ arranger, difficulty: v.difficulty, sourceName, sourceUrl, licenseText })); save(); },
  editWork: (workId, changes) => { const a = requireAdmin(); const w = getWork(workId); if (!w) throw new Error('找不到曲目。'); const title = String(changes.title || '').trim(); const composer = String(changes.composer || '').trim(); const description = String(changes.description || '').trim(); if (!title || !composer) throw new Error('曲名與作曲者不可空白。'); if (!['classical', 'pop', 'anime'].includes(changes.category)) throw new Error('請選擇有效的曲目類型。'); const before = JSON.stringify({ title: w.title, composer: w.composer, category: w.category, description: w.description }); Object.assign(w, { title, composer, category: changes.category, description, updatedAt: new Date().toISOString() }); audit(a, '編輯公開曲目', 'work', w.id, before, JSON.stringify({ title, composer, category: w.category, description })); save(); },
  toggleUser: (uid) => { const a = requireAdmin(); if (db.admins.includes(uid)) throw new Error('管理者帳號不可停用。'); const user = db.users.find(u => u.uid === uid); if (!user) throw new Error('找不到使用者。'); const before = db.disabledUsers.includes(uid) ? 'disabled' : 'active'; if (before === 'disabled') db.disabledUsers = db.disabledUsers.filter(x => x !== uid); else db.disabledUsers.push(uid); const after = before === 'disabled' ? 'active' : 'disabled'; audit(a, `使用者互動權限${after === 'active' ? '恢復' : '停用'}`, 'user', uid, before, after); save(); },
  metrics: (from = '') => { requireAdmin(); const events = db.events.filter(e => !from || e.createdAt.slice(0, 10) >= from); return { published: db.versions.filter(v => v.status === 'published').length, pending: db.submissions.filter(s => s.status === 'pending').length, needsChanges: db.submissions.filter(s => s.status === 'needs_changes').length, rejected: db.submissions.filter(s => s.status === 'rejected').length, downloads: events.filter(e => e.eventType === 'pdf_download').length, externalClicks: events.filter(e => e.eventType === 'external_click').length, byDifficulty: Object.fromEntries(db.categories.difficulties.map(c => [c.name, db.versions.filter(v => v.status === 'published' && v.difficulty === c.id).length])), byType: Object.fromEntries(db.categories.types.map(c => [c.name, db.versions.filter(v => v.status === 'published' && getWork(v.workId)?.category === c.id).length])) }; }
};

function validateSubmission(f) {
  const required = ['workTitle', 'composer', 'difficulty', 'category', 'sourceName', 'sourceUrl', 'licenseText'];
  for (const key of required) if (!String(f[key] || '').trim()) throw new Error('請完整填寫所有必填欄位。');
  if (!f.rightsConfirmed) throw new Error('請確認你有權提交並分享此內容。');
  if (!['beginner', 'intermediate', 'advanced'].includes(f.difficulty) || !['classical', 'pop', 'anime'].includes(f.category)) throw new Error('請選擇有效的難度及曲目類型。');
  if (!['pdf', 'link'].includes(f.format)) throw new Error('請選擇 PDF 或外部連結。');
  try { const u = new URL(f.sourceUrl); if (!['http:', 'https:'].includes(u.protocol)) throw 0; } catch { throw new Error('請輸入有效的來源網址。'); }
  if (f.format === 'pdf' && (!f.fileName || f.fileType !== 'application/pdf' || f.fileSize > 20 * 1024 * 1024)) throw new Error('僅接受 20 MB 以內的 PDF 檔案。');
  if (f.youtubeUrl) { try { const u = new URL(f.youtubeUrl); if (!['http:', 'https:'].includes(u.protocol) || !/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(u.hostname)) throw 0; } catch { throw new Error('請輸入有效的 YouTube 網址。'); } }
}
function publishDraft(s, admin) {
  const f = s.versionDraft; let work = s.workId && getWork(s.workId);
  if (!work) work = db.works.find(w => normalize(w.title) === normalize(f.workTitle) && normalize(w.composer) === normalize(f.composer));
  if (!work) { work = { id: id('w'), title: f.workTitle, aliases: f.aliases ? [f.aliases] : [], composer: f.composer, composerAliases: [], category: f.category, description: f.description || '', createdAt: new Date().toISOString() }; db.works.push(work); }
  else { work.category = f.category; if (f.description) work.description = f.description; }
  const existing = db.versions.find(v => v.submissionId === s.id); const version = { id: existing?.id || id('v'), workId: work.id, arranger: f.arranger || '', difficulty: f.difficulty, format: f.format, sourceName: f.sourceName, sourceUrl: f.sourceUrl, storagePath: f.format === 'pdf' ? `demo/${s.id}/${f.fileName}` : '', fileName: f.fileName || '', fileSize: f.fileSize || 0, licenseText: f.licenseText, rightsConfirmedBy: s.submitterUid, rightsConfirmedAt: s.updatedAt, youtubeUrl: f.youtubeUrl || '', youtubePurpose: f.youtubePurpose || '', status: 'published', submittedBy: s.submitterUid, approvedBy: admin.uid, approvedAt: new Date().toISOString(), createdAt: existing?.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString(), submissionId: s.id };
  if (existing) Object.assign(existing, version); else db.versions.unshift(version);
}
