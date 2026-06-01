const SITE_CONFIG = {
  brand: 'SuperPelazo',
  alternativeBrand: 'Quiero Pelazo',
  affiliateTag: 'TU-TAG-21',
  amazonDomain: 'amazon.es',
  disclosure: 'En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.',
  apiMode: 'mock'
};

const FALLBACK_PRODUCTS = [
  {asin:'MOCK-SCALP-001',slug:'masajeador-silicona-ducha-suave',name:'Masajeador capilar de silicona para ducha',brand:'MockCare',category:'Masajeadores manuales',subcategory:'Silicona para ducha',price:'12,99 €',priceNote:'Dato simulado. Sustituir por API de Amazon.',rating:'4.6',reviews:'1.284',image:'assets/img/product-silicona.svg',gallery:['assets/img/product-silicona.svg','assets/img/product-silicona-2.svg'],badge:'Mejor para empezar',tagline:'El gesto sencillo para convertir el lavado en ritual.',features:['Púas suaves de silicona','Uso en seco o durante el lavado','Agarre cómodo','Fácil de limpiar'],benefits:['Ayuda a repartir el champú de forma más uniforme','Aporta sensación de limpieza profunda sin rascar','Favorece una rutina constante de masaje capilar'],problems:['Cuero cabelludo cargado','Rutina capilar poco constante','Sensación de poca limpieza en la raíz'],idealFor:['Principiantes','Cabello fino o cuero cabelludo sensible','Personas que quieren gastar poco'],notFor:['Quien busca un dispositivo electrónico','Personas con heridas, irritación intensa o dolor en el cuero cabelludo'],pros:['Precio bajo','Muy fácil de usar','No necesita carga'],cons:['No tiene funciones LED','Depende totalmente de la constancia'],specs:{Tipo:'Manual',Material:'Silicona suave',Uso:'Ducha/seco',Alimentación:'No aplica',Nivel:'Inicial'},affiliateUrl:'https://www.amazon.es/dp/MOCK-SCALP-001?tag=TU-TAG-21'},
  {asin:'MOCK-LED-002',slug:'peine-led-rojo-vibracion-capilar',name:'Peine LED rojo con vibración capilar',brand:'RedRoot Mock',category:'Peines LED rojo',subcategory:'LED + vibración',price:'59,90 €',priceNote:'Dato simulado. Sustituir por API de Amazon.',rating:'4.3',reviews:'742',image:'assets/img/product-led.svg',gallery:['assets/img/product-led.svg','assets/img/product-led-2.svg'],badge:'Más buscado',tagline:'Para quien quiere una rutina capilar más tecnológica.',features:['Luz roja LED','Vibración suave','Formato peine','Carga USB'],benefits:['Hace que la rutina sea más guiada y fácil de repetir','Combina masaje y luz roja en un mismo gesto','Aporta sensación de tratamiento premium en casa'],problems:['Falta de constancia','Interés por rutinas más completas','Búsqueda de herramientas capilares avanzadas'],idealFor:['Usuarios constantes','Personas que comparan antes de comprar','Quien busca un producto de ticket medio'],notFor:['Quien busca resultados inmediatos','Personas con patologías capilares no diagnosticadas','Uso sin leer instrucciones'],pros:['Producto diferencial','Buen argumento de comparativa','Mayor valor percibido'],cons:['Precio superior','Requiere carga','Hay que revisar certificaciones y fabricante'],specs:{Tipo:'Electrónico',Funciones:'LED rojo + vibración',Uso:'Seco',Alimentación:'USB',Nivel:'Intermedio'},affiliateUrl:'https://www.amazon.es/dp/MOCK-LED-002?tag=TU-TAG-21'},
  {asin:'MOCK-WOOD-003',slug:'cepillo-bambu-puas-redondeadas',name:'Cepillo de bambú con púas redondeadas',brand:'Bamboo Mock',category:'Cepillos suaves',subcategory:'Bambú y madera',price:'18,50 €',priceNote:'Dato simulado. Sustituir por API de Amazon.',rating:'4.5',reviews:'2.031',image:'assets/img/product-bambu.svg',gallery:['assets/img/product-bambu.svg'],badge:'Uso diario',tagline:'Desenreda con suavidad y masajea la raíz sin complicarte.',features:['Púas redondeadas','Mango de bambú','Cojín flexible','Uso diario'],benefits:['Mejora la experiencia de cepillado','Evita tirones innecesarios','Acompaña una rutina de cuidado suave'],problems:['Tirones al cepillar','Cabello fino','Necesidad de una herramienta diaria'],idealFor:['Cabello largo','Rutina diaria','Regalo práctico'],notFor:['Masaje intenso','Quien busca LED o vibración'],pros:['Bonito y natural','Apto para uso frecuente','Buen precio'],cons:['No sustituye un masajeador específico','No es impermeable como silicona'],specs:{Tipo:'Manual',Material:'Bambú/madera',Uso:'Seco',Alimentación:'No aplica',Nivel:'Inicial'},affiliateUrl:'https://www.amazon.es/dp/MOCK-WOOD-003?tag=TU-TAG-21'},
  {asin:'MOCK-PACK-004',slug:'pack-rutina-raiz-masajeador-peine',name:'Pack rutina raíz: masajeador + peine suave',brand:'SuperPelazo Selection',category:'Packs de rutina',subcategory:'Pack iniciación',price:'24,90 €',priceNote:'Dato simulado. Sustituir por API de Amazon.',rating:'4.7',reviews:'396',image:'assets/img/product-pack.svg',gallery:['assets/img/product-pack.svg'],badge:'Mejor calidad-precio',tagline:'Todo lo básico para empezar sin perder horas comparando.',features:['Masajeador manual','Peine suave','Rutina de 5 minutos','Uso en casa'],benefits:['Facilita empezar con una rutina completa','Evita comprar productos sueltos sin criterio','Ideal para regalo o primera compra'],problems:['No saber qué comprar','Demasiadas opciones en Amazon','Falta de rutina'],idealFor:['Principiantes','Compradores prácticos','Regalos de autocuidado'],notFor:['Usuarios que quieren LED','Quien ya tiene varias herramientas'],pros:['Compra simple','Buen ticket','Muy fácil de explicar'],cons:['No incluye dispositivo electrónico','Debe revisarse disponibilidad real'],specs:{Tipo:'Pack manual',Material:'Silicona + peine',Uso:'Ducha/seco',Alimentación:'No aplica',Nivel:'Inicial'},affiliateUrl:'https://www.amazon.es/dp/MOCK-PACK-004?tag=TU-TAG-21'},
  {asin:'MOCK-PRO-005',slug:'masajeador-capilar-electrico-cabezal-multiple',name:'Masajeador capilar eléctrico con cabezales suaves',brand:'ScalpPro Mock',category:'Masajeadores eléctricos',subcategory:'Eléctrico recargable',price:'39,99 €',priceNote:'Dato simulado. Sustituir por API de Amazon.',rating:'4.4',reviews:'921',image:'assets/img/product-electrico.svg',gallery:['assets/img/product-electrico.svg'],badge:'Más cómodo',tagline:'Masaje automático para quien quiere relajarse sin hacerlo manualmente.',features:['Cabezales suaves','Movimiento automático','Batería recargable','Uso seco'],benefits:['Reduce el esfuerzo manual','Aporta experiencia spa en casa','Bueno para rituales de noche'],problems:['Tensión acumulada','Pereza para masajear manualmente','Búsqueda de comodidad'],idealFor:['Personas que valoran comodidad','Uso relajante','Rutina nocturna'],notFor:['Quien quiere usarlo dentro de la ducha','Cuero cabelludo muy sensible'],pros:['Experiencia más premium','Masaje uniforme','Buen producto de comparativa'],cons:['Más voluminoso','Requiere mantenimiento y carga'],specs:{Tipo:'Electrónico',Funciones:'Masaje automático',Uso:'Seco',Alimentación:'Recargable',Nivel:'Intermedio'},affiliateUrl:'https://www.amazon.es/dp/MOCK-PRO-005?tag=TU-TAG-21'},
  {asin:'MOCK-DERMA-006',slug:'dermaroller-cuero-cabelludo-uso-cosmetico',name:'Rodillo cosmético para cuero cabelludo',brand:'DermaMock',category:'Herramientas avanzadas',subcategory:'Rodillos cosméticos',price:'14,95 €',priceNote:'Dato simulado. Sustituir por API de Amazon.',rating:'4.1',reviews:'518',image:'assets/img/product-derma.svg',gallery:['assets/img/product-derma.svg'],badge:'Avanzado',tagline:'Herramienta que exige más información, higiene y criterio.',features:['Formato rodillo','Uso cosmético','Requiere higiene estricta','No apto para cualquier usuario'],benefits:['Permite crear contenidos de guía y advertencias','Atrae búsquedas de intención alta','Funciona bien en comparativas avanzadas'],problems:['Compras impulsivas sin entender riesgos','Necesidad de guía clara','Dudas sobre uso correcto'],idealFor:['Usuarios informados','Rutinas cosméticas avanzadas','Comparativas educativas'],notFor:['Principiantes sin guía','Personas con irritación, heridas o problemas dermatológicos'],pros:['Búsqueda específica','Buen contenido educativo','Precio accesible'],cons:['Más delicado de recomendar','Requiere advertencias claras'],specs:{Tipo:'Manual avanzado',Material:'Metal/plástico',Uso:'Cosmético',Alimentación:'No aplica',Nivel:'Avanzado'},affiliateUrl:'https://www.amazon.es/dp/MOCK-DERMA-006?tag=TU-TAG-21'}
];

