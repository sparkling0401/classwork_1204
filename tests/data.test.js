import test from 'node:test';
import assert from 'node:assert/strict';

const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key)
};

const { api } = await import('../js/data.js');
const validLink = (overrides = {}) => ({
  workTitle: 'Test Piece', composer: 'Test Composer', arranger: '', aliases: '',
  difficulty: 'beginner', category: 'classical', format: 'link',
  sourceName: 'Test Source', sourceUrl: 'https://example.org/score', licenseText: 'Permission granted for free sharing.',
  rightsConfirmed: true, fileName: '', fileType: '', fileSize: 0, youtubeUrl: '', description: '', ...overrides
});

test('公開搜尋支援大小寫、前後空白、組合篩選與公開狀態', () => {
  assert.ok(api.search({ q: '  MOONLIGHT  ' }).some(x => x.id === 'v1'));
  assert.ok(api.search({ q: 'Beethoven', difficulty: 'intermediate', category: 'classical', format: 'pdf' }).length === 0);
  assert.ok(api.search({ q: '月光', difficulty: 'intermediate', category: 'classical', format: 'pdf' }).some(x => x.id === 'v1'));
  assert.equal(api.search({ q: 'onlight' }).length, 0, '不應做任意子字串或模糊搜尋');
  assert.ok(api.search({ limit: 20 }).length <= 20);
});

test('訪客不能收藏、評分、留言、投稿或讀取管理資料', () => {
  assert.throws(() => api.toggleFavorite('v1'), /登入/);
  assert.throws(() => api.rate('v1', 5), /登入/);
  assert.throws(() => api.addComment('v1', 'hello'), /登入/);
  assert.throws(() => api.createSubmission(validLink()), /登入/);
  assert.throws(() => api.adminData(), /登入/);
});

test('模擬登入、收藏唯一性與評分更新', () => {
  api.signIn('demo-student');
  assert.equal(api.toggleFavorite('v2'), true);
  assert.equal(api.toggleFavorite('v2'), false);
  api.rate('v2', 2);
  api.rate('v2', 4);
  assert.throws(() => api.rate('v2', 5.5), /1 至 5/);
  const profile = api.getMyProfile();
  assert.equal(profile.favorites.filter(v => v.id === 'v2').length, 0);
  assert.equal(api.search({ q: '月光' })[0].ratings?.length, undefined);
});

test('留言長度、作者修改／刪除及檢舉待處理狀態', () => {
  api.addComment('v1', '前端測試留言');
  const comment = api.getWorkDetail('w1').versions.find(v => v.id === 'v1').comments.find(c => c.text === '前端測試留言');
  api.editComment(comment.id, '已修改留言');
  assert.throws(() => api.editComment(comment.id, ''), /1 至 500/);
  api.report('comment', comment.id, '其他', '測試檢舉');
  api.deleteComment(comment.id);
  assert.equal(api.getWorkDetail('w1').versions.find(v => v.id === 'v1').comments.some(c => c.id === comment.id), false);
  api.report('version', 'v2', '連結失效');
  assert.throws(() => api.report('version', 'v2', '連結失效'), /已有一筆待處理/);
});

test('投稿缺必填、權利聲明、檔案格式或大小不符時拒絕', () => {
  assert.throws(() => api.createSubmission(validLink({ licenseText: '' })), /必填/);
  assert.throws(() => api.createSubmission(validLink({ rightsConfirmed: false })), /確認/);
  assert.throws(() => api.createSubmission(validLink({ sourceUrl: 'javascript:alert(1)' })), /有效的來源網址/);
  assert.throws(() => api.createSubmission(validLink({ format: 'pdf', fileName: 'score.txt', fileType: 'text/plain', fileSize: 20 })), /PDF/);
  assert.throws(() => api.createSubmission(validLink({ format: 'pdf', fileName: 'large.pdf', fileType: 'application/pdf', fileSize: 21 * 1024 * 1024 })), /20 MB/);
});

