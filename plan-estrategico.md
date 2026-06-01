# Plan estratégico SuperPelazo

## 1. Estrategia de proyecto

SuperPelazo es una tienda editorial afiliada orientada a personas que buscan productos para masajear, estimular y cuidar el cuero cabelludo en casa. La web combina estructura ecommerce con contenido SEO: categorías, subcategorías, listados filtrables, fichas editoriales, comparativas y guías de compra.

La propuesta evita promesas médicas. Habla de rutina, estimulación cosmética, comodidad y compra informada. El objetivo es convertir búsquedas comerciales e informativas en clics cualificados hacia Amazon.

## 2. Arquitectura web

- Home: propuesta de valor, categorías, recomendados, guía y confianza.
- Categorías: visión general y enlazado hacia subcategorías.
- Categoría: masajeadores manuales.
- Subcategoría: peines LED rojo con filtros.
- Productos: listado completo con filtros y tarjetas.
- Producto: ficha dinámica con datos mock y Schema.org.
- Comparativas: ranking y tabla.
- Guía de compra: artículo SEO largo.
- Contacto y legales.

## 3. Estructura de URLs recomendada

- `/`
- `/categorias/`
- `/masajeadores-capilares-manuales/`
- `/peines-led-rojo-crecimiento-cabello/`
- `/productos/`
- `/producto/{slug}/`
- `/comparativa-estimuladores-crecimiento-pelo/`
- `/guias/que-estimulador-capilar-comprar/`
- `/transparencia-afiliados/`

## 4. Wireframes textuales

### Home
Hero editorial a pantalla casi completa, título grande serif, bloque de confianza lateral, CTA principal, marquee, categorías visuales, productos recomendados, quote-block y guía destacada.

### Categoría
Breadcrumb, H1 SEO, texto de intención, CTA, explicación del problema, grid de productos y FAQs.

### Subcategoría
Breadcrumb, H1, descripción SEO, filtros visuales, productos, bloque editorial técnico y FAQs.

### Listado
H1, filtros por búsqueda/categoría/rating/orden, tarjetas con imagen, badge, precio API-ready, rating API-ready y CTA Amazon.

### Producto
Galería, titular SEO, badge, rating, precio, CTA Amazon, aviso de afiliado, beneficios, problemas, ideal/no ideal, pros/contras, especificaciones, opinión editorial, FAQs y Schema.org.

### Comparativa
H1, intención comercial, tabla ranking, criterios, recomendaciones por usuario y CTA interno.

### Guía
Artículo extenso con storytelling, errores, criterios de compra y enlaces internos.

## 5. Diseño visual

Inspiración: editorial premium, fondo abstracto pastel, tipografía serif grande, navegación limpia, layout asimétrico, tarjetas redondeadas, mucho aire y bloques visuales llamativos.

Paleta:
- Negro tinta: #101010
- Crema: #fffaf5
- Rosa: #f7b3c5
- Amarillo: #ffe45f
- Azul: #9deeff
- Beige: #f6f1e8

Tipografía:
- Display: Didot/Bodoni/Georgia fallback.
- Texto: Inter/Avenir/system-ui fallback.

## 6. SEO

### Keywords principales
- mejores cepillos estimuladores de cuero cabelludo
- comparativa de estimuladores de crecimiento de pelo
- qué estimulador capilar comprar
- estimuladores crecimiento pelo calidad precio
- mejores estimuladores para el crecimiento del cabello
- opiniones sobre cepillos para el crecimiento del pelo

### Enlazado interno
Home -> categorías -> subcategorías -> productos -> comparativas -> guías -> productos.
Cada ficha debe enlazar a su comparativa y guía correspondiente.

### Metas tipo
Home: “Comparativas y guías para elegir masajeadores capilares, peines LED rojo y cepillos de estimulación del cuero cabelludo.”
Categoría: “Guía y selección de masajeadores manuales para estimular el cuero cabelludo en casa.”
Producto: “Ficha editorial con beneficios, pros, contras, especificaciones y enlace de afiliado.”

## 7. CRO

- CTA visible sobre el fold.
- Aviso afiliado visible y no escondido.
- Badges editoriales útiles: mejor para empezar, más buscado, calidad-precio.
- Pros/contras claros.
- “Para quién no es” para generar confianza.
- Tablas comparativas con criterios simples.
- Filtros en móviles y escritorio.

## 8. Amazon API

Usar mock en desarrollo. En producción, conectar mediante backend propio o serverless. No exponer claves en frontend. Revisar condiciones vigentes de Amazon, especialmente si se debe usar Creators API en lugar de PA-API según marketplace y fecha.

## 9. Checklist

- Revisar dominio y marca.
- Sustituir datos mock por datos autorizados.
- Configurar ID de afiliado.
- Revisar legales con asesor.
- Añadir consentimiento cookies si hay analítica o píxeles.
- Crear sitemap real.
- Comprimir imágenes reales.
- Revisar Core Web Vitals.
- Validar Schema.org.
- Revisar enlaces patrocinados con rel="sponsored nofollow noopener".
