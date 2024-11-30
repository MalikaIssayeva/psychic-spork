let allArticles = [];
let filteredArticles = [];
let currentPage = 1;
const ARTICLES_PER_PAGE = 10;

// Инициализация приложения
async function initApp() {
    // Загрузка статей
    allArticles = await loadArticles();
    
    // Изначальная отрисовка
    updateArticleList();
    
    // Настройка обработчиков событий
    setupEventListeners();
}

// Обновление списка статей с учетом фильтрации и сортировки
function updateArticleList() {
    const searchTerm = document.getElementById('search-input').value;
    const category = document.getElementById('category-select').value;
    const source = document.getElementById('source-filter').value;
    const sortOption = document.getElementById('sort-options').value;

    // Фильтрация статей
    filteredArticles = filterArticles(allArticles, searchTerm, category, source);
    
    // Сортировка статей
    filteredArticles = sortArticles(filteredArticles, sortOption);
    
    // Пагинация
    const { paginatedArticles, totalPages } = paginateArticles(filteredArticles, currentPage, ARTICLES_PER_PAGE);
    
    // Отображение статей
    renderArticles(paginatedArticles);
    
    // Обновление контроля пагинации
    updatePaginationControls(totalPages);
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Поиск по форме
    document.getElementById('search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        currentPage = 1;
        updateArticleList();
    });

    // Изменение сортировки
    document.getElementById('sort-options').addEventListener('change', updateArticleList);
    
    // Изменение категории
    document.getElementById('category-select').addEventListener('change', updateArticleList);
    
    // Изменение источника
    document.getElementById('source-filter').addEventListener('change', updateArticleList);

    // Кнопки пагинации
    document.getElementById('prev-page').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            updateArticleList();
        }
    });

    document.getElementById('next-page').addEventListener('click', () => {
        const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
        if (currentPage < totalPages) {
            currentPage++;
            updateArticleList();
        }
    });
}

// Обновление контроля пагинации
function updatePaginationControls(totalPages) {
    const prevButton = document.getElementById('prev-page');
    const nextButton = document.getElementById('next-page');
    const pageInfo = document.getElementById('page-info');

    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
    
    pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
}

// Инициализация приложения при загрузке страницы
document.addEventListener('DOMContentLoaded', initApp);
