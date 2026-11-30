import { api, requireSession, bindLogout, escapeHtml, formatDate, statusLabel } from '../services/api.js';
import { renderOsRow } from '../components/osCard.js';
requireSession(); bindLogout();
const message = document.getElementById('dashboard-message'); let allOrders = [];
const user = JSON.parse(localStorage.getItem('techos_user') || '{}');
document.getElementById('user-name').textContent = user.nome || 'Equipe TechServices';
document.getElementById('welcome-name').textContent = (user.nome || 'equipe').split(' ')[0];
function showOrders() {
  const status = document.getElementById('status-filter').value;
  const query = document.getElementById('search-os').value.toLowerCase();
  const filtered = allOrders.filter(os => (!status || os.status === status) && (`${os.id} ${os.cliente} ${os.equipamento}`.toLowerCase().includes(query)));
  document.getElementById('os-table').innerHTML = filtered.length ? filtered.map(renderOsRow).join('') : '<tr><td colspan="6" class="empty-state">Nenhuma ordem encontrada.</td></tr>';
}
async function load() {
  try {
    const [summary, orders] = await Promise.all([api('/dashboard'), api('/os')]);
    document.getElementById('stat-total').textContent = summary.ordens.total || 0;
    document.getElementById('stat-open').textContent = summary.ordens.abertas || 0;
    document.getElementById('stat-progress').textContent = summary.ordens.emAndamento || 0;
    document.getElementById('stat-done').textContent = summary.ordens.concluidas || 0;
    document.getElementById('stat-clients').textContent = summary.totalClientes || 0;
    allOrders = orders; showOrders();
  } catch (error) { message.textContent = error.message; }
}
document.getElementById('status-filter').addEventListener('change', showOrders);
document.getElementById('search-os').addEventListener('input', showOrders);
document.getElementById('os-table').addEventListener('change', async (event) => {
  const select = event.target.closest('[data-os-id]'); if (!select || !select.value) return;
  try { await api(`/os/${select.dataset.osId}`, { method:'PUT', body:JSON.stringify({ status:select.value }) }); message.textContent = 'Status atualizado com sucesso.'; message.className = 'form-message success'; await load(); }
  catch (error) { message.textContent = error.message; }
});
load();
