const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const compositionInput = $('#composition');
const toast = $('#toast');
let toastTimer;
let activeInputMethod = 'paste';
let photoReviewState = 'idle';
let currentPhotoUrl = null;
let photoJobId = 0;
let activeOcrWorker = null;
let tesseractLoadPromise = null;
let compositionEditedDuringOcr = false;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

const fiberInfo = {
  cotton: {name:'Cotton', kind:'plant-derived fibre', comfort:'often comfortable for everyday wear; feel and breathability depend on fabric construction', durability:'fibre content alone cannot predict garment life; heat and friction may affect some cotton fabrics', impact:'cotton is plant-derived, but the label does not identify growing methods, origin, processing, or overall impact', care:'follow the garment care label first; gentle handling may reduce wear when compatible', eco:'evidence needed', ecoTone:'rating-mid'},
  polyester: {name:'Polyester', kind:'synthetic fibre', comfort:'lightweight and quick drying, though less breathable than many natural fibres', durability:'generally resilient and shape retaining; can pill and shed microfibres in the wash', impact:'made from fossil resources and not biodegradable; recycled content can reduce virgin plastic demand', care:'wash cool, use a laundry bag, and air dry to reduce fibre shedding', eco:'trade-offs', ecoTone:'rating-mid'},
  nylon: {name:'Nylon', kind:'synthetic fibre', comfort:'lightweight, smooth, and often used where flexibility is useful', durability:'usually strong for its weight, though snags and heat can affect it', impact:'made from fossil resources and not biodegradable; production can be energy intensive', care:'wash cool and air dry; avoid high heat', eco:'trade-offs', ecoTone:'rating-mid'},
  elastane: {name:'Elastane', kind:'stretch fibre', comfort:'adds stretch and helps a garment move with you', durability:'heat and age can weaken stretch recovery over time', impact:'a small share can make a garment harder to recycle as a single material', care:'wash cool and skip the dryer to protect stretch', eco:'small share, big caveat', ecoTone:'rating-mid'},
  wool: {name:'Wool', kind:'animal fibre', comfort:'naturally insulating and helps regulate temperature', durability:'can last for years with gentle care, but may felt or pill', impact:'renewable and biodegradable; impacts vary with farming practices and animal welfare', care:'air between wears and wash gently only when needed', eco:'depends on sourcing', ecoTone:'rating-mid'},
  linen: {name:'Linen', kind:'flax plant fibre', comfort:'airy and breathable, with a relaxed texture', durability:'strong fibre that softens over time; wrinkles easily', impact:'flax can need less irrigation than cotton, though farming and processing still matter', care:'wash cool and air dry; embrace the natural creases', eco:'promising, not automatic', ecoTone:'rating-good'},
  viscose: {name:'Viscose', kind:'regenerated cellulose fibre', comfort:'soft and drapey with a cool feel', durability:'can weaken when wet and may shrink if washed roughly', impact:'made from plant cellulose, but forestry and chemical processing matter', care:'follow the care label; gentle washing helps it keep its shape', eco:'depends on sourcing', ecoTone:'rating-mid'},
  rayon: {name:'Rayon', kind:'regenerated cellulose fibre', comfort:'soft and drapey with a cool feel', durability:'can weaken when wet and may shrink if washed roughly', impact:'made from plant cellulose, but forestry and chemical processing matter', care:'follow the care label; gentle washing helps it keep its shape', eco:'depends on sourcing', ecoTone:'rating-mid'},
  acrylic: {name:'Acrylic', kind:'synthetic fibre', comfort:'lightweight and wool-like, but may feel less breathable', durability:'can pill with friction and is sensitive to high heat', impact:'made from fossil resources and can shed microfibres; not biodegradable', care:'wash cool and inside out; air dry to reduce pilling', eco:'trade-offs', ecoTone:'rating-mid'},
  hemp: {name:'Hemp', kind:'plant fibre', comfort:'breathable with a sturdy, textured feel that softens over time', durability:'strong and often long wearing when well constructed', impact:'a renewable crop that can grow with less irrigation, but processing and sourcing still matter', care:'wash cool and air dry; soften with wear', eco:'promising, not automatic', ecoTone:'rating-good'},
  silk: {name:'Silk', kind:'animal fibre', comfort:'smooth, breathable, and comfortable across temperatures', durability:'strong for its weight, but delicate around abrasion and sunlight', impact:'biodegradable, with impact and animal welfare depending on production', care:'gentle hand wash or specialist care; keep out of direct sun', eco:'depends on sourcing', ecoTone:'rating-mid'}
};

