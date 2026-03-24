// ── Tchalou Volley — Shared Data & Functions ───────────────────

const MATCHES = [
  {leg:'LEG 01',date:'11/10/2025',time:'20:30',home:'KwadrO Amigos',away:'Tchalou',venue:'St Antonius Global Catering Arena',isHome:false},
  {leg:'LEG 02',date:'18/10/2025',time:'19:30',home:'Tchalou',away:'Asterix AVO Beveren',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 03',date:'02/11/2025',time:'16:30',home:'VC Oudegem',away:'Tchalou',venue:'Sportcentrum Sint-Gillis',isHome:false},
  {leg:'LEG 04',date:'08/11/2025',time:'16:30',home:'Darta Bevo Roeselare',away:'Tchalou',venue:'REO ARENA',isHome:false},
  {leg:'LEG 05',date:'15/11/2025',time:'19:30',home:'Tchalou',away:'Damesvolley DOK NOORD Gent',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 07',date:'07/12/2025',time:'18:00',home:'Tchalou',away:'NRG VC Geel',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 08',date:'10/12/2025',time:'20:30',home:'Servantes Volley Noorderkempen',away:'Tchalou',venue:'Sporthal Diepvenneke',isHome:false},
  {leg:'LEG 09',date:'17/12/2025',time:'20:30',home:'Tchalou',away:'VLAVO Saturnus Michelbeke',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 10',date:'20/12/2025',time:'20:00',home:'E.S. Charleroi Volley',away:'Tchalou',venue:'Salle Ballens ASB',isHome:false},
  {leg:'LEG 11',date:'03/01/2026',time:'19:30',home:'Tchalou',away:'Thuismakers Brabo Antwerp VT',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 12',date:'10/01/2026',time:'19:30',home:'Tchalou',away:'KwadrO Amigos Sint-Antonius Zoersel',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 13',date:'17/01/2026',time:'20:30',home:'Asterix AVO Beveren',away:'Tchalou',venue:'Topsporthal Meerminnen',isHome:false},
  {leg:'LEG 14',date:'24/01/2026',time:'20:00',home:'Tchalou',away:'VC Oudegem',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 15',date:'31/01/2026',time:'20:30',home:'Damesvolley DOK NOORD Gent',away:'Tchalou',venue:'EDUGO Arena',isHome:false},
  {leg:'LEG 16',date:'07/02/2026',time:'19:30',home:'Tchalou',away:'Darta Bevo Roeselare',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 18',date:'15/02/2026',time:'18:30',home:'NRG VC Geel',away:'Tchalou',venue:'Sporthal AXION',isHome:false},
  {leg:'LEG 19',date:'18/02/2026',time:'20:30',home:'Tchalou',away:'Servantes Volley Noorderkempen',venue:'BEOBANK Arena · Thuillies',isHome:true},
  {leg:'LEG 20',date:'21/02/2026',time:'20:30',home:'Thuismakers Brabo Antwerp VT',away:'Tchalou',venue:'Sporthal Arena',isHome:false},
  {leg:'LEG 21',date:'25/02/2026',time:'20:30',home:'VLAVO Saturnus Michelbeke',away:'Tchalou',venue:'Sporthal AVERBO',isHome:false},
  {leg:'LEG 22',date:'28/02/2026',time:'20:30',home:'Tchalou',away:'E.S. Charleroi Volley',venue:'BEOBANK Arena · Thuillies',isHome:true}
];

function parseMatchDate(dateStr, timeStr) {
  var p = dateStr.split('/');
  var t = (timeStr || '00:00').split(':');
  return new Date(parseInt(p[2]), parseInt(p[1])-1, parseInt(p[0]), parseInt(t[0]), parseInt(t[1]));
}

function getNextMatch() {
  var now = new Date();
  for (var i = 0; i < MATCHES.length; i++) {
    if (parseMatchDate(MATCHES[i].date, MATCHES[i].time) >= now) return MATCHES[i];
  }
  return null;
}

function getLastMatch() {
  var now = new Date();
  var last = null;
  for (var i = 0; i < MATCHES.length; i++) {
    if (parseMatchDate(MATCHES[i].date, MATCHES[i].time) < now) last = MATCHES[i];
  }
  return last;
}

function formatMatchDate(dateStr, opts) {
  var p = dateStr.split('/');
  var d = new Date(parseInt(p[2]), parseInt(p[1])-1, parseInt(p[0]));
  var options = opts || {weekday:'long', day:'numeric', month:'long', year:'numeric'};
  var s = d.toLocaleDateString('fr-BE', options);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ── Nav: highlight current page ───────────────────────────────
function initNav() {
  var page = document.body.dataset.page;
  document.querySelectorAll('.nav-menu a[data-page]').forEach(function(a) {
    a.classList.toggle('active', a.dataset.page === page);
  });

  // Mobile burger toggle
  var burger = document.querySelector('.nav-burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function() {
      nav.classList.toggle('nav-open');
    });
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(function(a) {
      a.addEventListener('click', function() {
        nav.classList.remove('nav-open');
      });
    });
  }
}

// ── Ticker ────────────────────────────────────────────────────
var TICKER_TEXT = 'CapitalatWork Tchalou Volley // Saison 2025-2026 // Watch Live Game // Follow us on Facebook';

function initTicker() {
  var el = document.getElementById('tickerInner');
  if (!el) return;
  var msgs = TICKER_TEXT.split('//').map(function(s){ return s.trim(); });
  var full = msgs.concat(msgs);
  el.innerHTML = full.map(function(m){
    return '<span class="tick"><span class="tick-sep">◆</span>' + m + '</span>';
  }).join('');
}

// ── Scroll animations ─────────────────────────────────────────
function initReveal() {
  var els = document.querySelectorAll('.nc,.player,.sp-logo,.why-card,.pkg,.ci,.cb,.cal-card,.mp-card');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e, i) {
      if (!e.isIntersecting) return;
      setTimeout(function() {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, (i % 8) * 55);
      io.unobserve(e.target);
    });
  }, { threshold: 0.06 });
  els.forEach(function(el) {
    if (el.style.opacity !== '1') {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
      io.observe(el);
    }
  });
}

