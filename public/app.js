// Contact links and language preference. Each t() call takes English first and French second.
const $=s=>document.querySelector(s), gh='https://github.com/BloodyBry',li='https://www.linkedin.com/in/adnane-el-yazidi-b870443b0/',email='adnane.elyazidi2212@gmail.com'
let fr=localStorage.language==='fr',filter=0
const t=(a,b)=>fr?b:a,icon=x=>'<img class="icon" alt="" src="'+x+'.svg">',social='<a aria-label="GitHub" href="'+gh+'">'+icon('github')+'</a><a aria-label="LinkedIn" href="'+li+'">'+icon('linkedin')+'</a><a aria-label="Email" href="mailto:'+email+'">'+icon('mail')+'</a>'

// Work and training — dates, organisation, role, description and tools.
const jobs=()=>[
  [
    t(
      'May – Sep 2026',
      'Mai – sept. 2026'
    ),
    'BeeNet Africa · Rabat',
    t(
      'Web development intern',
      'Stage en développement web'
    ),
    t(
      'I worked on the public website and its administration panel. I built a Laravel module that collects quote requests, service requests and contact messages. In Filament, staff can follow each request, update its status and review attachments.',
      'J’ai travaillé sur le site public et son espace d’administration. J’ai développé un module Laravel pour centraliser les demandes de devis, les demandes de service et les messages. Avec Filament, l’équipe peut suivre les dossiers, mettre à jour leur statut et consulter les pièces jointes.'
    ),
    'Laravel · MySQL · Filament · Blade · Tailwind CSS'
  ],
  [
    t(
      'Feb – Nov 2026',
      'Fév. – nov. 2026'
    ),
    'UX4MATION · '+t(
      'Remote',
      'À distance'
    ),
    t(
      'ServiceNow professional training',
      'Formation professionnelle ServiceNow'
    ),
    t(
      'During ten months of training, I set up classes for configuration items, identification rules and relationships in the CMDB. I used Query Builder to explore dependencies and CMDB Health to check data quality and identify incomplete records.',
      'Pendant dix mois de formation, j’ai configuré les classes d’éléments de configuration, les règles d’identification et les relations dans la CMDB. Avec Query Builder et CMDB Health, j’ai exploré les dépendances et repéré les fiches incomplètes.'
    ),
    'ServiceNow · ITSM · CMDB · CSDM'
  ]]

// Education — dates, institution and degree.
const education=()=>[
  [
    t(
      '2025 – Present',
      '2025 – En cours'
    ),
    'YouCode UM6P · Youssoufia, Maroc',
    t(
      'Full-stack development training',
      'Formation en développement Full Stack'
    )
  ],
  [
    '2023 – 2024',
    'École supérieure de technologie (ESTK) · Kénitra, Maroc',
    t(
      'Professional bachelor’s degree in Computer Engineering',
      'Licence professionnelle en génie informatique'
    )
  ],
  [
    '2021 – 2023',
    'École supérieure de technologie (ESTK) · Kénitra, Maroc',
    t(
      'University Diploma of Technology (DUT)',
      'Diplôme universitaire de technologie (DUT)'
    )
  ],
  [
    '2019 – 2020',
    'Lycée Abderrahman Ennacer · Kénitra, Maroc',
    t(
      'Baccalaureate in Mathematical Sciences B, with honours',
      'Baccalauréat en sciences mathématiques B, avec mention'
    )
  ]].map(([d,o,r])=>[d,fr?o:o.replace('Maroc','Morocco'),r])