function parseComposition(raw) {
  const normalized = raw.toLowerCase().replace(/recycled\s+polyester/g, 'polyester').replace(/organic\s+cotton/g, 'cotton');
  const parts = [];
  for (const [key, info] of Object.entries(fiberInfo)) {
    const re = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*%?\\s*(?:of\\s+)?(?:recycled\\s+|organic\\s+)?${key}s?\\b`, 'i');
    const match = normalized.match(re);
    if (match) parts.push({key, info, pct:Number(match[1])});
  }
  if (!parts.length) {
    const match = normalized.match(/(\d+(?:\.\d+)?)\s*%/);
    const key = Object.keys(fiberInfo).find(k => normalized.includes(k));
    if (key) parts.push({key,info:fiberInfo[key],pct:match ? Number(match[1]) : 100});
  }
  if (parts.length && parts.every(p => p.pct === 0)) parts[0].pct = 100;
  return parts;
}

function garmentName(value) {
  return ({tshirt:'Everyday T-shirt',sweater:'Sweater / knitwear',jeans:'Jeans / denim',jacket:'Jacket / outerwear',dress:'Dress / woven top',other:'Garment'})[value] || 'Garment';
}

function analysisFor(parts, garment, context) {
  const primary = [...parts].sort((a,b)=>b.pct-a.pct)[0];
  const names = parts.map(p => `${p.pct || ''}% ${p.info.name.toLowerCase()}`).join(', ');
  const blend = parts.length > 1;
  const texture = garment === 'sweater' || garment === 'jacket';
  const longevity = primary.key === 'wool' || primary.key === 'nylon' || primary.key === 'hemp' ? 'This fibre can be durable when well constructed, but the label can’t tell us the fabric weight, knit, or seam quality.' : 'Fibre alone can’t predict lifespan. Look for a dense fabric, reinforced seams, and a finish that feels substantial for the garment.';
  const comfort = blend ? `A blend can balance the feel of ${parts[0].info.name.toLowerCase()} with the performance of ${parts[1].info.name.toLowerCase()}. The exact feel depends on the fabric construction.` : `${primary.info.comfort.charAt(0).toUpperCase()+primary.info.comfort.slice(1)}. ${texture?'Construction and lining also shape how it feels.':'Construction and fabric weight make a big difference.'}`;
  const impact = blend ? `${parts.map(p=>`${p.info.name}: ${p.info.impact.charAt(0).toLowerCase()+p.info.impact.slice(1)}`).join(' ')} The label doesn’t say whether any share is certified or recycled.` : `${primary.info.impact.charAt(0).toUpperCase()+primary.info.impact.slice(1)} The label doesn’t tell us the source or production method.`;
  const care = blend ? 'Follow the garment care label; gentler washing and air drying usually reduce wear and help preserve shape.' : `${primary.info.care.charAt(0).toUpperCase()+primary.info.care.slice(1)}.`;
  const sustainability = primary.info.eco;
  const durabilityRate = primary.key === 'wool' || primary.key === 'nylon' || primary.key === 'hemp' ? 66 : 55;
  const ecoRate = primary.info.ecoTone === 'rating-good' ? 65 : 48;
  let title = context.trim() || `Everyday ${primary.info.name.toLowerCase()} ${garment === 'tshirt' ? 'tee' : garmentName(garment).toLowerCase()}`;
  title = title.replace(/\s+/g,' ').trim().replace(/^./, c=>c.toUpperCase());
  return {title,names,garment:garmentName(garment),primary,blend,comfort,longevity,impact,care,sustainability,durabilityRate,ecoRate};
}

function renderReport(data) {
  const report = $('#report');
  report.innerHTML = `
    <div class="report-head"><div><span class="step-label">03 <i></i> THE BUYER BRIEF <span class="demo-tag">LOCAL DEMO</span></span><h2>${escapeHtml(data.title)}</h2><p class="report-subtitle">${escapeHtml(data.names)} <span>·</span> ${escapeHtml(data.garment)} <span>·</span> An honest read on what the label can tell you</p></div><div class="report-actions"><a class="guide-link" href="buyer-guide.html">Full buyer guide ↗</a><button class="share-button" id="copy-btn">↗ <span>Copy brief</span></button></div></div>
    <div class="report-summary"><div class="summary-icon">✳</div><p><b>The short version</b><br>${escapeHtml(data.primary.info.name)} is a ${escapeHtml(data.primary.info.kind)}. ${escapeHtml(data.comfort)} How long it lasts depends on the fabric construction as much as the fibre name. The label doesn’t tell us where the material came from or how it was made.</p></div>
    <div class="score-grid">
      <article class="score-card"><div class="score-top"><span class="score-icon icon-wear">◌</span><span class="score-rating rating-good">COMFORT</span></div><h3>Feel & function</h3><p>${escapeHtml(data.comfort)}</p><div class="score-meter"><span class="meter-fill" style="width:72%"></span></div><span class="score-caption">Depends on the construction</span></article>
      <article class="score-card"><div class="score-top"><span class="score-icon icon-life">⟳</span><span class="score-rating rating-mid">IT DEPENDS</span></div><h3>How long will it last?</h3><p>${escapeHtml(data.longevity)}</p><div class="score-meter"><span class="meter-fill" style="width:${data.durabilityRate}%"></span></div><span class="score-caption">Construction matters most</span></article>
      <article class="score-card"><div class="score-top"><span class="score-icon icon-earth">✳</span><span class="score-rating ${escapeHtml(data.primary.info.ecoTone)}">${escapeHtml(data.sustainability.toUpperCase())}</span></div><h3>Planet impact</h3><p>${escapeHtml(data.impact)}</p><div class="score-meter"><span class="meter-fill" style="width:${data.ecoRate}%;background:#c5ad7d"></span></div><span class="score-caption">Ask about sourcing</span></article>
      <article class="score-card"><div class="score-top"><span class="score-icon icon-care">⌂</span><span class="score-rating rating-good">CARE NOTES</span></div><h3>Care & repair</h3><p>${escapeHtml(data.care)} A small repair can keep a good garment in rotation.</p><div class="score-meter"><span class="meter-fill" style="width:76%"></span></div><span class="score-caption">Care well, wear longer</span></article>
    </div>
    <div class="report-bottom"><div class="ask-next"><span>✳</span><div><b>A good question to ask the brand</b><p>“What is the fabric weight, and can you share where these fibres were sourced?”</p></div></div><div class="report-meta"><span>LOCAL DEMO</span><div class="mini-avatars"><span>⌁</span><span>◌</span><span>✳</span><span>⌂</span></div><small>Built into this page</small></div></div>
    <div class="disclaimer">Sample guidance only. This local demo does not verify a product, brand, or claim. <a href="buyer-guide.html">Read the reviewed cotton tee guide ↗</a></div>`;
  $('#copy-btn').addEventListener('click', () => copyBrief(data));
}

function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function copyBrief(data) {
  const brief = `${data.title}\n${data.names} · ${data.garment}\n\nThe short version\n${data.primary.info.name} is a ${data.primary.info.kind}. ${data.comfort} How long it lasts depends on the fabric construction as much as the fibre name.\n\nEveryday wear\n${data.comfort}\n\nLongevity\n${data.longevity}\n\nPlanet impact\n${data.impact}\n\nCare\n${data.care}\n\nA label-based estimate, not a lab test.`;
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(brief).then(()=>showToast('Buyer brief copied.')).catch(()=>showToast('Select and copy the report text.'));
  else showToast('Buyer brief ready to copy.');
}

$('#analyze-btn').addEventListener('click', () => {
  const parts = parseComposition(compositionInput.value);
  if (!compositionInput.value.trim()) { compositionInput.focus(); showToast('Add the composition from your garment label first.'); return; }
  if (!parts.length) { compositionInput.focus(); showToast('Try a fibre and percentage, like “80% cotton, 20% polyester”.'); return; }
  const report = $('#report');
  report.classList.add('is-loading');
  $('#analyze-btn').disabled = true;
  $('#analyze-btn').querySelector('span:first-child').textContent = 'Building brief…';
  setTimeout(() => {
    const data = analysisFor(parts, $('#garment').value, $('#context').value);
    renderReport(data);
    report.classList.remove('is-loading');
    $('#analyze-btn').disabled = false;
    $('#analyze-btn').querySelector('span:first-child').textContent = 'Build a sample brief';
    addRecent(data.title);
    report.scrollIntoView({behavior:'smooth',block:'nearest'});
    showToast('Your local sample brief is ready.');
  }, 900);
});

function addRecent(title) {
  const list = $('#recent-list');
  const item = document.createElement('button');
  item.className='recent-item selected';
  item.innerHTML=`<span class="recent-dot sage"></span><span><b>${escapeHtml(title)}</b><small>Just now</small></span>`;
  $$('.recent-item', list).forEach(row=>row.classList.remove('selected'));
  list.prepend(item);
}

const photoInput = $('#photo-file');
const cameraInput = $('#camera-file');
const photoPreviewWrap = $('#photo-preview-wrap');
const photoPreview = $('#photo-preview');
const photoStatus = $('#photo-status');
const photoConfirmation = $('#photo-confirmation');
const photoConfirmationMessage = $('#photo-confirmation-message');
const confirmPhotoButton = $('#confirm-photo-composition');
const ocrTextDetails = $('#ocr-text-details');
const ocrText = $('#ocr-text');
const analyzeButton = $('#analyze-btn');

function setPhotoStatus(message, state = '') {
  photoStatus.textContent = message;
  if (state) photoStatus.dataset.state = state;
  else delete photoStatus.dataset.state;
}

function syncPhotoAnalysisGate() {
  const mustConfirm = photoReviewState === 'processing' || photoReviewState === 'needs-confirmation';
  analyzeButton.disabled = mustConfirm;
  if (mustConfirm) analyzeButton.setAttribute('aria-describedby', 'photo-confirmation-message');
  else analyzeButton.removeAttribute('aria-describedby');
}

function setInputMethod(method) {
  activeInputMethod = method;
  $$('.tab').forEach(tab => {
    const selected = tab.dataset.tab === method;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-pressed', String(selected));
  });
  $('#photo-panel').hidden = method !== 'photo';
  if (method === 'photo') $('#photo-panel').scrollIntoView({behavior:'smooth',block:'nearest'});
}

$$('.tab').forEach(tab => tab.addEventListener('click', () => setInputMethod(tab.dataset.tab)));

$('#choose-photo').addEventListener('click', () => photoInput.click());
$('#take-photo').addEventListener('click', () => cameraInput.click());
photoInput.addEventListener('change', () => handleSelectedPhoto(photoInput));
cameraInput.addEventListener('change', () => handleSelectedPhoto(cameraInput));

function handleSelectedPhoto(input) {
  const file = input.files && input.files[0];
  input.value = '';
  if (!file) return;
  setInputMethod('photo');
  photoJobId++;
  const thisJob = photoJobId;
  if (activeOcrWorker) { activeOcrWorker.terminate().catch(() => {}); activeOcrWorker = null; }
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  photoReviewState = 'processing';
  compositionEditedDuringOcr = false;
  compositionInput.value = '';
  photoConfirmation.hidden = true;
  ocrTextDetails.hidden = true;
  ocrText.textContent = '';
  syncPhotoAnalysisGate();

  if (!file.type.startsWith('image/')) {
    photoPreviewWrap.hidden = true;
    photoReviewState = 'manual-needed';
    setPhotoStatus('That file does not look like an image. Try a JPG, PNG, or another image file, or type the label manually.', 'error');
    syncPhotoAnalysisGate();
    return;
  }
  if (file.size > 12 * 1024 * 1024) {
    photoPreviewWrap.hidden = true;
    photoReviewState = 'manual-needed';
    setPhotoStatus('This photo is larger than 12 MB. Choose a smaller image or type the label manually.', 'error');
    syncPhotoAnalysisGate();
    return;
  }

  currentPhotoUrl = URL.createObjectURL(file);
  photoPreview.src = currentPhotoUrl;
  $('#photo-filename').textContent = file.name || 'Label photo';
  photoPreviewWrap.hidden = false;
  setPhotoStatus('Loading the local OCR engine, then reading the label. The image stays in this browser and is not uploaded or saved.', 'working');
  recognizeLabelText(file, thisJob);
}

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (tesseractLoadPromise) return tesseractLoadPromise;
  tesseractLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js';
    script.async = true;
    script.onload = () => window.Tesseract ? resolve(window.Tesseract) : reject(new Error('OCR engine did not initialize'));
    script.onerror = () => reject(new Error('OCR engine could not be downloaded'));
    document.head.appendChild(script);
  }).catch(error => {
    tesseractLoadPromise = null;
    throw error;
  });
  return tesseractLoadPromise;
}

function extractFiberPercentages(text) {
  const fiberNames = Object.keys(fiberInfo).sort((a,b)=>b.length-a.length).join('|');
  const pattern = new RegExp(`(\\d{1,3}(?:[.,]\\d+)?)\\s*%\\s*(?:(?:recycled|organic)\\s+)?(${fiberNames})\\b|\\b(?:(?:recycled|organic)\\s+)?(${fiberNames})\\s*(\\d{1,3}(?:[.,]\\d+)?)\\s*%`, 'gi');
  const found = [];
  for (const match of text.matchAll(pattern)) {
    const amount = Number((match[1] || match[4]).replace(',', '.'));
    const fiber = (match[2] || match[3]).toLowerCase();
    if (amount < 0 || amount > 100) continue;
    const candidate = `${Number.isInteger(amount) ? amount : amount.toFixed(1)}% ${fiber}`;
    if (!found.includes(candidate)) found.push(candidate);
  }
  return found;
}

async function recognizeLabelText(file, jobId) {
  let worker;
  try {
    const tesseract = await loadTesseract();
    if (jobId !== photoJobId) return;
    worker = await tesseract.createWorker('eng', 1, {
      logger: event => {
        if (jobId !== photoJobId || !event.status) return;
        const progress = Number.isFinite(event.progress) ? ` ${Math.round(event.progress * 100)}%` : '';
        if (event.status === 'recognizing text') setPhotoStatus(`Reading the label…${progress}`, 'working');
      }
    });
    activeOcrWorker = worker;
    const result = await worker.recognize(file);
    if (jobId !== photoJobId) return;
    const recognizedText = (result.data.text || '').trim().slice(0, 4000);
    const candidates = extractFiberPercentages(recognizedText);
    ocrText.textContent = recognizedText || 'No text was recognized.';
    ocrTextDetails.hidden = false;
    if (candidates.length) {
      if (!compositionEditedDuringOcr) compositionInput.value = candidates.join(', ');
      photoReviewState = 'needs-confirmation';
      photoConfirmationMessage.textContent = `${compositionEditedDuringOcr ? 'Your edits are preserved. ' : ''}Review the fiber names and percentages below. OCR can misread either; edit the field if needed, then confirm before analysis.`;
      photoConfirmation.hidden = false;
      setPhotoStatus(compositionEditedDuringOcr ? 'Text found. Your edits were kept; check the composition against the label.' : 'Text found. Check it against the label before continuing.', 'success');
    } else {
      if (!compositionEditedDuringOcr) compositionInput.value = '';
      photoReviewState = 'manual-needed';
      photoConfirmation.hidden = true;
      setInputMethod('paste');
      setPhotoStatus(recognizedText ? 'I could not confidently read a fiber name with its percentage. The field is clear; type or paste the composition from the label. You can expand the OCR text below for reference.' : 'I could not read text from this photo. Try a sharper, well-lit image or type/paste the composition manually.', 'error');
    }
  } catch (error) {
    if (jobId !== photoJobId) return;
    photoReviewState = 'manual-needed';
    photoConfirmation.hidden = true;
    setPhotoStatus('On-device text reading could not start (the OCR engine may be unavailable). Your photo was not uploaded. Type or paste the composition manually, or try again when online.', 'error');
  } finally {
    if (worker) {
      if (activeOcrWorker === worker) activeOcrWorker = null;
      await worker.terminate().catch(() => {});
    }
    syncPhotoAnalysisGate();
  }
}

confirmPhotoButton.addEventListener('click', () => {
  const parts = parseComposition(compositionInput.value);
  if (!compositionInput.value.trim() || !parts.length || parts.some(part => !Number.isFinite(part.pct) || part.pct < 0 || part.pct > 100)) {
    photoConfirmationMessage.textContent = 'Add a readable fiber name and percentage (for example, “80% cotton, 20% polyester”), then confirm.';
    compositionInput.focus();
    return;
  }
  photoReviewState = 'confirmed';
  photoConfirmation.hidden = true;
  setPhotoStatus('Composition confirmed. You can now build the sample brief.', 'success');
  syncPhotoAnalysisGate();
  analyzeButton.focus();
});

compositionInput.addEventListener('input', () => {
  if (photoReviewState === 'processing') compositionEditedDuringOcr = true;
  if (photoReviewState === 'confirmed') {
    photoReviewState = 'needs-confirmation';
    photoConfirmationMessage.textContent = 'The composition changed. Review it and confirm again before analysis.';
    photoConfirmation.hidden = false;
    syncPhotoAnalysisGate();
  }
});

$('#remove-photo').addEventListener('click', () => {
  const discardUnconfirmedOcr = photoReviewState === 'processing' || photoReviewState === 'needs-confirmation';
  photoJobId++;
  if (activeOcrWorker) { activeOcrWorker.terminate().catch(() => {}); activeOcrWorker = null; }
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  currentPhotoUrl = null;
  photoPreview.removeAttribute('src');
  photoPreviewWrap.hidden = true;
  photoConfirmation.hidden = true;
  if (discardUnconfirmedOcr) compositionInput.value = '';
  photoReviewState = 'idle';
  setPhotoStatus('Photo removed from this page. Type or paste a composition, or select another photo.');
  syncPhotoAnalysisGate();
  $('#choose-photo').focus();
});

window.addEventListener('pagehide', () => {
  if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
  if (activeOcrWorker) activeOcrWorker.terminate().catch(() => {});
});

$$('.recent-item').forEach(item=>item.addEventListener('click',()=>{
  $$('.recent-item').forEach(row=>row.classList.remove('selected'));
  item.classList.add('selected');
  if(item.querySelector('b').textContent==='Everyday cotton tee') { compositionInput.value='100% cotton'; $('#garment').value='tshirt'; }
  else if(item.querySelector('b').textContent==='Cloud-knit cardigan') { compositionInput.value='70% wool, 30% nylon'; $('#garment').value='sweater'; }
  else if(item.querySelector('b').textContent==='Trail shell jacket') { compositionInput.value='100% recycled polyester'; $('#garment').value='jacket'; }
  else { showToast('Analysis loaded into the label form.'); }
}));

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase()==='k') { event.preventDefault(); compositionInput.focus(); }
});