// ── Derniers matchs section (home) ────────────────────────────
function buildLastMatchBar() {
  var el = document.getElementById('lastMatchBar');
  if (!el) return;
  var m = getLastMatch();
  if (!m) { el.style.display='none'; return; }
  var dateStr = formatMatchDate(m.date, {weekday:'short', day:'numeric', month:'short'});
  el.querySelector('.lm-leg').textContent = m.leg;
  el.querySelector('.lm-date').textContent = dateStr + ' · ' + m.time;
  var hEl = el.querySelector('.lm-home');
  var aEl = el.querySelector('.lm-away');
  hEl.textContent = m.home;
  aEl.textContent = m.away;
  hEl.classList.toggle('tchalou', m.isHome);
  aEl.classList.toggle('tchalou', !m.isHome);
}

// ── Prochain match card (home) ────────────────────────────────
function buildNextMatchCard() {
  var el = document.getElementById('nextMatchCard');
  if (!el) return;
  var m = getNextMatch();
  if (!m) {
    var section = document.getElementById('match-home');
    if (section) section.style.display = 'none';
    return;
  }
  var dateStr = formatMatchDate(m.date, {weekday:'long', day:'numeric', month:'long'});
  var homeClass = m.isHome ? 'nm-team home' : 'nm-team';
  var awayClass = !m.isHome ? 'nm-team home' : 'nm-team';
  el.innerHTML =
    '<div class="nm-label"><span class="nm-dot"></span>' + m.leg + ' — Prochain match</div>' +
    '<div class="nm-teams">' +
      '<span class="' + homeClass + '">' + m.home + '</span>' +
      '<span class="nm-sep">VS</span>' +
      '<span class="' + awayClass + '">' + m.away + '</span>' +
    '</div>' +
    '<div class="nm-meta">' +
      '<span>📅 ' + dateStr + '</span>' +
      '<span>⏰ ' + m.time + '</span>' +
      '<span>📍 ' + m.venue + '</span>' +
    '</div>' +
    '<a href="match.html" class="nm-more">Voir les détails →</a>';
}