// Project data — name, category, technologies, subtitle, summary, approach and optional GitHub repository name.
// Category 1 = Web, 2 = API & Back-end, 3 = Product design. The first project has index 0.
const projects=()=>[
  [
    'GeoAssist',
    1,
    'React · Leaflet · Express · MongoDB',
    t(
      'Field service coordination',
      'Gestion des interventions'
    ),
    t(
      'Clients report a breakdown at a site. Technicians find nearby requests on a map and follow the repair from assignment to completion.',
      'Les clients signalent une panne sur un site. Les techniciens repèrent les demandes sur la carte et suivent la réparation jusqu’à sa clôture.'
    ),
    t(
      'I modelled sites, sectors and geographic coordinates in MongoDB. A technician needs a saved position before searching within a five-kilometre radius. I tested that condition in Postman and used role checks to separate the client and technician workflows.',
      'J’ai modélisé les sites, secteurs et coordonnées dans MongoDB. Le technicien doit enregistrer sa position avant une recherche dans un rayon de cinq kilomètres. J’ai testé cette condition dans Postman et séparé les parcours client et technicien par rôle.'
    )
  ],
  [
    'FleetTrackPRO',
    2,
    'Express · MongoDB · React · Joi',
    t(
      'Fleet management',
      'Gestion de flotte'
    ),
    t(
      'A transport team can register trucks and trailers, update their details and archive vehicles while keeping their records.',
      'Une équipe de transport peut enregistrer des camions et remorques, modifier leurs fiches et archiver les véhicules en conservant leur historique.'
    ),
    t(
      'I built the FlotteManager API with separate permissions for users and administrators. Joi checks incoming data, and access and refresh tokens handle authentication. The React management interface is in progress.',
      'J’ai développé l’API FlotteManager avec des droits distincts pour les utilisateurs et les administrateurs. Joi valide les données et des jetons d’accès et de renouvellement assurent l’authentification. L’interface React est en cours de développement.'
    ),
    'gestion-flotte-api'
  ],
  [
    'MaterialDesk',
    2,
    'Node.js · Express · Mongoose · JWT',
    t(
      'Equipment inventory',
      'Gestion de matériel'
    ),
    t(
      'An inventory API controls who can read and change equipment records. Six automated tests passed.',
      'Une API d’inventaire contrôle les accès aux fiches de matériel. Six tests automatisés ont réussi.'
    ),
    t(
      'I separated routing, business logic and database access so that each layer can change independently. I ran MongoDB in Docker and used the Node.js test runner to check API behaviour.',
      'J’ai séparé les routes, la logique métier et l’accès aux données pour pouvoir modifier chaque couche indépendamment. J’ai lancé MongoDB avec Docker et vérifié le comportement de l’API avec le module de test de Node.js.'
    )
  ],
  [
    'Diago',
    3,
    t(
      'Product design · UML · Mobile',
      'Conception produit · UML · Mobile'
    ),
    t(
      'Vehicle diagnostics · Under construction',
      'Diagnostic automobile · En construction'
    ),
    t(
      'A mobile service in development for booking an at-home diagnostic or a used-car inspection before purchase.',
      'Un service mobile en développement pour réserver un diagnostic à domicile ou une inspection avant l’achat d’une voiture d’occasion.'
    ),
    t(
      'For my capstone project, I mapped how customers could find independent technicians and coordinate by phone. The specification separates the two mobile experiences from a desktop administration panel. I am working on the data model and booking flow.',
      'Pour mon projet fil rouge, j’ai défini comment trouver un diagnosticien indépendant et convenir d’un rendez-vous par téléphone. Le cahier des charges distingue les deux parcours mobiles et l’administration sur ordinateur. Je travaille sur le modèle de données et la réservation.'
    )
  ],
  [
    'Solive',
    2,
    'NestJS · TypeScript · MongoDB · Docker',
    t(
      'Construction sites · In progress',
      'Suivi de chantier · En cours'
    ),
    t(
      'A backend for recording construction sites and tracking issues that need corrective work.',
      'Un backend pour répertorier les chantiers et suivre les non-conformités à corriger.'
    ),
    t(
      'I defined roles for works supervisors, site managers and administrators, then set up a strict TypeScript project. The first phase covers database configuration, input validation and a script for creating initial users.',
      'J’ai défini les rôles de conducteur de travaux, chef de chantier et administrateur, puis configuré TypeScript en mode strict. La première phase couvre la base de données, la validation des entrées et le script de création des premiers utilisateurs.'
    )
  ],
  [
    'Sportivia',
    1,
    'Node.js · EJS · PostgreSQL',
    t(
      'Municipal sports',
      'Sport municipal'
    ),
    t(
      'SportConnect Pro brings sports activities, venues and time slots together in a municipal catalogue.',
      'SportConnect Pro regroupe les activités, les infrastructures et les créneaux sportifs dans un catalogue municipal.'
    ),
    t(
      'I used the native Node.js HTTP server to handle routes and EJS to render pages. The activity list and creation form use a PostgreSQL database seeded with example activities.',
      'J’ai utilisé le serveur HTTP natif de Node.js pour les routes et EJS pour les vues. La liste et le formulaire de création s’appuient sur une base PostgreSQL initialisée avec des activités de démonstration.'
    ),
    'sportconnect-pro'
  ],
  [
    'Matchi',
    1,
    'Laravel · MySQL · Blade',
    t(
      'Sports venue booking',
      'Réservation de terrains'
    ),
    t(
      'Players check availability, book a pitch and leave reviews. Managers maintain time slots and reservations.',
      'Les joueurs consultent les disponibilités, réservent un terrain et déposent un avis. Les gestionnaires gèrent créneaux et réservations.'
    ),
    t(
      'I organised the application around the booking process and separate dashboards for administrators and venue managers. Blade renders the pages and MySQL stores venues, bookings and reviews.',
      'J’ai organisé l’application autour de la réservation, avec des espaces distincts pour les administrateurs et les gestionnaires. Blade génère les pages et MySQL conserve les terrains, les réservations et les avis.'
    )
  ],
  [
    'SpeedTap!',
    1,
    'JavaScript · DOM · CSS · localStorage',
    t(
      'Browser interaction',
      'Interaction web'
    ),
    t(
      'A timed browser exercise with classic and precision modes, three difficulty settings and personal records.',
      'Un exercice chronométré avec modes classique et précision, trois difficultés et des records personnels.'
    ),
    t(
      'In Click Fast, I handled target clicks, round duration and score updates with DOM events. The browser keeps past results locally so players can compare 10, 20 and 30 second rounds.',
      'Dans Click Fast, j’ai géré les clics, le chronomètre et le score avec les événements du DOM. Le navigateur conserve les résultats pour comparer les manches de 10, 20 et 30 secondes.'
    ),
    'click-fast'
  ],
  [
    t(
      'Bus departures',
      'Départs de bus'
    ),
    1,
    'React · Vite · JavaScript',
    t(
      'Passenger information',
      'Information voyageurs'
    ),
    t(
      'A React exercise for filtering departures and checking the details of an individual bus journey.',
      'Un exercice React pour filtrer les départs et consulter les détails d’un trajet.'
    ),
    t(
      'I split the interface into a filter, departure list and detail view. The parent component keeps the filter and selected journey in state and passes them to the relevant components.',
      'J’ai séparé le filtre, la liste et la fiche de départ. Le composant parent conserve le filtre et le trajet sélectionné dans son état et les transmet aux composants concernés.'
    )
  ]]