test('投稿待審不可公開；補件重送、核准及審核日誌正常', () => {
  const submission = api.createSubmission(validLink());
  assert.equal(api.search({ q: 'Test Piece' }).length, 0);
  api.signOut();
  assert.throws(() => api.reviewSubmission(submission.id, 'published', ''), /登入/);
  api.signIn('demo-admin');
  assert.throws(() => api.reviewSubmission(submission.id, 'needs_changes', ''), /理由/);
  api.reviewSubmission(submission.id, 'needs_changes', '請補來源授權說明');
  api.signOut();
  api.signIn('demo-student');
  api.updateSubmission(submission.id, validLink({ workTitle: 'Test Piece Updated' }));
  assert.equal(api.getMyProfile().submissions.find(s => s.id === submission.id).status, 'pending');
  api.signOut();
  api.signIn('demo-admin');
  api.reviewSubmission(submission.id, 'published', '');
  assert.equal(api.search({ q: 'Test Piece Updated' }).length, 1);
  assert.ok(api.adminData().logs.some(l => l.targetId === submission.id));
});

test('管理者可處理回報、編輯內容、下架版本及管理分類／互動權限', () => {
  api.signOut();
  api.signIn('demo-student');
  assert.throws(() => api.adminData(), /管理者/);
  api.signOut();
  api.signIn('demo-admin');
  const admin = api.adminData();
  const needsInfoReport = admin.reports.find(r => r.status === 'pending' && r.targetType === 'version' && r.targetId === 'v2');
  api.resolveReport(needsInfoReport.id, 'needs_info', '請補充可連絡資訊');
  api.signOut();
  api.signIn('demo-student');
  assert.throws(() => api.report('version', 'v2', '連結失效'), /已有一筆待處理/);
  api.signOut();
  api.signIn('demo-admin');
  const currentAdmin = api.adminData();
  const report = currentAdmin.reports.find(r => r.status === 'pending' && r.targetType === 'version');
  api.resolveReport(report.id, 'source_fixed', '已更新來源');
  api.editWork('w2', { title: 'River Flows in You Test', composer: 'Yiruma', description: 'Updated', category: 'pop' });
  api.editVersion('v1', { arranger: '測試編曲', difficulty: 'advanced', sourceName: 'New Source', sourceUrl: 'https://example.org/new', licenseText: 'Updated license' });
  api.setVersionStatus('v1', 'unpublished', '測試下架');
  assert.equal(api.search({ q: '月光' }).some(v => v.id === 'v1'), false);
  api.setVersionStatus('v1', 'published', '測試重新公開');
  const cats = structuredClone(api.getCategories()); cats.types[0].name = '古典測試'; cats.types[0].enabled = false; api.updateCategories(cats);
  assert.equal(api.getCategories().types[0].enabled, false);
  api.toggleUser('demo-student');
  api.signOut();
  assert.throws(() => api.signIn('demo-student'), /無法使用互動功能/);
  api.signIn('demo-admin');
  const finalLogs = api.adminData().logs;
  assert.ok(finalLogs.length >= 5);
});

test('事件統計將 PDF 下載與外部點擊分開', () => {
  api.signIn('demo-admin');
  const before = api.metrics();
  api.recordEvent('v2', 'external_click');
  api.recordEvent('v5', 'pdf_download');
  const after = api.metrics();
  assert.equal(after.externalClicks, before.externalClicks + 1);
  assert.equal(after.downloads, before.downloads + 1);
});

test('Firebase 使用者由 Auth 狀態提供，不能透過示範登入升權', () => {
  api.signOut();
  api.setFirebaseAuthMode(true);
  assert.throws(() => api.signIn('demo-admin'), /不提供示範帳號/);
  const user = api.setFirebaseUser({ uid: 'firebase-user-1', displayName: 'Google 使用者', email: 'person@example.com', photoURL: 'https://example.com/avatar.png' });
  assert.equal(api.getSession().uid, 'firebase-user-1');
  assert.equal(user.email, 'person@example.com');
  assert.equal(api.isAdmin(), false);
  assert.equal(api.toggleFavorite('v1'), true);
  assert.equal(api.isFavorite('v1'), true, 'Firebase Auth 使用者的收藏狀態能正確呈現');
  api.setFirebaseUser(null);
  assert.equal(api.getSession(), null);
  api.setFirebaseAuthMode(false);
});
