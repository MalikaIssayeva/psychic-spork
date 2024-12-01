let allArticles = [];
let filteredArticles = [];
let currentPage = 1;
const ARTICLES_PER_PAGE = 5;

// Функция для загрузки статей
async function initApp() {
    try {
        document.getElementById('loading').style.display = 'block';  // Показываем состояние загрузки

        allArticles = await loadArticles();

        // Изначальная отрисовка
        updateArticleList();

        // Настройка обработчиков событий
        setupEventListeners();
    } catch (error) {
        console.error('Error with loading:', error);
        alert('Error with loading data.');
    } finally {
        document.getElementById('loading').style.display = 'none';  // Скрываем состояние загрузки
    }
}

// Обновление списка статей с учетом фильтрации и сортировки
function updateArticleList() {
    const searchTerm = document.getElementById('search-input').value;
    const category = document.getElementById('category-select').value;
    const source = document.getElementById('source-filter').value;
    const sortOption = document.getElementById('sort-options').value;

    // Фильтрация и сортировка статей
    filteredArticles = filterArticles(allArticles, searchTerm, category, source);
    filteredArticles = sortArticles(filteredArticles, sortOption);

    // Пагинация
    const { paginatedArticles, totalPages } = paginateArticles(filteredArticles, currentPage, ARTICLES_PER_PAGE);

    // Отображение статей
    renderArticles(paginatedArticles);

    // Обновление пагинации
    updatePaginationControls(totalPages);
}

// Отображение статей
function renderArticles(articles) {
    const articleList = document.querySelector('.article-list');
    articleList.innerHTML = '';

    if (articles.length === 0) {
        articleList.innerHTML = '<p>No articles found.</p>';
        return;
    }

    articles.forEach(article => {
        const articleElement = document.createElement('div');
        articleElement.classList.add('article-card');
        articleElement.innerHTML = `
            <h2>${article.title}</h2>
            <p class="source">${article.source}</p>
            <p class="date">${new Date(article.date).toLocaleDateString()}</p>
            <p class="description">${article.description}</p>
            ${article.image ? `<img src="${article.image}" alt="${article.title}" class="article-image">` : ''}
        `;
        articleElement.addEventListener('click', () => showArticleDetails(article.id));

        articleList.appendChild(articleElement);
    });
}

// Показать полные детали статьи
function showArticleDetails(id) {
    const article = allArticles.find(article => article.id === id);
    const articleDetails = document.getElementById('article-details');

    articleDetails.innerHTML = `
        <h2>${article.title}</h2>
        <p><strong>Source:</strong> ${article.source}</p>
        <p><strong>Category:</strong> ${article.category}</p>
        <p><strong>Date:</strong> ${new Date(article.date).toLocaleDateString()}</p>
        <p><strong>Content:</strong> ${article.content}</p>
        ${article.image ? `<img src="${article.image}" alt="${article.title}" class="article-image">` : ''}
    `;

    articleDetails.style.display = 'block';  // Показываем детали
    window.scrollTo(0, document.body.scrollHeight);  // Прокручиваем страницу вниз
}

// Настройка обработчиков событий
function setupEventListeners() {
    document.getElementById('search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        currentPage = 1;
        updateArticleList();
    });

    document.getElementById('sort-options').addEventListener('change', updateArticleList);
    document.getElementById('category-select').addEventListener('change', updateArticleList);
    document.getElementById('source-filter').addEventListener('change', updateArticleList);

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

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', initApp);
