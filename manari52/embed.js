// Embed code + how-to, shared by the owner Embed tab and the guest Share sheet.
// The iframe shows the tour; the plain link under it is what carries search credit back to YachtWay.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const safeUrl = u => {
  const s = String(u || '').trim();
  if (/^https?:\/\//i.test(s) || s.startsWith('/') || s.startsWith('./')) return s;
  return location.origin + location.pathname;
};
async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch { return false; }
}

const css = document.createElement('style');
css.textContent = `
.ye{--group:#fff;--fill:rgba(118,118,128,.12);--label:#121216;--label2:#727279;--tint:#4b0ea3;--tintFill:#f3edfb;color:var(--label);font:15px/20px Figtree,sans-serif}
.ye h3{font:600 17px/22px Figtree,sans-serif;margin:0 0 4px}
.ye p{margin:0 0 12px;color:var(--label2);font-size:13px;line-height:18px}
.ye section{margin:0 0 24px}
.ye p.ye-hint{margin:8px 0 0}.ye-hint a{color:var(--tint);font-weight:600;text-decoration:none;white-space:nowrap}
.ye textarea{width:100%;height:118px;margin:12px 0;box-sizing:border-box;border:1px solid #e4e4e7;border-radius:12px;padding:12px;background:#f8f8fa;color:var(--label);font:12px/1.5 ui-monospace,Menlo,monospace;resize:none}
.ye-row{display:flex;gap:8px}
.ye-btn{flex:1;min-height:42px;border:1px solid #dcdfe6;border-radius:10px;font:600 14px Figtree,sans-serif;cursor:pointer;background:#fff;color:var(--label)}
.ye-btn:hover{background:#f7f7f9}
.ye-btn.f{background:var(--tint);border-color:var(--tint);color:#fff}
.ye-btn.f:hover{background:#3e0b87}
.ye-card{background:var(--group);border:1px solid #ececef;border-radius:14px;padding:2px 16px}
.ye details{border-bottom:1px solid rgba(60,60,67,.12);padding:12px 0}
.ye details:last-child{border:0}
.ye summary{cursor:pointer;font-weight:600;list-style:none;display:flex;justify-content:space-between}
.ye summary::after{content:'+';color:var(--label2)}.ye details[open] summary::after{content:'\\2212'}
.ye ol{margin:8px 0 0;padding-left:20px;color:var(--label2);font-size:14px;line-height:20px}
.ye-prev{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}
.ye-prev iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.ye-tog{display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--group);border-radius:16px;margin:0 0 12px}
.ye-tog-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.ye-tog-main strong{font:600 15px/20px Figtree,sans-serif;color:var(--label)}
.ye-tog-main span{font:400 13px/18px Figtree,sans-serif;color:var(--label2)}
.ye-sw{position:relative;width:51px;height:31px;border:0;border-radius:999px;background:rgba(120,120,128,.16);cursor:pointer;transition:background 200ms;flex:none}
.ye-sw::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.16);transition:transform 200ms cubic-bezier(.16,1,.3,1)}
.ye-sw[aria-checked=true]{background:var(--tint)}.ye-sw[aria-checked=true]::after{transform:translateX(20px)}`;
document.head.appendChild(css);

const HOWTO = [
  ['WordPress', ['Open the page in the editor.', 'Click + and add a Custom HTML block.', 'Paste the code and click Update.']],
  ['Wix', ['Click Add Elements (+), then Embed Code, then Embed HTML.', 'Choose Code, paste the code and click Update.', 'Drag the box to the size you want, then Publish.']],
  ['Squarespace', ['Edit the page and click Add Block.', 'Choose Code, paste the code and click outside the block.', 'Click Save.']],
  ['Webflow', ['Drag a Code Embed element onto the page.', 'Paste the code and click Save & Close.', 'Publish the site.']],
  ['Shopify', ['Go to Online Store, then Pages, and open the page.', 'Click the Show HTML button (<>) in the editor.', 'Paste the code where the tour should go and click Save.']],
  ['Any other site', ['Open the page HTML where the tour should show.', 'Paste the code there and publish.', 'Or send the code to whoever runs your website.']],
];