const tags=s=>s.split(' · ').map(x=>'<span>'+x+'</span>').join('')

// Each certificate ID must match both a .png preview and a .pdf download.
const credentials=[
 ['csa','Certified System Administrator (CSA)','2026-04-24'],
 ['configure','Configure the CMDB','2026-11-24'],
 ['health','CMDB Health','2026-11-29']
]

// Match each organisation to its logo in the experience, education and training sections.
const organisationLogos = [
  ['YouCode', 'um6p', 'UM6P'],
  ['ESTK', 'est', 'EST Kénitra'],
  ['BeeNet Africa', 'beenet', 'BeeNet Africa'],
  ['UX4MATION', 'ux4mation', 'UX4MATION'],
  ['Orange Digital Center', 'orange', 'Orange Digital Center'],
  ['ALX Africa', 'alx', 'ALX Africa']
];

function rows(a) {
  return a.map(([d, o, r, p, s]) => {
    const match = organisationLogos.find(([organisation]) => o.includes(organisation));
    const logo = match
      ? `<div class="school${['um6p', 'est'].includes(match[1]) ? '' : ' org-logo'}"><img class="${match[1]}" loading="eager" fetchpriority="low" decoding="async" src="${match[1]}.webp" alt="${match[2]}"></div>`
      : '';
    return `<article${logo ? ' class="has-logo"' : ''}><time>${d}</time><div><b>${o}</b><h3>${r}</h3>${p ? '<p>' + p + '</p>' : ''}${s ? '<div class="tags">' + tags(s) + '</div>' : ''}</div>${logo}</article>`;
  }).join('');
}

