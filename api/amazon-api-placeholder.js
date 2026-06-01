/**
 * Amazon API adapter placeholder for SuperPelazo.
 *
 * IMPORTANT:
 * - Do not put Amazon credentials in frontend JavaScript.
 * - Use a backend, serverless function or edge function to sign requests.
 * - This project uses mock data in /data/products.json for local preview.
 * - Before production, review the current Amazon Associates and API conditions.
 * - PA-API documentation may be replaced or superseded by Amazon Creators API depending on marketplace and date.
 */

const AMAZON_CONFIG = {
  marketplace: 'www.amazon.es',
  partnerTag: 'TU-TAG-21',
  // accessKey: process.env.AMAZON_ACCESS_KEY,
  // secretKey: process.env.AMAZON_SECRET_KEY,
  // creatorApiClientId: process.env.AMAZON_CREATOR_API_CLIENT_ID,
  // creatorApiClientSecret: process.env.AMAZON_CREATOR_API_CLIENT_SECRET,
};

/**
 * Search products using the authorized Amazon API.
 * Replace this mock function with your backend endpoint:
 * GET /api/amazon/search?keywords=peine%20led%20rojo
 */
export async function searchProducts({ keywords, category, minPrice, maxPrice, page = 1 }) {
  console.info('Mock searchProducts()', { keywords, category, minPrice, maxPrice, page });
  return {
    source: 'mock',
    items: [],
    message: 'Implementar con Amazon Creators API/PA-API autorizada desde backend.'
  };
}

/**
 * Get one product by ASIN.
 * In production, request only resources allowed by Amazon and cache according to policy.
 */
export async function getProductByASIN(asin) {
  console.info('Mock getProductByASIN()', asin);
  return {
    source: 'mock',
    asin,
    message: 'Sustituir por endpoint backend firmado.'
  };
}

export async function getPrice(asin) {
  console.info('Mock getPrice()', asin);
  return { asin, price: null, currency: 'EUR', source: 'amazon-api-required' };
}

export async function getImage(asin) {
  console.info('Mock getImage()', asin);
  return { asin, imageUrl: null, source: 'amazon-api-required' };
}

export async function getAvailability(asin) {
  console.info('Mock getAvailability()', asin);
  return { asin, availability: null, source: 'amazon-api-required' };
}

export async function getRatingIfAllowed(asin) {
  console.info('Mock getRatingIfAllowed()', asin);
  return { asin, rating: null, reviewCount: null, note: 'Mostrar solo si la API/condiciones vigentes lo permiten.' };
}

export function generateAffiliateLink(asin, partnerTag = AMAZON_CONFIG.partnerTag) {
  if (!asin) throw new Error('ASIN requerido');
  return `https://${AMAZON_CONFIG.marketplace}/dp/${encodeURIComponent(asin)}?tag=${encodeURIComponent(partnerTag)}`;
}

/**
 * Suggested backend architecture:
 *
 * Frontend static page -> /api/products/search -> Backend signer -> Amazon authorized API
 *                                     |-> normalized response -> frontend cards
 *
 * Never expose secret keys in browser.
 */
