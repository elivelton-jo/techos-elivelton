import { escapeHtml, formatDate, statusLabel } from '../services/api.js';
export function renderOsRow(os) {
  const status = String(os.status || '').toLowerCase();
  return `<tr><td><strong>#OS-${String(os.id).padStart(4,'0')}</strong></td><td><strong>${escapeHtml(os.cliente)}</strong><br><small>${escapeHtml(os.equipamento)}</small></td><td>${escapeHtml(os.descricaoDefeito || '—')}</td><td>${formatDate(os.criadoEm)}</td><td><span class="badge badge-${status}">${statusLabel(os.status)}</span></td><td><select class="action-select" data-os-id="${Number(os.id)}" aria-label="Atualizar status da ordem ${Number(os.id)}"><option value="">Atualizar</option><option value="ABERTA">Aberta</option><option value="EM_ANDAMENTO">Em andamento</option><option value="CONCLUIDA">Concluída</option></select></td></tr>`;
}