async function getProducts(){
  try{
    const res = await fetch('data/products.json');
    if(!res.ok) throw new Error('JSON no disponible');
    return await res.json();
  }catch(error){
    console.warn('Usando datos fallback para visualización local:', error.message);
    return FALLBACK_PRODUCTS;
  }
}
function qs(sel, scope=document){return scope.querySelector(sel)}
function qsa(sel, scope=document){return [...scope.querySelectorAll(sel)]}
function formatUrl(product){ return product.affiliateUrl || `https://www.${SITE_CONFIG.amazonDomain}/dp/${product.asin}?tag=${SITE_CONFIG.affiliateTag}` }
function productCard(product){
  return `<article class="product-card" data-category="${product.category}" data-rating="${product.rating}">
    <a class="product-media" href="producto.html?asin=${encodeURIComponent(product.asin)}" aria-label="Ver ficha de ${product.name}">
      <img src="${product.image}" alt="Imagen de ${product.name}" loading="lazy">
      <span class="badge">${product.badge}</span>
    </a>
    <div class="product-body">
      <p class="eyebrow">${product.category}</p>
      <h3 class="product-title"><a href="producto.html?asin=${encodeURIComponent(product.asin)}">${product.name}</a></h3>
      <p class="muted">${product.tagline}</p>
      <div class="rating" aria-label="Valoración simulada">★ ${product.rating} · ${product.reviews} opiniones mock</div>
      <div class="price-row">
        <div class="price">${product.price}<small>${product.priceNote || 'Precio dinámico vía API'}</small></div>
        <a class="btn small" href="${formatUrl(product)}" rel="sponsored nofollow noopener" target="_blank">Ver en Amazon</a>
      </div>
    </div>
  </article>`;
}
function renderProductGrid(products, selector='[data-products]'){
  const target = qs(selector); if(!target) return;
  target.innerHTML = products.map(productCard).join('');
}
function renderComparison(products){
  const target = qs('[data-comparison]'); if(!target) return;
  target.innerHTML = `<table><thead><tr><th>Producto</th><th>Mejor para</th><th>Tipo</th><th>Valoración mock</th><th>Precio mock</th><th></th></tr></thead><tbody>${products.map((p,i)=>`<tr><td><strong>${i+1}. ${p.name}</strong><br><span class="muted">${p.badge}</span></td><td>${p.idealFor.slice(0,2).join(', ')}</td><td>${p.specs.Tipo}</td><td><span class="score">${p.rating}</span>/5</td><td>${p.price}<br><small class="muted">API en producción</small></td><td><a class="btn small secondary" href="producto.html?asin=${p.asin}">Ver ficha</a></td></tr>`).join('')}</tbody></table>`;
}
function setupFilters(products){
  const panel = qs('[data-filter-panel]'); if(!panel) return;
  const search = qs('[data-filter-search]');
  const category = qs('[data-filter-category]');
  const rating = qs('[data-filter-rating]');
  const sort = qs('[data-filter-sort]');
  const reset = qs('[data-filter-reset]');
  const categories = [...new Set(products.map(p=>p.category))];
  category.innerHTML = `<option value="">Todas las categorías</option>` + categories.map(c=>`<option value="${c}">${c}</option>`).join('');
  const apply = () => {
    let list = [...products];
    const term = search.value.trim().toLowerCase();
    if(term) list = list.filter(p => [p.name,p.category,p.subcategory,p.badge,p.tagline].join(' ').toLowerCase().includes(term));
    if(category.value) list = list.filter(p => p.category === category.value);
    if(rating.value) list = list.filter(p => parseFloat(p.rating) >= parseFloat(rating.value));
    if(sort.value === 'rating') list.sort((a,b)=>parseFloat(b.rating)-parseFloat(a.rating));
    if(sort.value === 'price-asc') list.sort((a,b)=>parseFloat(a.price.replace(',','.'))-parseFloat(b.price.replace(',','.')));
    if(sort.value === 'price-desc') list.sort((a,b)=>parseFloat(b.price.replace(',','.'))-parseFloat(a.price.replace(',','.')));
    renderProductGrid(list);
    const count = qs('[data-count]'); if(count) count.textContent = `${list.length} productos mock`;
  };
  [search,category,rating,sort].forEach(el => el.addEventListener('input', apply));
  reset.addEventListener('click', () => { search.value=''; category.value=''; rating.value=''; sort.value=''; apply(); });
  apply();
}
function renderProductDetail(products){
  const root = qs('[data-product-detail]'); if(!root) return;
  const params = new URLSearchParams(location.search);
  const asin = params.get('asin') || products[0].asin;
  const product = products.find(p=>p.asin===asin) || products[0];
  document.title = `${product.name} | Opinión y comparativa | ${SITE_CONFIG.brand}`;
  const specRows = Object.entries(product.specs).map(([k,v])=>`<div class="spec-item"><strong>${k}</strong><br><span class="muted">${v}</span></div>`).join('');
  root.innerHTML = `<div class="gallery"><div class="main-image"><img id="mainProductImage" src="${product.image}" alt="${product.name}"></div><div class="thumbs">${product.gallery.map(img=>`<button type="button" data-thumb="${img}"><img src="${img}" alt="Miniatura de ${product.name}"></button>`).join('')}</div></div>
    <section class="detail-panel"><p class="eyebrow">Ficha editorial · ASIN mock ${product.asin}</p><h1>${product.name}</h1><p class="lead">${product.tagline}</p><span class="badge">${product.badge}</span><div class="rating" style="margin-top:14px">★ ${product.rating} · ${product.reviews} opiniones mock · datos preparados para API</div><div class="price-row" style="margin-top:18px"><div class="price">${product.price}<small>${product.priceNote}</small></div><a class="btn hot" href="${formatUrl(product)}" rel="sponsored nofollow noopener" target="_blank">Ver precio en Amazon</a></div><div class="affiliate-disclaimer">${SITE_CONFIG.disclosure}</div><h2 class="title-md">Por qué puede encajar contigo</h2><p>Este producto está pensado para personas que quieren cuidar el cuero cabelludo en casa sin perder tiempo entre cientos de resultados. La recomendación no promete detener la caída ni sustituye una valoración médica; se centra en usabilidad, constancia, seguridad de compra y relación calidad-precio.</p><h3>Beneficios principales</h3><ul>${product.benefits.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Problemas que ayuda a abordar</h3><ul>${product.problems.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pros-cons"><div class="info-box"><h3>Ideal para</h3><ul>${product.idealFor.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="info-box"><h3>No lo elegiría si...</h3><ul>${product.notFor.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="info-box"><h3>Pros</h3><ul>${product.pros.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="info-box"><h3>Contras</h3><ul>${product.cons.map(x=>`<li>${x}</li>`).join('')}</ul></div></div><h3>Especificaciones técnicas</h3><div class="spec-grid">${specRows}</div><h3>Opinión editorial</h3><p>Lo recomendaríamos como opción ${product.badge.toLowerCase()} dentro de una rutina realista: pocos minutos, movimientos suaves y expectativas prudentes. Antes de comprar, revisa en Amazon precio actualizado, disponibilidad, vendedor, garantía y opiniones recientes.</p></section>`;
  qsa('[data-thumb]').forEach(btn => btn.addEventListener('click', () => { qs('#mainProductImage').src = btn.dataset.thumb; }));
  injectProductSchema(product);
}
function injectProductSchema(product){
  const schema = {
    '@context':'https://schema.org', '@type':'Product', name: product.name, image: product.gallery,
    description: product.tagline, brand:{'@type':'Brand', name: product.brand}, sku: product.asin,
    aggregateRating:{'@type':'AggregateRating', ratingValue: product.rating, reviewCount: product.reviews.replace('.','')},
    review:{'@type':'Review', author:{'@type':'Organization', name:SITE_CONFIG.brand}, reviewBody:'Opinión editorial generada con datos mock para prototipo local. Sustituir por revisión real antes de publicar.', reviewRating:{'@type':'Rating', ratingValue: product.rating, bestRating:'5'}},
    offers:{'@type':'Offer', url: formatUrl(product), priceCurrency:'EUR', availability:'https://schema.org/InStock'}
  };
  const faq = {'@context':'https://schema.org','@type':'FAQPage',mainEntity:[
    {'@type':'Question',name:'¿Este producto garantiza crecimiento del pelo?',acceptedAnswer:{'@type':'Answer',text:'No. Es una herramienta de rutina capilar. No garantiza crecimiento ni sustituye diagnóstico médico.'}},
    {'@type':'Question',name:'¿El precio está actualizado?',acceptedAnswer:{'@type':'Answer',text:'En el prototipo es un dato simulado. En producción debe venir de Amazon y mostrarse según sus condiciones vigentes.'}}
  ]};
  const s1 = document.createElement('script'); s1.type='application/ld+json'; s1.textContent=JSON.stringify(schema);
  const s2 = document.createElement('script'); s2.type='application/ld+json'; s2.textContent=JSON.stringify(faq);
  document.head.append(s1,s2);
}
function setupMenu(){
  const btn = qs('[data-menu-toggle]'); const nav = qs('[data-nav]');
  if(btn && nav) btn.addEventListener('click',()=>{ nav.classList.toggle('open'); btn.setAttribute('aria-expanded', nav.classList.contains('open')); });
}
function setupNewsletter(){
  qsa('[data-newsletter]').forEach(form=>form.addEventListener('submit', e=>{e.preventDefault(); const msg=form.querySelector('[data-newsletter-msg]'); if(msg) msg.textContent='Formulario mock: conecta tu herramienta de email antes de publicar.';}));
}
function setupCookieBanner(){
  const storageKey = 'superpelazo-cookie-choice';
  if(localStorage.getItem(storageKey)) return;
  const banner = document.createElement('section');
  banner.className = 'cookie-banner';
  banner.setAttribute('aria-label', 'Aviso de cookies');
  banner.innerHTML = `<div class="cookie-banner__grid"><div><strong>Privacidad clara antes de publicar.</strong><p>Usamos solo almacenamiento técnico para recordar esta elección. Si activas analítica, publicidad o email marketing, añade proveedores reales y consentimiento granular en la <a href="cookies.html">política de cookies</a>.</p></div><div class="cookie-banner__actions"><button class="btn secondary small" type="button" data-cookie-reject>Rechazar no necesarias</button><button class="btn hot small" type="button" data-cookie-accept>Aceptar aviso</button></div></div>`;
  document.body.appendChild(banner);
  const saveChoice = choice => {
    localStorage.setItem(storageKey, JSON.stringify({choice, date: new Date().toISOString()}));
    banner.hidden = true;
  };
  banner.querySelector('[data-cookie-reject]').addEventListener('click', () => saveChoice('necessary'));
  banner.querySelector('[data-cookie-accept]').addEventListener('click', () => saveChoice('accepted'));
}
async function init(){
  setupMenu(); setupNewsletter(); setupCookieBanner();
  const products = await getProducts();
  renderProductGrid(products.slice(0, qs('body')?.dataset.page === 'home' ? 3 : products.length));
  renderComparison(products);
  setupFilters(products);
  renderProductDetail(products);
}
document.addEventListener('DOMContentLoaded', init);
