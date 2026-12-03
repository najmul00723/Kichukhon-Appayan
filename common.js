// দুই পেজের সাধারণ ফাংশন
const BN = '০১২৩৪৫৬৭৮৯';
const bn = v => String(v ?? '').replace(/\d/g, d => BN[d]);
const en = v => String(v ?? '').replace(/[০-৯]/g, d => BN.indexOf(d));
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => /^(https?:|tel:|mailto:)/i.test(String(u || '').trim()) ? String(u).trim() : '';
const today = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Dhaka'}).format(new Date());
const isLive = o => o.active && (!o.start || o.start <= today()) && (!o.end || o.end >= today());
const bnDate = s => s ? new Date(s + 'T00:00:00').toLocaleDateString('bn-BD', {day: 'numeric', month: 'long'}) : '';
function normalize(d) {
  d.shop = d.shop || {};
  ['notices', 'offers', 'blocks', 'categories', 'products'].forEach(k => d[k] = Array.isArray(d[k]) ? d[k] : []);
  return d;
}
// ড্রাফট ব্রাউজারে রাখা (প্রিভিউ ও হারিয়ে না যাওয়ার জন্য)
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch {} }
};
