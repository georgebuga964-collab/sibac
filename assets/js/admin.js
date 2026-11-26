/**
 * S.I.B.A.C Operations Portal Dashboard Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initDashboard();
});

let currentInquiries = [];
let currentEmergencies = [];

async function initDashboard() {
  setupTabs();
  await loadData();

  document.getElementById('btn-refresh')?.addEventListener('click', loadData);
}

function setupTabs() {
  const btnInq = document.getElementById('btn-tab-inquiries');
  const btnEmerg = document.getElementById('btn-tab-emergency');
  const viewInq = document.getElementById('view-inquiries');
  const viewEmerg = document.getElementById('view-emergency');

  btnInq?.addEventListener('click', () => {
    btnInq.className = 'px-4 py-2 text-xs font-bold rounded-lg bg-amber-500 text-slate-950 transition';
    btnEmerg.className = 'px-4 py-2 text-xs font-bold rounded-lg bg-navy-900 text-slate-300 border border-slate-700 hover:text-white transition';
    viewInq.classList.remove('hidden');
    viewEmerg.classList.add('hidden');
  });

  btnEmerg?.addEventListener('click', () => {
    btnEmerg.className = 'px-4 py-2 text-xs font-bold rounded-lg bg-red-600 text-white transition';
    btnInq.className = 'px-4 py-2 text-xs font-bold rounded-lg bg-navy-900 text-slate-300 border border-slate-700 hover:text-white transition';
    viewEmerg.classList.remove('hidden');
    viewInq.classList.add('hidden');
  });
}

async function loadData() {
  // 1. Fetch Inquiries
  try {
    const res = await fetch('/api/inquiries');
    if (res.ok) {
      const data = await res.json();
      currentInquiries = data.data || [];
    } else {
      throw new Error('API unavailable');
    }
  } catch (e) {
    // Local storage fallback
    const local = JSON.parse(localStorage.getItem('sibac_inquiries') || '[]');
    currentInquiries = local.filter(x => x.type === 'quote_inquiry' || !x.type);
    if (!currentInquiries.length) {
      currentInquiries = [
        {
          id: 'INQ-M1A92K-104',
          name: 'Marcus Teva',
          email: 'm.teva@pacificcivil.sb',
          phone: '+677 7492100',
          service: 'Land UXO Clearance',
          location: 'North Guadalcanal (12 Hectares)',
          message: 'Clearance down to 3m required before earthmoving.',
          status: 'Under Technical Review',
          submittedAt: new Date().toISOString()
        }
      ];
    }
  }

  // 2. Fetch Emergency Reports
  try {
    const res = await fetch('/api/emergency-reports');
    if (res.ok) {
      const data = await res.json();
      currentEmergencies = data.data || [];
    } else {
      throw new Error('API unavailable');
    }
  } catch (e) {
    const local = JSON.parse(localStorage.getItem('sibac_inquiries') || '[]');
    currentEmergencies = local.filter(x => x.type === 'emergency_uxo_report' || x.type === 'emergency_report');
    if (!currentEmergencies.length) {
      currentEmergencies = [
        {
          id: 'UXO-942811',
          reporterName: 'Chief Kenneth Rade',
          reporterPhone: '7712399',
          location: 'Lungga River bend, LAT -9.4291, LNG 159.9885',
          description: '155mm high explosive shell exposed by flooding.',
          threatLevel: 'Critical',
          status: 'Neutralized',
          reportedAt: new Date().toISOString()
        }
      ];
    }
  }

  // Update Counters
  const countInq = document.getElementById('stat-total-inq');
  const countEmerg = document.getElementById('stat-emergency');
  if (countInq) countInq.textContent = currentInquiries.length;
  if (countEmerg) countEmerg.textContent = currentEmergencies.length;

  renderInquiries();
  renderEmergencies();
}

function renderInquiries() {
  const tbody = document.getElementById('inquiries-table-body');
  if (!tbody) return;

  if (!currentInquiries.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-500">No active clearance inquiries logged.</td></tr>`;
    return;
  }

  tbody.innerHTML = currentInquiries.map(inq => `
    <tr class="hover:bg-slate-900/60 transition">
      <td class="py-3 px-4 font-bold text-amber-400">${inq.id || 'N/A'}</td>
      <td class="py-3 px-4 text-white font-sans">
        <strong>${inq.name}</strong><br>
        <span class="text-[11px] text-slate-400">${inq.email} | ${inq.phone || 'No phone'}</span>
      </td>
      <td class="py-3 px-4 text-slate-300 font-sans">${inq.service || 'General Clearance'}</td>
      <td class="py-3 px-4 text-slate-400 font-sans text-xs">${inq.location || 'Guadalcanal'}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${getStatusClass(inq.status)}">
          ${inq.status || 'Pending'}
        </span>
      </td>
      <td class="py-3 px-4 text-slate-500 text-[11px]">${formatDate(inq.submittedAt)}</td>
      <td class="py-3 px-4 text-right">
        <button onclick="updateInquiryStatus('${inq.id}', 'Dispatched')" class="text-[10px] bg-slate-800 hover:bg-slate-700 text-amber-400 px-2 py-1 rounded border border-slate-700 font-sans">
          Dispatch Team
        </button>
      </td>
    </tr>
  `).join('');
}

function renderEmergencies() {
  const tbody = document.getElementById('emergency-table-body');
  if (!tbody) return;

  if (!currentEmergencies.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-500">No emergency discovery reports logged.</td></tr>`;
    return;
  }

  tbody.innerHTML = currentEmergencies.map(r => `
    <tr class="hover:bg-red-950/20 transition">
      <td class="py-3 px-4 font-bold text-red-400">${r.id || 'N/A'}</td>
      <td class="py-3 px-4 text-white font-sans">
        <strong>${r.reporterName || r.reporter || 'Anonymous'}</strong><br>
        <a href="tel:${r.reporterPhone || r.phone}" class="text-[11px] text-amber-400 hover:underline">📞 ${r.reporterPhone || r.phone || 'N/A'}</a>
      </td>
      <td class="py-3 px-4 text-slate-300 font-sans text-xs max-w-xs truncate">${r.location || 'N/A'}</td>
      <td class="py-3 px-4 text-slate-300 font-sans text-xs max-w-xs truncate">${r.description || 'N/A'}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-red-600/30 text-red-400 border border-red-500/40">
          ${r.threatLevel || 'High Risk'}
        </span>
      </td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${getStatusClass(r.status)}">
          ${r.status || 'Active Dispatch'}
        </span>
      </td>
      <td class="py-3 px-4 text-right">
        <a href="tel:${r.reporterPhone || r.phone}" class="text-[10px] bg-red-600 hover:bg-red-500 text-white font-bold px-2 py-1 rounded font-sans inline-block">
          Call Reporter
        </a>
      </td>
    </tr>
  `).join('');
}

async function updateInquiryStatus(id, newStatus) {
  try {
    await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
  } catch (e) {
    console.warn('API error, updated locally');
  }

  const item = currentInquiries.find(i => i.id === id);
  if (item) item.status = newStatus;
  renderInquiries();
}

function getStatusClass(status = '') {
  const s = status.toLowerCase();
  if (s.includes('complete') || s.includes('remediated') || s.includes('cleared')) {
    return 'bg-emerald-950 text-emerald-400 border border-emerald-500/30';
  }
  if (s.includes('dispatch')) {
    return 'bg-cyan-950 text-cyan-400 border border-cyan-500/30';
  }
  if (s.includes('review')) {
    return 'bg-amber-950 text-amber-400 border border-amber-500/30';
  }
  return 'bg-slate-800 text-slate-300 border border-slate-700';
}

function formatDate(iso) {
  if (!iso) return 'Recent';
  try {
    const d = new Date(iso);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return iso;
  }
}
