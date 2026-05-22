export class ProductCatalog {
  // Создает копию массива, чтобы методы каталога не меняли исходные данные.
  constructor(items) {
    this.items = [...items];
  }

  // Возвращает товар для крупного блока на главной странице.
  getFeatured(productId = 'brembo-brake-disc') {
    return this.findById(productId) || this.items[0];
  }

  // Ищет товар по id для страницы детального просмотра.
  findById(productId) {
    return this.items.find((product) => product.id === productId);
  }

  // Фильтрует товары по поиску, категории, бренду и сортировке.
  search({ query = '', category = 'Все', brand = 'Все', sortMode = 'featured' }) {
    const normalizedQuery = query.trim().toLowerCase();

    const filteredProducts = this.items
      .filter((product) => category === 'Все' || product.category === category)
      .filter((product) => brand === 'Все' || product.brand === brand)
      .filter((product) => {
        if (!normalizedQuery) {
          return true;
        }

        return [
          product.name,
          product.brand,
          product.category,
          product.article,
          product.description,
          ...product.compatibility,
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery);
      });

    return this.sort(filteredProducts, sortMode);
  }

  // Сортирует копию массива, чтобы React не получал измененные исходные данные.
  sort(items, sortMode) {
    return [...items].sort((a, b) => {
      switch (sortMode) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'stock':
          return b.stock - a.stock;
        default:
          return 0;
      }
    });
  }
}
