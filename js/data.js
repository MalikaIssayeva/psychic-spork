let articles = []; // Глобальная переменная для хранения загруженных статей

// Функция для загрузки статей из data.json
async function loadArticles() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error('Не удалось загрузить статьи');
        }
        const data = await response.json();
        articles = data.articles; // Присваиваем articles данные из JSON
        return articles;
    } catch (error) {
        console.error('Ошибка при загрузке статей:', error);
        return [];
    }
}

// Функция для получения уникальных категорий из статей
function getUniqueCategories() {
    return ['all', 'NASA', 'SpaceX', 'Mars'];
}

function getUniqueSources() {
    return ['all', 'Space News', 'ESA News', 'SpaceX News', 'NASA News'];
}

// Экспорт функций, если используем модули, иначе они будут глобальными
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadArticles,
        getUniqueCategories,
        getUniqueSources
    };
}
