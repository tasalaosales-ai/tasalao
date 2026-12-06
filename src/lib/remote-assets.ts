// Imágenes y fuente del sitio.
// Las fotos y la fuente Arboria se sirven desde el CDN del sitio publicado
// en Lovable (salaos-flavor-to-chat.lovable.app): los binarios originales no
// se pueden subir a este repositorio desde el navegador, así que las rutas
// locales (@/assets/...) se reemplazan por estas URL remotas. Si los archivos
// se suben algún día a public/, basta con cambiar estas constantes.
// Las fotos de producto llegan desde la base de datos (product.image_url)
// y no pasan por este módulo.
// La foto del hero y la del banner mayorista no pudieron transferirse como
// binarios, así que usan fotos de la marca ya publicadas (bowl y cuatro sales).
const CDN = "https://salaos-flavor-to-chat.lovable.app";

export const arboriaFontUrl = `${CDN}/__l5e/assets-v1/406af7da-9bc9-4687-b8a6-7549502025a9/Arboria-Book.woff2`;

export const logoImage = `${CDN}/assets/ta-salao-logo-CwJFdkGS.svg`;
export const wordmarkImage = `${CDN}/assets/ta-salao-wordmark-D20QFce4.svg`;

export const heroImage = `${CDN}/__l5e/assets-v1/6be04ed4-49a3-4f44-8f95-1cf3f8548366/home-historia-sal-bowl.jpg`;
export const comercioImage = `${CDN}/__l5e/assets-v1/0b7a5a3a-56fc-4618-a5dd-01261a749bcc/home-4-sales-diseno.jpg`;

export const minaImage = {
  url: `${CDN}/__l5e/assets-v1/6be04ed4-49a3-4f44-8f95-1cf3f8548366/home-historia-sal-bowl.jpg`,
};

export const cuatroSaboresImage = {
  url: `${CDN}/__l5e/assets-v1/0b7a5a3a-56fc-4618-a5dd-01261a749bcc/home-4-sales-diseno.jpg`,
};

export const historia4Image = {
  url: `${CDN}/__l5e/assets-v1/c89fd040-da69-4bda-85d1-74154dad6282/historia-4-envases-recorte-corregido.jpg`,
};

export const cuatroSaboresHistoriaImage = {
  url: `${CDN}/__l5e/assets-v1/a0f22d8a-eeba-44fc-813a-80e11e61e533/ta-salao-cuatro-sabores.jpg`,
};

export const sealImage = {
  url: `${CDN}/__l5e/assets-v1/7416cf72-7d90-4200-ab94-65cd0191e23b/sello-sin-gluten.png`,
};

/** Fotos de respaldo cuando un producto no trae su propia imagen. */
export const fallbackImage1 = minaImage.url;
export const fallbackImage2 = cuatroSaboresImage.url;
export const fallbackImage3 = historia4Image.url;