// Shared dialog and document previews.
const modal=$('dialog')
function openModal(body,title,mode=''){
 modal.className=mode
 modal.setAttribute('aria-label',title)
 modal.innerHTML=`<button class="close" aria-label="${t('Close','Fermer')}" onclick="modal.close()">×</button>`+body
 modal.showModal()
 if(modal.querySelector(".gallery"))swipe(modal.querySelector(".gallery"),delta=>switchSlide(slide+delta))
 modal.scrollTop=0
}
modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()}
modal.onclose=()=>modal.innerHTML=''
const pdf=id=>`<a class="pdf" href="${id}.pdf" download>${icon('download')}${t('Download PDF','Télécharger le PDF')}</a>`
function certificate(i){
 const [id,name]=credentials[i]
 openModal(`<div class="lightbar"><strong>${name}</strong>${pdf(id)}</div><img class="proof" src="${id}.png" alt="${name}">`,name,'wide')
}
function certs(){
 return credentials.map(([id,name,date],i)=>`<section><button class="preview" aria-label="${t('View','Voir')} ${name}" onclick="certificate(${i})"><img loading="eager" fetchpriority="low" decoding="async" src="${id}.png" alt="${name}"></button><b>ServiceNow${i?' · Micro-Certification':''}</b><h3>${name}</h3><time>${new Intl.DateTimeFormat(fr?'fr-FR':'en-GB',{dateStyle:'long',timeZone:'UTC'}).format(new Date(date))}</time><div class="links"><button onclick="certificate(${i})">${t('View','Agrandir')}</button>${pdf(id)}</div></section>`).join('')
}

