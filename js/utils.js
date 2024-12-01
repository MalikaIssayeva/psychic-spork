// Фильтрация статей на основе поискового запроса, категории и источника
function filterArticles(articles, searchTerm, category, source) {
    return articles.filter(article => {
        const matchesSearch = !searchTerm || 
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.description.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesCategory = category === 'all' || article.category.toLowerCase() === category.toLowerCase();
        
        const matchesSource = source === 'all' || article.source.toLowerCase() === source.toLowerCase();
        
        return matchesSearch && matchesCategory && matchesSource;
    });
}

// Сортировка статей по дате, заголовку, категории или источнику
function sortArticles(articles, sortOption) {
    switch (sortOption) {
        case 'newest':
            return articles.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'oldest':
            return articles.sort((a, b) => new Date(a.date) - new Date(b.date));
        case 'alphabetical':
            return articles.sort((a, b) => a.title.localeCompare(b.title));
        case 'source':
            return articles.sort((a, b) => (a.source || '').localeCompare(b.source || ''));
        case 'category': 
            return articles.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
        default:
            return articles;
    }
}


// Пагинация статей
function paginateArticles(articles, currentPage, articlesPerPage) {
    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    
    return {
        paginatedArticles: articles.slice(startIndex, endIndex),
        totalPages: Math.ceil(articles.length / articlesPerPage)
    };
}

// Отображение статей на странице
function renderArticles(articles) {
    const articleList = document.querySelector('.article-list');
    articleList.innerHTML = ''; // Очистить предыдущие статьи

    if (articles.length === 0) {
        articleList.innerHTML = '<p>No articles found.</p>'; // Если нет статей, показать сообщение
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
        
        articleList.appendChild(articleElement);
    });
}
