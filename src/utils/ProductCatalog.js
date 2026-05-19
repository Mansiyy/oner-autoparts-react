export class ProductCatalog {
  constructor(items) {
    this.items = [...items];
  }

  getFeatured(productId = 'nike-air-max-270') {
    return this.findById(productId) || this.items[0];
  }

  findById(productId) {
    return this.items.find((product) => product.id === productId);
  }

  search({ query = '', category = 'All', sortMode = 'featured' }) {
    const normalizedQuery = query.trim().toLowerCase();

    const filteredProducts = this.items
      .filter((product) => category === 'All' || product.category === category)
      .filter((product) => {
        if (!normalizedQuery) {
          return true;
        }

        return [product.name, product.category, product.description]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery);
      });

    return this.sort(filteredProducts, sortMode);
  }

  sort(items, sortMode) {
    return [...items].sort((a, b) => {
      switch (sortMode) {
        case 'price-asc':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });
  }
}