// Project images are keyed by project index. Running photos use a separate key.
const media=()=>({
 0:[['geo.webp',t('Location and availability','Position et disponibilité')]],
 7:['Accueil','Configuration','Partie','Résultats'].map((x,i)=>['tap'+(i+1)+'.webp', 'Click Fast! · '+(fr?x:['Home','Settings','Round','Results'][i])]),
 3:[['diago.webp','Diago']],
 running:[['run1.webp',t('Casablanca Half Marathon','Semi-marathon de Casablanca')],['run2.webp',t('Race bib 212','Dossard 212')],['run3.webp',t('Rabat International Marathon','Marathon international de Rabat')]]
})
let group=0,slide=0
function switchSlide(n){
 const items=media()[group]
 slide=(n+items.length)%items.length
 const [src,alt]=items[slide]
 $('#frame').src=src;$('#frame').parentElement.href=src;$('#frame').alt=alt;$('#caption').textContent=alt
 document.querySelectorAll('.thumbs button').forEach((x,i)=>x.setAttribute('aria-pressed',i===slide))
}
function gallery(i,n=0){
 group=i;slide=n
 const items=media()[i]
 return `<div class="gallery g${i}"><a href="${items[n][0]}" target="_blank" rel="noopener" onclick="this.href=this.querySelector('img').src"><img id="frame" src="${items[n][0]}" alt="${items[n][1]}"></a><div id="caption" aria-live="polite">${items[n][1]}</div>${items.length>1?'<div class="thumbs">'+items.map(([src,alt],j)=>'<button onclick="switchSlide('+j+')" aria-pressed="'+(n===j)+'"><img src="'+src+'" alt="'+alt+'"></button>').join('')+'</div>':''}</div>`
}
function run(i){openModal(gallery('running',i),'Off Screen','wide')}
function show(i){
 const [n,,s,c,p,q,r]=projects()[i]
 openModal(`<b>${c}</b><h2>${n}</h2>${media()[i]?gallery(i):''}<p>${p}</p><h3>${t('My approach','Ma démarche')}</h3><p>${q}</p><div class="tags">${tags(s)}</div>${r?'<a class="secondary" href="'+gh+'/'+r+'">GitHub</a>':''}`,n,media()[i]?'wide':'')
}
document.addEventListener('keydown',e=>{
 if(!modal.open&&document.activeElement.closest('#catalog')&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
 if(modal.open&&$('#frame')&&['ArrowRight','ArrowLeft'].includes(e.key))switchSlide(slide+(e.key==='ArrowRight'?1:-1))
 if(e.key==='Escape')menu(false)
})

// Display order. Change these numbers to move projects without breaking their gallery links.
const order=[0,7,3,1,2,4,5,6,8]
let selected=0,colors=['violet','citrus','ocean','rose'],tone=Math.max(0,colors.indexOf(localStorage.tone))
let reduced=matchMedia('(prefers-reduced-motion:reduce)'),paused=localStorage.motion?localStorage.motion==='off':reduced.matches

// Project filters, navigation and swipe gestures.
function list(k,which){
 filter=k
 const data=projects()
 const filtered=order.filter(i=>!k||data[i][1]===k)
 selected=filtered.includes(which)?which:filtered[0]
 $('#filters').innerHTML=[t('All','Tous'),'Web','API & Back-end',t('Product design','Conception')].map((s,i)=>`<button aria-pressed="${i===k}" onclick="list(${i})">${s}</button>`).join('')
 $('#catalog').innerHTML='<div class="index" aria-label="'+t('Project list','Liste des projets')+'">'+filtered.map(i=>'<button onclick="choose('+i+')" data-item="'+i+'">'+data[i][0]+'</button>').join('')+'</div><div class="viewer"><div id="feature" aria-live="polite"></div><div class="controls"><button id="details" class="primary" onclick="show(selected)">'+t('Project details','Voir le projet')+' ＋</button>'+(filtered.length>1?'<span id="position"></span><button class="round" onclick="step(-1)" aria-label="'+t('Previous project','Projet précédent')+'">'+icon('chevron-left')+'</button><button class="round" onclick="step(1)" aria-label="'+t('Next project','Projet suivant')+'">'+icon('chevron-right')+'</button>':'')+'</div></div>'
 choose(selected)
 swipe($('#feature'),step)
}
function swipe(el,fn){
 let start
 el.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 el.ontouchend=e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))fn(dx>0?-1:1)
 start=null}
}
const items=()=>[...document.querySelectorAll('.index button')]
function step(d){
 const a=items(),i=a.findIndex(b=>Number(b.dataset.item)===selected)
 const next=a[(i+d+a.length)%a.length]
 choose(Number(next.dataset.item))
 if(document.activeElement.closest(".index"))next.focus({preventScroll:true})
}
function choose(i){
 selected=i
 const [n,,s,c,p]=projects()[i],pics=media()[i],a=items()
 a.forEach((b,j)=>{
 let active=Number(b.dataset.item)===i
 b.setAttribute('aria-pressed',active)
 if(active){
 if($('#position'))$('#position').textContent=(j+1)+' / '+a.length
 if(b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollLeft=b.offsetLeft-12
 }})
 const cover=pics?'<img src="'+pics[0][0]+'" alt="'+n+'">'+(i===7?'<small>'+t('4 mockups','4 maquettes')+'</small>':''):'<span class="art art'+i+'"><strong>'+n+'</strong></span>'
 $('#feature').innerHTML=`<button class="cover f${i}" onclick="show(${i})" aria-label="${t('Open','Ouvrir')} ${n}">${cover}</button><div class="desc"><b>${c}</b><h3>${n}</h3><p>${p}</p><div class="tags">${tags(s)}</div></div>`
}

// Appearance is independent from the four existing accent palettes.
// Always start each page load in light mode.
let appearance = 'light';
function applyAppearance(){
 document.documentElement.dataset.mode=appearance;
 const btn=$('.theme-toggle');
 if(!btn)return;
 const isDark=appearance==='dark';
 btn.setAttribute('aria-pressed',String(isDark));
 btn.setAttribute('aria-label',t('Dark mode','Mode sombre'));
 btn.title=isDark?t('Switch to light mode','Passer en mode clair'):t('Switch to dark mode','Passer en mode sombre');
 btn.innerHTML=isDark?'<span aria-hidden="true">☀</span>':'<span aria-hidden="true">☾</span>';
}
function toggleAppearance(){
 appearance=appearance==='dark'?'light':'dark';
 applyAppearance();
}

// Palette and motion preferences are stored in the visitor’s browser.
function colorCycle(){
 tone=(tone+1)%colors.length
 localStorage.tone=colors[tone]
 document.documentElement.dataset.tone=colors[tone]
 if(!paused) $('.face').animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:580,easing:'ease-out'})
}
function motion(toggle=false){
 if(toggle){paused=!paused;localStorage.motion=paused?'off':'on'}
 document.documentElement.classList.toggle('paused',paused)
 let btn=$('.motion')
 btn.setAttribute('aria-label',paused?t('Play animations','Activer les animations'):t('Pause animations','Suspendre les animations'))
 btn.title=btn.getAttribute('aria-label')
 btn.innerHTML=paused?'▶':'Ⅱ'
}
const flower='<i class="flower" aria-hidden="true">'+Array.from({length:6},(_,i)=>'<i style="--d:'+i*30+'deg"></i>').join('')+'</i>'