// ── Playoff matches (Tchalou only) ───────────────────────────
const PLAYOFF_MATCHES = [
  {round:'1/4 de finale',leg:'Match Aller',date:'06/03/2026',time:'20:00',
   home:'E.S. Charleroi Volley',away:'CapitalatWork BAO Tchalou',
   venue:'Salle Ballens ASBL',isHome:false,
   scoreHome:3,scoreAway:1,played:true},
  {round:'1/4 de finale',leg:'Match Retour',date:'14/03/2026',time:'20:00',
   home:'CapitalatWork BAO Tchalou',away:'E.S. Charleroi Volley',
   venue:'BEOBANK Arena · Thuillies',isHome:true,
   scoreHome:3,scoreAway:0,played:true},
  {round:'1/4 de finale',leg:'Belle',date:'18/03/2026',time:'20:30',
   home:'CapitalatWork BAO Tchalou',away:'E.S. Charleroi Volley',
   venue:'BEOBANK Arena · Thuillies',isHome:true,
   scoreHome:3,scoreAway:0,played:true},
  {round:'1/2 de finale',leg:'Match Aller',date:'21/03/2026',time:'20:00',
   home:'CapitalatWork BAO Tchalou',away:'Asterix AVO Beveren',
   venue:'BEOBANK Arena · Thuillies',isHome:true,
   scoreHome:0,scoreAway:3,sets:'22-25 | 13-25 | 25-27',played:true},
  {round:'1/2 de finale',leg:'Match Retour',date:'28/03/2026',time:'20:00',
   home:'Asterix AVO Beveren',away:'CapitalatWork BAO Tchalou',
   venue:'Topsporthal Meerminnen',isHome:false,
   played:false}
];

function getNextPlayoffMatch() {
  var now = new Date();
  for (var i = 0; i < PLAYOFF_MATCHES.length; i++) {
    var m = PLAYOFF_MATCHES[i];
    if (!m.played && parseMatchDate(m.date, m.time) >= now) return m;
  }
  return null;
}

// ── Next playoff card (home page) ────────────────────────────
function buildNextPlayoffCard() {
  var el = document.getElementById('nextPlayoffCard');
  if (!el) return;
  var m = getNextPlayoffMatch();
  if (!m) {
    el.style.display = 'none';
    return;
  }
  var dateStr = formatMatchDate(m.date, {weekday:'long', day:'numeric', month:'long'});
  var homeClass = m.isHome ? 'po-nm-team tchalou' : 'po-nm-team';
  var awayClass = !m.isHome ? 'po-nm-team tchalou' : 'po-nm-team';
  el.innerHTML =
    '<div class="po-nm-eyebrow">Play-Off Champion &nbsp;·&nbsp; ' + m.round + '</div>' +
    '<div class="po-nm-leg">' + m.leg + '</div>' +
    '<div class="po-nm-teams">' +
      '<span class="' + homeClass + '">' + m.home + '</span>' +
      '<span class="po-nm-vs">VS</span>' +
      '<span class="' + awayClass + '">' + m.away + '</span>' +
    '</div>' +
    '<div class="po-nm-meta">' +
      '<span>📅 ' + dateStr + '</span>' +
      '<span>⏰ ' + m.time + '</span>' +
      '<span>📍 ' + m.venue + '</span>' +
    '</div>' +
    '<a href="calendrier.html#playoffs" class="po-nm-link">Voir le tableau &rarr;</a>';
}

// ── Actualités ───────────────────────────────────────────

