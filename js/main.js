// Johnson Boys Power Washing main.js

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- sticky header state ----
const header = document.getElementById('siteHeader');
function onScrollHeader(){
  header.classList.toggle('scrolled', window.scrollY > 10);
}
onScrollHeader();
window.addEventListener('scroll', onScrollHeader, {passive:true});

// ---- hero video: respect reduced motion, hide gracefully if the file is missing ----
const heroVideo = document.getElementById('heroVideo');
if (heroVideo){
  if (reduceMotion){
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  }
  heroVideo.addEventListener('error', () => { heroVideo.style.display = 'none'; }, true);
  const src = heroVideo.querySelector('source');
  if (src) src.addEventListener('error', () => { heroVideo.style.display = 'none'; });
}

// ---- before/after barrel slider ----
const ba = document.getElementById('baSlider');
if (ba){
  const range = ba.querySelector('input[type=range]');
  range.addEventListener('input', () => {
    ba.style.setProperty('--pos', range.value + '%');
  });
}

// ---- scroll reveals ----
const revealEls = document.querySelectorAll('.reveal');
if (reduceMotion){
  revealEls.forEach(el => el.classList.add('in'));
} else {
  const ro = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting){
        en.target.classList.add('in');
        ro.unobserve(en.target);
      }
    });
  }, {threshold: 0.15, rootMargin: '0px 0px -40px 0px'});
  revealEls.forEach(el => ro.observe(el));
}

// ---- process rail fill on scroll ----
const phases = document.getElementById('phases');
const railFill = document.getElementById('railFill');
if (phases && railFill && !reduceMotion){
  function updateRail(){
    const rect = phases.getBoundingClientRect();
    const vh = window.innerHeight;
    // progress: 0 when the section top hits ~85% of viewport, 1 when its bottom hits ~35%
    const start = vh * 0.85;
    const end = vh * 0.35;
    const total = rect.height + (start - end);
    const passed = start - rect.top;
    const p = Math.max(0, Math.min(1, passed / total));
    railFill.style.height = (p * 100) + '%';
  }
  updateRail();
  window.addEventListener('scroll', updateRail, {passive:true});
  window.addEventListener('resize', updateRail);
} else if (railFill){
  railFill.style.height = '100%';
}

// ---- FAQ accordion ----
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    });
    if (!open){
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ---- footer year ----
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---- Web3Forms submit ----
const form = document.getElementById('quoteForm');
const msg = document.getElementById('formMsg');
const btn = document.getElementById('q-btn');
const phoneField = document.getElementById('q-phone');
const emailField = document.getElementById('q-email');

function isRealPhoneNumber(value){
  const digits = value.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) return false;
  const core = digits.length === 11 ? digits.slice(1) : digits;
  if (digits.length === 11 && digits[0] !== '1') return false;
  if (/^(\d)\1{9}$/.test(core)) return false;
  if (core === '1234567890' || core === '0123456789') return false;
  return true;
}

function isRealEmail(value){
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);
}

if (form){
  form.addEventListener('submit', async function(e){
    e.preventDefault();

    phoneField.setCustomValidity('');
    emailField.setCustomValidity('');

    if (!isRealPhoneNumber(phoneField.value)){
      phoneField.setCustomValidity('Enter a real phone number, like (505) 319-8135.');
      phoneField.reportValidity();
      return;
    }
    if (!isRealEmail(emailField.value)){
      emailField.setCustomValidity('Enter a real email address, like name@example.com.');
      emailField.reportValidity();
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending\u2026';
    msg.className = 'form-msg';
    try{
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        headers: {'Accept': 'application/json'}
      });
      const data = await res.json();
      if (data.success){
        msg.textContent = "Got it. Your request is in. We'll get back to you shortly, usually the same day.";
        msg.classList.add('ok');
        form.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch(err){
      msg.textContent = "Something went wrong sending the form. Please call or text (505) 319-8135 instead.";
      msg.classList.add('err');
    }
    btn.disabled = false;
    btn.textContent = 'Request My Free Estimate';
  });
}
