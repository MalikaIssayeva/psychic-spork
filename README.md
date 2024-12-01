# Space News Dashboard

## Overview

This project is an interactive web dashboard that displays space-related news articles. It allows users to search, filter, and sort articles, as well as view detailed information in a clean and responsive layout.

## Features

- **Article Display**: A grid or list of article cards showing title, publication date, source, description, related image, and category/tags.
- **Search**: Real-time search bar to find specific articles.
- **Sorting**: Sort articles by date (newest/oldest), title, or source.
- **Filtering**: Dropdowns for filtering articles by categories (e.g., "Mars", "SpaceX", "NASA") and sources.
- **Pagination/Infinite Scroll**: Navigate through articles easily.
- **Detailed View**: Click on an article to see its full details in a modal or separate view.
- **Responsive Design**: Works on all screen sizes, with smooth transitions between views.
- **Loading & Error Handling**: Loading states for data fetching and error handling for failed requests.

## Project Structure

```
space-news-dashboard/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── data.js
│   └── utils.js
├── assets/
│   └── images/
└── README.md
```

## How to Run

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Open `index.html` in your browser to view the dashboard.

## Technologies Used

- HTML5, CSS3 (Grid Layout)
- JavaScript (ES6+)
- JSON for data storage
