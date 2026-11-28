/* =====================================================================
   CONFIGURATION — la SEULE chose à modifier pour personnaliser le site
   Laisse une valeur vide ("") pour que l'élément correspondant soit
   automatiquement caché (aucun faux lien n'est affiché).
   ===================================================================== */
const CONFIG = {
  email: "absafall532@gmail.com",
  cv: "",             // ex. "cv-absa-fall.pdf"  (mets le PDF dans le même dossier)
  photo: "",          // ex. "photo.jpg"         (mets l'image dans le même dossier)
  formEndpoint: "",   // optionnel : URL Formspree (https://formspree.io/f/xxxx)
                      // vide = le formulaire ouvre l'application mail du visiteur
  projects: {         // liens facultatifs, affichés seulement s'ils sont remplis
    transport: { repo: "", demo: "" },
    campus:    { repo: "", demo: "" },
    library:   { repo: "", demo: "" },
    celeb:     { repo: "", demo: "" }
  }
};

const PROJECTS = {
  transport: {
    kicker: "JAVA · PROJET ACADÉMIQUE",
    title: "Gestion d'abonnements de transport",
    text: "Application console de gestion des usagers et de leurs abonnements de transport (mensuel, annuel, étudiant), construite en architecture en couches.",
    points: [
      "Héritage et polymorphisme : une classe abstraite Abonnement et trois sous-classes",
      "Validations dans les constructeurs et setters, exceptions personnalisées",
      "Collections Java adaptées : HashMap, ArrayList, HashSet",
      "Séparation entities / repository / service selon les principes SOLID",
      "Évolution prévue vers la persistance avec JPA / Hibernate"
    ],
    tags: ["JAVA", "POO", "SOLID", "JPA / HIBERNATE"]
  },
  campus: {
    kicker: "WEB APP · CONCEPT",
    title: "CampusManager",
    text: "Projet d'apprentissage autour d'une application de gestion et de fonctionnalités backend.",
    points: [
      "Structuration des données et des fonctionnalités d'une application de gestion",
      "Développement backend en PHP",
      "Interaction avec une base de données"
    ],
    tags: ["PHP", "BACKEND", "BASES DE DONNÉES"]
  },
  library: {
    kicker: "NO-CODE · CONCEPT",
    title: "Gestion de bibliothèque",
    text: "Organisation de livres, auteurs, catégories et disponibilités.",
    points: [
      "Modélisation des livres, auteurs et catégories",
      "Suivi de la disponibilité des ouvrages",
      "Mise en place no-code avec Airtable"
    ],
    tags: ["AIRTABLE", "GESTION"]
  },
  celeb: {
    kicker: "PLATEFORME · CONCEPT",
    title: "ODCélébritiz",
    text: "Concept de plateforme de mise en relation entre associations et célébrités.",
    points: [
      "Réflexion produit autour des besoins des associations et des célébrités",
      "Conception du parcours de mise en relation",
      "Prototypage no-code"
    ],
    tags: ["NO-CODE", "PRODUIT DIGITAL"]
  }
};

/* ============================ Utilitaires ============================ */
const $ = (id) => document.getElementById(id);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isUrl = (v) => { try { return /^https?:$/.test(new URL(v).protocol); } catch { return false; } };
document.documentElement.classList.add('js');
$('year').textContent = new Date().getFullYear();

/* ============================ Menu mobile ============================ */
const menuToggle = $('menuToggle');
const navLinks = $('navLinks');
function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
}
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
});

/* ===== Barre de progression, bouton « haut de page », lien actif ===== */
const progress = $('scrollProgress');
const toTop = $('toTop');
const sectionLinks = [...navLinks.querySelectorAll('a[href^="#"]:not(.nav-contact)')];
const sections = sectionLinks.map((a) => document.querySelector(a.getAttribute('href')));
let ticking = false;
function onScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0) + '%';
  toTop.hidden = window.scrollY < 700;
  const probe = window.scrollY + 140;
  let current = -1;
  sections.forEach((s, i) => { if (s && s.offsetTop <= probe) current = i; });
  sectionLinks.forEach((a, i) => a.classList.toggle('active', i === current));
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
window.addEventListener('resize', onScroll);
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
onScroll();

/* ===== Apparition au scroll (contenu visible même si ça échoue) ===== */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
  }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
  revealEls.forEach((el) => io.observe(el));
  setTimeout(() => revealEls.forEach((el) => el.classList.add('visible')), 4000); // filet de sécurité
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

