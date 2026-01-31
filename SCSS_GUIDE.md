# SCSS Структура и Документация

Проект успешно конвертирован с CSS на SCSS! Вот что было сделано:

## 📁 Структура файлов

```
src/styles/
├── variables.scss      # Переменные (цвета, размеры, шрифты)
├── mixins.scss        # Миксины для повторяющихся стилей
├── App.scss           # Основные стили приложения
├── Navigation.scss    # Стили навигации
├── Hero.scss          # Стили героя/заголовка
├── About.scss         # Стили секции "О продукте"
├── Tokenomics.scss    # Стили секции токеномики
├── Roadmap.scss       # Стили дорожной карты
├── Community.scss     # Стили секции сообщества
└── Footer.scss        # Стили футера
```

## 🎨 Переменные (variables.scss)

### Цвета
- `$primary-color: #7c3aed` - Фиолетовый
- `$secondary-color: #06b6d4` - Голубой
- `$dark-bg: #0a0e27` - Темный фон
- `$card-bg: #1a1f3a` - Фон карточек
- `$text-light: #a8adc7` - Светлый текст

### Размеры (Spacing)
- `$spacing-xs: 0.5rem`
- `$spacing-sm: 1rem`
- `$spacing-md: 1.5rem`
- `$spacing-lg: 2rem`
- `$spacing-xl: 3rem`
- `$spacing-2xl: 4rem`
- `$spacing-3xl: 6rem`

### Breakpoints (Точки разрыва)
- `$breakpoint-lg: 1024px`
- `$breakpoint-md: 768px`

## 🛠️ Миксины (mixins.scss)

### Основные миксины

#### `@mixin gradient-text($gradient)`
Применяет градиентный текст
```scss
@include gradient-text(); // Использует градиент по умолчанию
@include gradient-text(linear-gradient(90deg, red, blue)); // Кастомный градиент
```

#### `@mixin flex-center($direction)`
Создает flex контейнер с центрированием
```scss
@include flex-center(); // По горизонтали (row)
@include flex-center(column); // По вертикали
```

#### `@mixin flex-between($direction)`
Flex контейнер со space-between
```scss
@include flex-between();
```

#### `@mixin glass-effect`
Glass morphism эффект
```scss
@include glass-effect();
```

#### `@mixin card-hover`
Стандартный hover эффект для карточек
```scss
@include card-hover();
```

#### `@mixin section-title`
Стиль для заголовков секций
```scss
@include section-title();
```

#### Медиа запросы
```scss
@include media-lg {}  // @media (max-width: 1024px)
@include media-md {}  // @media (max-width: 768px)
```

## 📝 Примеры использования

### Импорт переменных и миксинов
```scss
@import 'variables';
@import 'mixins';

.my-element {
  color: $primary-color;
  padding: $spacing-md;
  @include gradient-text();
  
  @include media-md {
    padding: $spacing-sm;
  }
}
```

### Нестирование селекторов
```scss
.navbar {
  background: $dark-bg;
  
  a {
    color: $text-light;
    
    &:hover {
      color: $secondary-color;
    }
  }
}
```

### Использование операций
```scss
.element {
  padding: $spacing-md $spacing-lg; // 1.5rem 2rem
  margin-bottom: $spacing-sm; // 1rem
}
```

## ✨ Преимущества SCSS

1. **Переменные** - Легче поддерживать цвета и размеры
2. **Вложение** - Читабельный и организованный код
3. **Миксины** - Повторное использование стилей
4. **Функции** - Вычисление значений
5. **Импорты** - Модульная структура

## 🚀 Запуск проекта

```bash
npm install      # Установка зависимостей (включая sass)
npm run dev      # Запуск dev сервера
npm run build    # Сборка для продакшена
```

## 📦 Установленные пакеты

- `sass` v1.97.3+ - SCSS компилятор
- Vite автоматически компилирует `.scss` файлы

## 💡 Советы

1. Всегда добавляй новые переменные в `variables.scss`
2. Создавай новые миксины в `mixins.scss` для повторяющихся стилей
3. Каждый компонент имеет свой файл стилей для организованности
4. Используй переменные вместо хардкода цветов и размеров

---

