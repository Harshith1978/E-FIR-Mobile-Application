const views = ['home-view', 'form-view', 'success-view', 'track-view'];
function show(id) { views.forEach(v => document.getElementById(v).classList.toggle('hidden', v !== id)); }
document.querySelectorAll('.start-report').forEach(b => b.addEventListener('click', () => show('form-view')));
document.querySelectorAll('.track-report').forEach(b => b.addEventListener('click', () => show('track-view')));
document.getElementById('back-home').addEventListener('click', () => show('home-view'));
document.getElementById('back-track').addEventListener('click', () => show('home-view'));
document.getElementById('done').addEventListener('click', () => show('home-view'));
document.getElementById('fir-form').addEventListener('submit', e => { e.preventDefault(); show('success-view'); });
document.getElementById('track-form').addEventListener('submit', e => { e.preventDefault(); document.getElementById('status-result').classList.remove('hidden'); });
document.getElementById('copy-ref').addEventListener('click', async e => { await navigator.clipboard?.writeText('EFIR-2026-0810-472'); e.target.textContent = 'Copied'; setTimeout(() => e.target.textContent = 'Copy', 1600); });
document.querySelector('.locate').addEventListener('click', () => { const field = document.querySelector('.location-row input'); field.value = 'Using your current location'; });
