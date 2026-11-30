import initialProducts from '../catalogo-inicial.json';
import content from '../site-content-defaults.json';

const categories = { computadores:'Computadores', leitores:'Leitores', monitores:'Monitores', impressoras:'Impressoras', suprimentos:'Suprimentos' };

// Only the public seed catalog is bundled. No database, accounts or media uploads.
export function pagesApi(path) {
  if (path === '/api/products') return {products:initialProducts.filter(product => product.published), categories};
  if (path === '/api/categories') return {categories};
  if (path === '/api/content') return {content};
  throw new Error('A administração não está disponível na prévia pública. Use a instalação com servidor.');
}