/* ====================== Application de la CONFIG ====================== */
const email = CONFIG.email.trim();
if (isEmail(email)) {
  $('emailBlock').hidden = false;
  $('emailText').textContent = email;
  $('emailText').href = 'mailto:' + email;
  $('emailBtn').hidden = false;
  $('emailBtn').href = 'mailto:' + email;
  $('copyEmail').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(email); e.target.textContent = 'Copié ✓'; }
    catch { e.target.textContent = 'Copie impossible'; }
    setTimeout(() => (e.target.textContent = 'Copier'), 2000);
  });
} else {
  $('copyEmail').remove();
}
if (CONFIG.cv.trim()) {
  ['cvHero', 'cvBtn'].forEach((id) => { $(id).href = CONFIG.cv.trim(); $(id).hidden = false; });
}
if (CONFIG.photo.trim()) {
  const img = new Image();
  img.alt = 'Portrait d’Absa Fall';
  img.onload = () => { $('monogram').remove(); $('artCard').classList.add('has-photo'); $('artCard').appendChild(img); };
  img.src = CONFIG.photo.trim();
}

/* ============== Clic sur un service → pré-remplit le sujet ============== */
document.querySelectorAll('.service-row').forEach((row) => {
  row.addEventListener('click', () => { $('subjectField').value = row.dataset.subject + ' — demande de contact'; });
});

/* ======================= Détail d'un projet ======================= */
const dlg = $('projectDialog');
let lastTrigger = null;
document.querySelectorAll('.project').forEach((card) => {
  card.addEventListener('click', () => {
    const id = card.dataset.project;
    const p = PROJECTS[id];
    if (!p) return;
    lastTrigger = card;
    $('dlgKicker').textContent = p.kicker;
    $('dlgTitle').textContent = p.title;
    $('dlgText').textContent = p.text;
    $('dlgPoints').replaceChildren(...p.points.map((t) => { const li = document.createElement('li'); li.textContent = t; return li; }));
    $('dlgTags').replaceChildren(...p.tags.map((t) => { const s = document.createElement('span'); s.textContent = t; return s; }));
    const links = $('dlgLinks');
    links.replaceChildren();
    const cfg = (CONFIG.projects && CONFIG.projects[id]) || {};
    [['repo', 'Voir le code', '↗'], ['demo', 'Voir la démo', '↗']].forEach(([k, label, arrow]) => {
      if (isUrl(cfg[k] || '')) {
        const a = document.createElement('a');
        a.className = 'btn btn-light'; a.href = cfg[k]; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent = label + ' ' + arrow;
        links.appendChild(a);
      }
    });
    if (!links.children.length) {
      const n = document.createElement('p');
      n.className = 'dlg-note';
      n.textContent = 'Les liens (code / démo) seront ajoutés lorsque ce projet sera publié.';
      links.appendChild(n);
    }
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  });
});
$('dlgClose').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // clic sur le fond
dlg.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });

/* ======================== Formulaire de contact ======================== */
const form = $('contactForm');
const status = $('formStatus');
const submitBtn = $('submitBtn');
function setStatus(msg, isError) { status.textContent = msg; status.classList.toggle('error', !!isError); }

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const name = (data.name || '').trim(), from = (data.email || '').trim();
  const subject = (data.subject || '').trim() || 'Message depuis ton portfolio';
  const message = (data.message || '').trim();

  form.querySelectorAll('input,textarea').forEach((f) => f.classList.remove('invalid'));
  const bad = [];
  if (name.length < 2) bad.push('name');
  if (!isEmail(from)) bad.push('email');
  if (message.length < 10) bad.push('message');
  if (bad.length) {
    bad.forEach((n) => form.elements[n].classList.add('invalid'));
    form.elements[bad[0]].focus();
    setStatus('Merci de remplir correctement les champs en rouge (message : 10 caractères minimum).', true);
    return;
  }

  if (CONFIG.formEndpoint.trim()) {            // envoi direct via Formspree
    submitBtn.disabled = true; setStatus('Envoi en cours…');
    try {
      const res = await fetch(CONFIG.formEndpoint.trim(), {
        method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: from, subject, message })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset(); setStatus('Merci ! Votre message a bien été envoyé. Je vous réponds très vite.');
    } catch {
      setStatus("L'envoi a échoué. Réessayez ou écrivez-moi directement par email.", true);
    } finally { submitBtn.disabled = false; }
    return;
  }
  if (isEmail(email)) {                         // sinon : ouvre l'application mail
    const body = `${message}\n\n— ${name} (${from})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Votre application mail va s’ouvrir avec le message prêt à envoyer.');
    return;
  }
  setStatus("Le formulaire n'est pas encore configuré (renseigner l'email dans script.js).", true);
});