// News manuelles (club, école de jeunes, magazine, événements…)
// Ajouter ici les actus qui ne peuvent pas être déduites des matchs.
const MANUAL_NEWS = [
  {
    date: '24/03/2026',
    tag: 'Événement',
    title: '<b>Smash &amp; Glam</b> — Le Bal de Fin de Saison',
    summary: 'La soirée de fin de saison au Garage Pasture approche ! Réservation obligatoire avant le 31 mars. Places limitées — entrée + repas inclus. Dress code : Chic &amp; Bleu.',
    sections: [
      '📅 Réservation obligatoire avant le 31 mars 2026',
      '📍 Lieu : Garage Pasture',
      '👗 Dress code : Chic et Bleu',
      '🎟️ Joueuses : 20€ | Adultes : 25€ | Enfants 8–12 ans : 10€ | -8 ans : Gratuit'
    ],
    link: 'news-smash-glam.html'
  },
  {
    date: '19/03/2026',
    tag: 'News de la semaine',
    title: '<b>En demi-finale !</b> Victoire 3-0 face à Charleroi',
    summary: 'Quelle soirée ! Tchalou s\'impose 3-0 (25-23, 25-22, 25-18) dans la belle du 1/4 de finale et se qualifie pour les demi-finales des Play-Offs ! Prochains rendez-vous face à Asterix Beveren les 21 et 28 mars.',
    sections: [
      '🏆 La Belle : Victoire 3-0 face à Charleroi (25-23, 25-22, 25-18)',
      '🎉 Qualification en demi-finale (Phase 2) des Play-Offs !',
      '📅 21 mars : Tchalou vs Asterix Beveren — à domicile (BEOBANK Arena)',
      '📅 28 mars : Asterix Beveren vs Tchalou — en déplacement',
      '🇪🇺 La route vers la Finale et l\'Europe se poursuit — Rêvons Ensemble !'
    ],
    link: 'news-semaine.html'
  },
  {
    date: '18/03/2026',
    tag: 'News de la semaine',
    title: '<b>La semaine Tchalou</b> du 14 au 18 mars',
    summary: 'Victoire retentissante en Play-Offs, bons résultats du week-end, Ugo à la télé, concours et bons plans partenaires : tout ce qu\'il s\'est passé cette semaine chez Tchalou Volley.',
    sections: [
      'Kelawin ! Victoire 3-0 face à Charleroi',
      'Next Game : Tchalou vs Charleroi — La Belle',
      'Les résultats du week-end',
      'Ugo à l\'émission "Tous Terrains" sur Télésambre',
      'Concours avec notre partenaire Artisaglace',
      'Bon plan : Gin de Thuin — 1 verre offert',
      'Agenda du week-end prochain'
    ],
    link: 'news-semaine.html'
  },
  {
    date: '15/02/2026',
    tag: 'Club',
    title: 'Stage Tchalou Game pendant les vacances',
    summary: 'L\'école de jeunes organise un stage de volley durant les vacances de Carnaval. Inscriptions ouvertes pour les enfants de 6 à 14 ans.',
    link: null
  },
  {
    date: '01/12/2024',
    tag: 'Magazine',
    title: 'Tchalou Magazine #4 est disponible',
    summary: 'Retrouvez interviews, coulisses et toute l\'actu du club dans la nouvelle édition du magazine officiel.',
    link: 'PDF/Tchalou-magazine-4-decembre-2024.pdf'
  }
];

