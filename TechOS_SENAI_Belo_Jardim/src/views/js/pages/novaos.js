import { api, requireSession, bindLogout } from '../services/api.js';
requireSession(); bindLogout();
const clienteSelect = document.getElementById('clienteId'); const equipamentoSelect = document.getElementById('equipamentoId'); const message = document.getElementById('os-message');
let equipamentos = [];
async function loadOptions() {
  try {
    const [clientes, eqs] = await Promise.all([api('/clientes'), api('/equipamentos')]); equipamentos = eqs;
    clientes.forEach(c => clienteSelect.add(new Option(c.nome, c.id)));
    clienteSelect.addEventListener('change', filterEquipment); filterEquipment();
  } catch (e) { message.textContent = e.message; }
}
function filterEquipment() { const clientId = Number(clienteSelect.value); equipamentoSelect.innerHTML = '<option value="">Selecione um equipamento</option>'; equipamentos.filter(e => !clientId || Number(e.clienteId) === clientId).forEach(e => equipamentoSelect.add(new Option(`${e.modelo} — ${e.cliente}`, e.id))); }
document.getElementById('os-form').addEventListener('submit', async (event) => {
  event.preventDefault(); const form = event.currentTarget; const button = form.querySelector('button'); button.disabled = true;
  try { const os = await api('/os', { method:'POST', body:JSON.stringify({ clienteId:Number(clienteSelect.value), equipamentoId:Number(equipamentoSelect.value), descricaoDefeito:document.getElementById('descricaoDefeito').value, valorServico:Number(document.getElementById('valorServico').value || 0) }) }); message.textContent = `Ordem #OS-${String(os.id).padStart(4,'0')} criada.`; message.className = 'form-message success'; form.reset(); }
  catch (e) { message.textContent = e.message; } finally { button.disabled = false; }
});
loadOptions();
