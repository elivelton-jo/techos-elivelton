const TOKEN_KEY = 'techos_token';
export function getToken() { return localStorage.getItem(TOKEN_KEY); }
export function saveToken(token) { localStorage.setItem(TOKEN_KEY, token); }
export function clearSession() { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem('techos_user'); }
export function requireSession() { if (!getToken()) location.replace('/login.html'); }
export function logout() { clearSession(); location.replace('/login.html'); }
export async function api(path, options = {}) {
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}), ...(options.headers || {}) };
  const response = await fetch(`/api${path}`, { ...options, headers });
  let body; try { body = await response.json(); } catch { body = null; }
  if (response.status === 401 && !path.endsWith('/auth/login')) { clearSession(); location.replace('/login.html'); }
  if (!response.ok || body?.sucesso === false) throw new Error(body?.mensagem || `Erro HTTP ${response.status}`);
  return body?.dados;
}
export function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function formatDate(value) { if (!value) return '—'; const d = new Date(value); return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('pt-BR'); }
export function statusLabel(status) { return ({ ABERTA:'Aberta', EM_ANDAMENTO:'Em andamento', CONCLUIDA:'Concluída' })[status] || status; }
export function bindLogout() { document.getElementById('logout-button')?.addEventListener('click', logout); }