function generateAutoNews() {
  var now = new Date();
  var auto = [];
  var tchalou = 'Tchalou';
  var tchalouFull = 'CapitalatWork BAO Tchalou';

  // Nom court de l'adversaire (enlève le nom Tchalou)
  function opponent(m) {
    var home = m.home, away = m.away;
    if (home.indexOf(tchalou) !== -1) return away;
    return home;
  }

  // Score Tchalou vs adversaire
  function tchalouScore(m) {
    var isTchalouHome = m.isHome || m.home.indexOf(tchalou) !== -1;
    return isTchalouHome
      ? {tc: m.scoreHome, adv: m.scoreAway}
      : {tc: m.scoreAway, adv: m.scoreHome};
  }

  // ── News auto depuis les matchs de playoffs joués ──
  for (var i = PLAYOFF_MATCHES.length - 1; i >= 0; i--) {
    var pm = PLAYOFF_MATCHES[i];
    if (!pm.played || pm.scoreHome == null) continue;
    var pDate = parseMatchDate(pm.date, pm.time);
    var ps = tchalouScore(pm);
    var pWin = ps.tc > ps.adv;
    var opp = opponent(pm);
    auto.push({
      date: pm.date,
      _sort: pDate,
      tag: 'Play-Offs',
      title: (pWin ? 'Victoire' : 'Défaite') + ' en ' + pm.round + ' (' + ps.tc + '-' + ps.adv + ')',
      summary: pm.leg + ' face à ' + opp + (pm.isHome ? ' à domicile' : ' en déplacement') + '. ' +
        (pWin ? 'Belle performance des Tchalou !' : 'Tout reste à jouer pour la suite.'),
      link: 'calendrier.html#playoffs'
    });
  }

  // ── News auto depuis les matchs de saison régulière joués ──
  for (var j = MATCHES.length - 1; j >= 0; j--) {
    var m = MATCHES[j];
    var mDate = parseMatchDate(m.date, m.time);
    if (mDate >= now) continue; // match pas encore joué
    if (m.scoreHome == null && m.scoreSets == null) continue; // pas de score renseigné
    var ms = {tc: m.isHome ? m.scoreHome : m.scoreAway, adv: m.isHome ? m.scoreAway : m.scoreHome};
    var mWin = ms.tc > ms.adv;
    auto.push({
      date: m.date,
      _sort: mDate,
      tag: 'LigA',
      title: (mWin ? 'Victoire' : 'Défaite') + ' face à ' + opponent(m) + ' (' + ms.tc + '-' + ms.adv + ')',
      summary: m.leg + (m.isHome ? ' à la BEOBANK Arena.' : ' en déplacement à ' + m.venue + '.') +
        (mWin ? ' Les filles enchaînent !' : ''),
      link: 'calendrier.html'
    });
  }

  // ── News auto pour le prochain match playoff à venir ──
  var nextPO = getNextPlayoffMatch();
  if (nextPO) {
    var poDate = parseMatchDate(nextPO.date, nextPO.time);
    var daysUntil = Math.ceil((poDate - now) / 86400000);
    if (daysUntil <= 7 && daysUntil >= 0) {
      var poDateStr = formatMatchDate(nextPO.date, {weekday:'long', day:'numeric', month:'long'});
      auto.push({
        date: nextPO.date,
        _sort: new Date(poDate.getTime() - 1000), // juste avant le match dans le tri
        tag: 'Play-Offs',
        title: nextPO.leg + ' : ' + nextPO.home + ' vs ' + nextPO.away,
        summary: nextPO.round + ' — ' + poDateStr + ' à ' + nextPO.time + '. ' +
          (nextPO.isHome ? 'Rendez-vous à la BEOBANK Arena !' : 'Déplacement à ' + nextPO.venue + '.'),
        link: 'calendrier.html#playoffs'
      });
    }
  }

  // ── News auto pour le prochain match de saison à venir ──
  var nextM = getNextMatch();
  if (nextM) {
    var nmDate = parseMatchDate(nextM.date, nextM.time);
    var daysUntilM = Math.ceil((nmDate - now) / 86400000);
    if (daysUntilM <= 7 && daysUntilM >= 0) {
      var nmDateStr = formatMatchDate(nextM.date, {weekday:'long', day:'numeric', month:'long'});
      auto.push({
        date: nextM.date,
        _sort: new Date(nmDate.getTime() - 1000),
        tag: 'LigA',
        title: 'Prochain match : ' + opponent(nextM),
        summary: nextM.leg + ' — ' + nmDateStr + ' à ' + nextM.time + '. ' +
          (nextM.isHome ? 'Match à domicile à la BEOBANK Arena.' : 'Déplacement à ' + nextM.venue + '.'),
        link: 'calendrier.html'
      });
    }
  }

  return auto;
}