export function embedPanel(el, { name, url, preview, guest, spot, spotName, inquire = true, onToggleInquire }) {
  let showInquire = inquire;
  const cleanUrl = safeUrl(url);
  const cleanPreview = preview ? safeUrl(preview) : '';
  const qs = () => showInquire ? '?embed=1' : '?embed=1&inquire=0';
  // phones always get a tall box: the 360 view reads better portrait than as a 16:9 strip
  const code = () => `<style>.yw-tour{position:relative;width:100%;aspect-ratio:16/9}@media (max-width:700px){.yw-tour{aspect-ratio:auto;height:80vh}}</style>
<div class="yw-tour"><iframe src="${esc(cleanUrl)}${qs()}" title="${esc(name)} 3D Tour" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px" loading="lazy" allow="fullscreen; autoplay; xr-spatial-tracking" allowfullscreen></iframe></div>
<p style="font:14px/1.4 sans-serif;margin:8px 0 0"><a href="${esc(cleanUrl)}">${esc(name)} 3D Tour</a> by <a href="https://www.yachtway.com">YachtWay</a></p>`;
  const render = () => {
    const prevHref = `embed-preview.html?name=${encodeURIComponent(name || 'Yacht')}${showInquire ? '' : '&inquire=0'}`;
    el.innerHTML = `<div class="ye">
      ${spot ? `<section><h3>Share this spot</h3><p>The link opens the tour in the ${esc((spotName || 'current spot').toLowerCase())}, facing the way you are looking now.</p>
        <div class="ye-row"><button class="ye-btn f" data-c="spot">Copy link to this spot</button></div></section>` : ''}
      <section><h3>Put this 3D Tour on your website</h3>
        <p>Copy the code and paste it into any page. The tour plays right on your page, fills a tall screen on phones, and the link under it opens the full tour on YachtWay.</p>
        ${!guest ? `<div class="ye-tog"><div class="ye-tog-main"><strong>Show Contact Seller button on embedded tour</strong><span>Lets visitors message, call, or book a viewing inside the 3D Tour and tags leads from your website.</span></div><button type="button" class="ye-sw" id="yeInq" role="switch" aria-checked="${showInquire}" aria-label="Show Contact Seller button on embedded tour"></button></div>` : ''}
        <p class="ye-hint"><a href="${prevHref}" target="_blank" rel="noopener">See how it looks on a website</a></p>
        <textarea readonly spellcheck="false">${esc(code())}</textarea>
        <div class="ye-row"><button class="ye-btn f" data-c="code">Copy code</button><button class="ye-btn" data-c="link">Copy link</button></div></section>
      <section><h3>How to add it</h3><p>Pick your website builder.</p>
        <div class="ye-card">${HOWTO.map(([n, steps]) => `<details><summary>${n}</summary><ol>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details>`).join('')}</div></section>
      ${cleanPreview ? `<section><h3>Preview</h3><div class="ye-prev"><iframe src="${esc(cleanPreview)}${qs()}&host=yourwebsite.com" title="Preview" loading="lazy"></iframe></div></section>` : ''}
      <section><p>Do not modify the code or the link for the tour to work.</p></section></div>`;
    const tog = el.querySelector('#yeInq');
    if (tog) tog.onclick = () => { showInquire = !showInquire; onToggleInquire?.(showInquire); render(); };
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => {
      const label = b.textContent;
      const val = b.dataset.c === 'code' ? code() : b.dataset.c === 'spot' ? spot : cleanUrl;
      const ok = await copyText(val);
      b.textContent = ok ? 'Copied' : 'Copy failed';
      setTimeout(() => b.textContent = label, 1500);
    });
  };
  render();
}
