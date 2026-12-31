import catalog from './catalog.json';

const images = import.meta.glob(['@/assets/images/{products,slider,collections}/*.{png,svg}'], { eager: true, import: 'default' });
const photoColors = ['#E2E3FF', '#FFE8BC', '#FFC0BC', '#DEC699', '#E8DFCF'];

export const productFilters = {
  brand: catalog.brand,
  category: catalog.category,
  gender: catalog.gender,
  condition: catalog.condition,
}

export function findOption(filter, value) {
  const option = productFilters[filter].find((item) => item.value === value);
  return { name: option?.text ?? value, value };
}

// completa o produto com o que as telas usam e que sai dos outros campos
export function buildProduct({ categories, brand, gender, condition, ...product }) {
  const { price, priceDiscount, image } = product;

  return {
    ...product,
    category: categories[0],
    categories,
    brand: findOption('brand', brand),
    gender: findOption('gender', gender),
    condition: findOption('condition', condition),
    badge: priceDiscount ? `${Math.round((1 - priceDiscount / price) * 100)}% OFF` : null,
    photos: photoColors.map((bgcolor) => ({ image, bgcolor })),
  };
}

export const productsData = catalog.products.map((product) => buildProduct({
  ...product,
  image: images[`/src/assets/images/${product.image}`],
  categories: product.categories.map((value) => findOption('category', value)),
}));
