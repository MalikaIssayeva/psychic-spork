let articles = []; // global variable to keep articcles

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

function getUniqueCategories() {
    return ['all', 'NASA', 'SpaceX', 'Mars'];
}

function getUniqueSources() {
    return ['all', 'Space News', 'ESA News', 'SpaceX News', 'NASA News'];
}

// exporting functions if they use moduls and are global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadArticles,
        getUniqueCategories,
        getUniqueSources
    };
}