// Scrolling technology strip.
const tech=['JavaScript','React','Node.js','MongoDB','Laravel','ServiceNow','TypeScript','NestJS','PostgreSQL','Docker']
function strip(){return '<div class="strip"><div class="belt">'+[0,1].map(j=>'<div aria-hidden="'+!!j+'">'+tech.map(x=>'<span>'+flower+x+'</span>').join('')+'</div>').join('')+'</div><button class="motion" onclick="motion(true)"></button></div>'}
function sticker(){
 let title=t('Change colors','Changer de couleur')
 let label=(title+' ✦ ').repeat(2)
 return '<button onclick="colorCycle()" title="'+title+'" aria-label="'+title+'" class="sticker"><span aria-hidden="true" class="ring">'+Array.from(label).map((x,i)=>'<i style="--deg:'+360*i/Array.from(label).length+'deg">'+x+'</i>').join('')+'</span><span class="face" aria-hidden="true"><i></i></span></button>'
}
function menu(v){$('nav').classList.toggle('open',v);$('.menu').setAttribute('aria-expanded',v)}
function change(v){
 if(fr===v)return
 let loc=[...document.querySelectorAll('.block')].find(el=>el.getBoundingClientRect().bottom>100&&el.getBoundingClientRect().top<100)
 let y=loc?.getBoundingClientRect().top
 fr=v;localStorage.language=fr?'fr':'en';render()
 if(loc&&document.getElementById(loc.id))window.scrollBy({top:document.getElementById(loc.id).getBoundingClientRect().top-y,behavior:'instant'})
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}),{rootMargin:'0px 0px 30px 0px'})