function buildNewsSection() {
  var featEl = document.getElementById('newsFeatured');
  var gridEl = document.getElementById('newsGrid');
  if (!featEl && !gridEl) return;

  // Fusionner news auto + manuelles
  var auto = generateAutoNews();
  var manual = MANUAL_NEWS.map(function(n) {
    return {
      date: n.date,
      _sort: parseMatchDate(n.date, '12:00'),
      tag: n.tag,
      title: n.title,
      summary: n.summary,
      sections: n.sections || null,
      link: n.link
    };
  });

  var all = auto.concat(manual);
  // Trier par date décroissante
  all.sort(function(a, b) { return b._sort - a._sort; });

  // Dédoublonner : pas deux news avec le même titre
  var seen = {};
  var unique = [];
  for (var k = 0; k < all.length; k++) {
    if (!seen[all[k].title]) {
      seen[all[k].title] = true;
      unique.push(all[k]);
    }
  }

  // Trouver la "news de la semaine" pour la mettre en vedette à gauche
  var featuredIdx = -1;
  for (var f = 0; f < unique.length; f++) {
    if (unique[f].tag && unique[f].tag.toLowerCase().indexOf('semaine') !== -1) {
      featuredIdx = f;
      break;
    }
  }

  // Afficher la carte vedette (gauche)
  if (featEl) {
    if (featuredIdx !== -1) {
      var fn = unique[featuredIdx];
      var fdateStr = formatMatchDate(fn.date, {day:'numeric', month:'long', year:'numeric'});
      var flinkOpen = fn.link ? '<a href="' + fn.link + '" class="news-featured-card">' : '<div class="news-featured-card">';
      var flinkClose = fn.link ? '</a>' : '</div>';
      var sectionsHtml = '';
      if (fn.sections && fn.sections.length) {
        sectionsHtml = '<ul class="news-featured-sections">' +
          fn.sections.map(function(s) { return '<li>' + s + '</li>'; }).join('') +
        '</ul>';
      } else {
        sectionsHtml = '<p class="news-featured-summary">' + fn.summary + '</p>';
      }
      featEl.innerHTML = flinkOpen +
        '<div class="news-featured-eyebrow">' +
          '<span class="news-tag">' + fn.tag + '</span>' +
          '<span class="news-date">' + fdateStr + '</span>' +
        '</div>' +
        '<h3 class="news-featured-title">' + fn.title + '</h3>' +
        sectionsHtml +
        (fn.link ? '<span class="news-more">Lire la suite &rarr;</span>' : '') +
      flinkClose;
    } else {
      featEl.style.display = 'none';
    }
  }

  // Afficher la grille des 4 dernières news (hors vedette)
  if (gridEl) {
    var gridNews = unique.filter(function(n, idx) { return idx !== featuredIdx; });
    var html = '';
    var max = Math.min(gridNews.length, 4);
    for (var i = 0; i < max; i++) {
      var n = gridNews[i];
      var dateStr = formatMatchDate(n.date, {day:'numeric', month:'long', year:'numeric'});
      var tag = n.tag || '';
      var linkOpen = n.link ? '<a href="' + n.link + '" class="news-card">' : '<div class="news-card">';
      var linkClose = n.link ? '</a>' : '</div>';
      html += linkOpen +
        '<div class="news-date">' + dateStr + '</div>' +
        '<div class="news-tag">' + tag + '</div>' +
        '<h3 class="news-title">' + n.title + '</h3>' +
        '<p class="news-summary">' + n.summary + '</p>' +
        (n.link ? '<span class="news-more">Lire la suite &rarr;</span>' : '') +
      linkClose;
    }
    gridEl.innerHTML = html;
  }
}

// ── Dropdown with hover delay ─────────────────────────────
function initDropdowns() {
  document.querySelectorAll('.nav-dropdown').forEach(function(dropdown) {
    var submenu = dropdown.querySelector('.nav-submenu');
    if (!submenu) return;
    var timer;

    dropdown.addEventListener('mouseenter', function() {
      clearTimeout(timer);
      submenu.style.display = 'block';
    });

    dropdown.addEventListener('mouseleave', function() {
      timer = setTimeout(function() {
        submenu.style.display = '';
      }, 150);
    });

    submenu.addEventListener('mouseenter', function() {
      clearTimeout(timer);
    });

    submenu.addEventListener('mouseleave', function() {
      timer = setTimeout(function() {
        submenu.style.display = '';
      }, 150);
    });
  });
}
