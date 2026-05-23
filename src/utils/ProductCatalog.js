export class ProductCatalog {
  // Создает копию массива, чтобы методы каталога не меняли исходные данные.
  constructor(items) {
    // spread-оператор создает новый массив, а не ссылку на старый.
    this.items = [...items];
  }

  // Возвращает товар для крупного блока на главной странице.
  getFeatured(productId = 'brembo-brake-disc') {
    // Сначала ищем конкретный товар дня по id.
    // Если его нет, берем первый товар массива, чтобы блок не остался пустым.
    return this.findById(productId) || this.items[0];
  }

  // Ищет товар по id для страницы детального просмотра.
  findById(productId) {
    // find возвращает первый товар, у которого id совпал с productId из URL.
    return this.items.find((product) => product.id === productId);
  }

  // Фильтрует товары по поиску, категории, бренду и сортировке.
  search({ query = '', category = 'Все', brand = 'Все', sortMode = 'featured' }) {
    // Нормализуем поисковую строку: убираем пробелы и приводим к нижнему регистру.
    const normalizedQuery = query.trim().toLowerCase();

    // Последовательно применяем фильтры к исходному массиву товаров.
    const filteredProducts = this.items
      // Если выбрано "Все", фильтр категории пропускает любой товар.
      .filter((product) => category === 'Все' || product.category === category)
      // Если выбран конкретный бренд, оставляем только товары этого бренда.
      .filter((product) => brand === 'Все' || product.brand === brand)
      .filter((product) => {
        // Пустая поисковая строка означает, что текстовый поиск не нужен.
        if (!normalizedQuery) {
          return true;
        }

        // Собираем важные поля товара в одну строку для поиска.
        return [
          product.name,
          product.brand,
          product.category,
          product.article,
          product.description,
          ...product.compatibility,
        ]
          // join соединяет массив строк в один текст.
          .join(' ')
          // toLowerCase делает поиск нечувствительным к регистру.
          .toLowerCase()
          // includes проверяет, есть ли поисковая фраза в тексте товара.
          .includes(normalizedQuery);
      });

    // После фильтрации возвращаем товары в нужной сортировке.
    return this.sort(filteredProducts, sortMode);
  }

  // Сортирует копию массива, чтобы React не получал измененные исходные данные.
  sort(items, sortMode) {
    // sort изменяет массив, поэтому сначала создается копия через spread.
    return [...items].sort((a, b) => {
      // switch выбирает правило сортировки по значению select.
      switch (sortMode) {
        case 'price-asc':
          // Цена по возрастанию.
          return a.price - b.price;
        case 'price-desc':
          // Цена по убыванию.
          return b.price - a.price;
        case 'rating':
          // Самый высокий рейтинг идет первым.
          return b.rating - a.rating;
        case 'stock':
          // Сначала товары, которых больше на складе.
          return b.stock - a.stock;
        default:
          // Для featured оставляем исходный порядок массива.
          return 0;
      }
    });
  }
}