// Page layout, bilingual copy and section headings.
function render(){
 document.documentElement.lang=fr?'fr':'en'
 document.documentElement.dataset.tone=colors[tone]
 let nav=['profiles','projects','experience','education','skills','credentials','running'],names=[t('About','Profil'),t('Projects','Projets'),t('Experience','Expérience'),t('Education','Formation'),t('Skills','Compétences'),'Certifications',t('Off Screen','Hors écran')]
 $('header').innerHTML=`<div class="wrap top"><a href="#" class="brand" aria-label="Adnane El Yazidi">${flower}Adnane.</a><nav>${nav.map((n,i)=>'<a href="#'+n+'">'+names[i]+'</a>').join('')}<a class="nav-contact" href="#contact">Contact</a></nav><div class="lang">${['EN','FR'].map((l,i)=>`<button aria-pressed="${i===+fr}" onclick="change(${!!i})">${l}</button>`).join('')}</div><a class="contact" href="#contact" onclick="menu(false)">Contact</a><button class="menu" aria-expanded="false" aria-label="Menu">${icon('menu')}</button><button class="theme-toggle" type="button" onclick="toggleAppearance()"></button></div>`
 applyAppearance();
 $('.menu').onclick=()=>menu(!$('nav').classList.contains('open'))
 $('nav').onclick=()=>menu(false)
 $('main').innerHTML=`<section class="intro"><div class="wrap hero"><div class="copy"><div class="hello">${t("Hey, I’m","Salut, moi c’est")}<i></i></div>
 <h1><span>Adnane</span> <span>El Yazidi<em>.</em></span></h1>
 <div class="role">${t('Full-stack JavaScript Developer','Développeur Full Stack JavaScript')}<br>&amp; ${t('Certified ServiceNow Administrator','Administrateur ServiceNow certifié')}</div>
 <div class="actions"><a class="primary" href="#projects">${t('Explore projects','Voir mes projets')}</a><a class="secondary" href="CV_Adnane_El_Yazidi_Fr.pdf" download>${icon('download')}${t('Download CV (FR)','Télécharger le CV')}</a></div></div>
 <div class="stage"><div class="aura"></div><div class="portrait"><div class="cut"><img fetchpriority="high" src="suit.webp" alt="Adnane El Yazidi"></div></div><div class="marks" aria-hidden="true"><i></i></div><div class="code" aria-hidden="true">&lt;/&gt;</div>${sticker()}<div class="spark" aria-hidden="true">✦<i>✦</i></div></div>
 </div></section>${strip()}
 <div class="wrap block" id="profiles"><div class="lead"><h2>${t('About <em>me</em>','À <em>propos</em>')}</h2><div><p>${t('I’m a developer from Kénitra, Morocco. I studied computer engineering at EST Kénitra before joining YouCode UM6P. I build web applications for teams that manage equipment, vehicles and field repairs.','Je suis développeur, originaire de Kénitra. Après des études en génie informatique à l’EST de Kénitra, j’ai rejoint YouCode UM6P. Je développe des applications web pour les équipes qui gèrent du matériel, des véhicules et des interventions sur le terrain.')}</p><small>${t('Arabic (native) · French (advanced) · English (intermediate)','Arabe (langue maternelle) · Français (avancé) · Anglais (intermédiaire)')}</small></div></div><div class="profile"><div id="choices"></div><div id="focus" aria-live="polite"></div></div></div>
 <div class="wrap block" id="projects"><div class="heading"><h2>${names[1]}</h2><div id="filters"></div></div><div id="catalog"></div><a class="secondary" href="${gh}?tab=repositories">${icon('github')}${t('All GitHub repositories','Tous mes dépôts GitHub')}</a></div>
 <div class="wrap block" id="experience"><h2>${t('Professional <em>experience</em>','Expérience <em>professionnelle</em>')}</h2>${rows(jobs())}</div>
 <div class="wrap block" id="education"><h2>${names[3]}</h2>${rows(education())}</div>
<div class="dark"><div class="wrap block" id="skills"><h2>${t('Technical skills','Compétences techniques')}</h2><div class="grid">${[[t('Languages','Langages'),'JavaScript · TypeScript · PHP · SQL · HTML · CSS'],['Front-end','React · Vue.js · Tailwind CSS · Bootstrap · EJS · Blade'],['Back-end','Node.js · Express · NestJS · Laravel · Filament · REST API'],[t('Databases','Bases de données'),'MongoDB · Mongoose · MySQL · PostgreSQL'],['ServiceNow','ITSM · CMDB · CSDM · CMDB Health · Query Builder'],[t('Security & testing','Sécurité et tests'),'JWT · Joi · '+t('Role-based access · Unit and integration tests','Contrôle par rôle · Tests unitaires et d’intégration')],[t('Tools & methods','Outils et méthodes'),'Git · GitHub · Docker · npm · Postman · Jira · Agile/Scrum'],[t('Collaboration','Travail en équipe'),t('Communication · Adaptability · Problem solving','Communication · Adaptabilité · Résolution de problèmes')]].map(([n,s])=>'<div><h3>'+n+'</h3>'+s+'</div>').join('')}</div></div></div>
 <div class="wrap block" id="credentials"><h2>${t('Certifications &amp; <em>training</em>','Certifications et <em>formations</em>')}</h2><div class="certs">${certs()}</div>${rows([['12 / 2024','Orange Digital Center · Rabat',t('Web development training','Formation en développement web')],['04 / 2024','ALX Africa · Casablanca','AI Career Essentials (AiCE)']])}</div>
 <div class="wrap block" id="running"><div class="lead"><div><b>${t('Running','Course à pied')}</b><h2>${t('Off <em>Screen</em>','Hors <em>écran</em>')}</h2></div><p>${t('I run with Kenitra Running Club. Most of my kilometres are ordinary training runs, but a few come with a race bib and a medal. Here are three moments from race days, including my finish at the Casablanca Half Marathon.','Je cours avec le Kenitra Running Club. La plupart des kilomètres se font à l’entraînement. Certains se terminent avec un dossard et une médaille. Voici trois souvenirs de course, dont mon arrivée au semi-marathon de Casablanca.')}</p></div><div class="photos">${media().running.map(([src,cap],i)=>`<button onclick="run(${i})"><img src="${src}" loading="eager" fetchpriority="low" decoding="async" alt=""><span>${cap}</span></button>`).join('')}</div></div>`
 $('footer').innerHTML=`<div id="contact" class="block split-footer">
  <div class="poster-left">
   <span class="footer-kicker">Contact</span>
   <h2>${t('Don’t be<br>a stranger<span>.</span>','Faisons<br>connaissance<span>.</span>')}</h2>
   <a class="poster-cta" href="mailto:${email}">${t('Get in touch','Échangeons ensemble')} <span aria-hidden="true">↗</span></a>
   <div class="poster-name">Adnane<br>El Yazidi<span>.</span></div>
  </div>
  <div class="poster-right">
   <div class="poster-heading"><span class="footer-kicker">${t('Find me online','Retrouvez-moi en ligne')}</span>${flower}</div>
   <div class="poster-directory">
    <a href="mailto:${email}"><span><small>${t('Write','M’écrire')}</small>Email</span><span class="poster-arrow" aria-hidden="true">↗</span></a>
    <a href="${gh}" target="_blank" rel="noopener noreferrer"><span><small>${t('Explore my code','Découvrir mes projets')}</small>GitHub</span><span class="poster-arrow" aria-hidden="true">↗</span></a>
    <a href="${li}" target="_blank" rel="noopener noreferrer"><span><small>${t('Connect professionally','Échangeons professionnellement')}</small>LinkedIn</span><span class="poster-arrow" aria-hidden="true">↗</span></a>
   </div>
   <a class="poster-email" href="mailto:${email}">${email}</a>
   <div class="poster-bottom"><span>© ${new Date().getFullYear()} Adnane El Yazidi</span><a href="#">${t('Back to top','Retour en haut')} <span aria-hidden="true">↑</span></a></div>
  </div>
 </div>`
 list(filter,selected);profile(current);motion()
 activeSection();observer.disconnect()
 document.querySelectorAll('.block').forEach(el=>observer.observe(el))
 const stage=$('.stage')
 $('.intro').onpointermove=e=>{
 if(paused||e.pointerType==='touch')return
 const box=stage.getBoundingClientRect()
 stage.style.setProperty('--x',Math.min(1,Math.max(-1,(e.clientX-box.left)/box.width*2-1)))
 stage.style.setProperty('--y',Math.min(1,Math.max(-1,(e.clientY-box.top)/box.height*2-1)))
 }
 $('.intro').onpointerleave=()=>{stage.style.setProperty('--x',0);stage.style.setProperty('--y',0)}
}
let current=0

// Interactive profile tabs.
function profile(k){current=k;
const profiles=[['Full-stack',t('From a fault report to a repair','Du signalement à la réparation'),t('I connect the forms a client fills in to the map a technician uses. In GeoAssist, both views share the same site and intervention records.','Je relie les formulaires du client à la carte du technicien. Dans GeoAssist, les deux interfaces partagent les données des sites et des interventions.'),'React · Leaflet · Express · MongoDB',0],
['Back-end',t('Who can change a record?','Qui peut modifier une fiche ?'),t('For MaterialDesk, I separated authentication from role checks so that a signed-in user only has access to the equipment actions their role allows.','Dans MaterialDesk, je distingue l’authentification du contrôle des rôles. Chaque utilisateur accède uniquement aux opérations autorisées sur le matériel.'),'Node.js · JWT · Mongoose',2],
['ServiceNow',t('Mapping IT dependencies','Cartographier les dépendances IT'),t('At UX4MATION, I worked with configuration item classes and their relationships. I used Query Builder to trace dependencies and CMDB Health to find data quality issues.','Chez UX4MATION, j’ai travaillé sur les classes et les relations entre éléments de configuration. J’ai utilisé Query Builder pour explorer les dépendances et CMDB Health pour repérer les problèmes de qualité des données.'),'CMDB · ITSM · CSDM']]
$('#choices').innerHTML=profiles.map(([n],i)=>'<button aria-pressed="'+(i===k)+'" onclick="profile('+i+')">'+n+'</button>').join('')
let [n,h,p,a,j]=profiles[k];$('#focus').innerHTML='<h3>'+h+'</h3><p>'+p+'</p><div class="tags">'+tags(a)+'</div>'+(j===undefined?'<a class="more" href="#credentials">'+t('Credentials','Certifications')+'</a>':'<button class="more" onclick="show('+j+')">'+projects()[j][0]+' ＋</button>')}
render()

// Download project gallery images in the background after the page has rendered.
// Keep low request priority so the visible portrait and main content come first.
const preloadedProjectImages = new Map();
function preloadProjectImages() {
  // Honour the visitor's data-saver preference when available.
  if (navigator.connection?.saveData) return;
  for (const [key, photos] of Object.entries(media())) {
    if (key === 'running') continue; // These photos already load in the main page.
    for (const [src] of photos) {
      if (preloadedProjectImages.has(src) || document.querySelector('img[src="' + src + '"]')) continue;
      const img = new Image();
      img.fetchPriority = 'low';
      img.decoding = 'async';
      img.src = src;
      preloadedProjectImages.set(src, img);
    }
  }
}
window.addEventListener('load', () => {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(preloadProjectImages, { timeout: 1000 });
  } else {
    window.setTimeout(preloadProjectImages, 0);
  }
}, { once: true });

// Navigation highlight as the page scrolls.
function activeSection(){
 const pos=document.querySelector('header').offsetHeight+54
 for(const a of document.querySelectorAll('nav a')){
 const box=$(a.hash).getBoundingClientRect()
 const here=box.top<=pos && box.bottom>pos
 a.classList.toggle('active',here)
 if(here)a.setAttribute('aria-current','location')
 else a.removeAttribute('aria-current')
 }
}
window.addEventListener('scroll',activeSection,{passive:true})
activeSection()
