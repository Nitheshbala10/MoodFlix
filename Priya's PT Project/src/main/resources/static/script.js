class MovieApp {
    constructor() {
        this.baseUrl = 'http://localhost:8080/api';
        this.favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        this.currentCarouselIndex = 0;
        this.trailerManager = new TrailerManager(this.baseUrl);
        this.advancedSearch = new AdvancedSearch(this);
        this.watchHistory = new WatchHistory(this.baseUrl);
        this.init();
    }

    init() {
        this.loadWelcomeData();
        this.loadRecentMovies();
        this.setupEventListeners();
        this.loadFavorites();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.showPage(link.dataset.page);
            });
        });

        // Mood buttons
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.searchByMood(btn.dataset.mood);
            });
        });

        // Search button
        document.getElementById('search-btn').addEventListener('click', () => {
            this.searchMovies();
        });

        // Enter key in search inputs
        document.querySelectorAll('.search-filters input').forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchMovies();
                }
            });
        });
    }

    async loadWelcomeData() {
        try {
            const response = await fetch(`${this.baseUrl}/welcome`);
            const data = await response.json();
            this.displayMovies(data.movies, 'movies-grid');
            document.getElementById('results-title').textContent = 
                `${data.lastMood} Movie Recommendations`;
        } catch (error) {
            console.error('Error loading welcome data:', error);
        }
    }

    async loadRecentMovies() {
        try {
            const response = await fetch(`${this.baseUrl}/movies/recent`);
            const movies = await response.json();
            this.displayCarousel(movies);
        } catch (error) {
            console.error('Error loading recent movies:', error);
        }
    }

    async searchByMood(mood) {
        try {
            const response = await fetch(`${this.baseUrl}/search?mood=${mood}`);
            const movies = await response.json();
            this.displayMovies(movies, 'movies-grid');
            document.getElementById('results-title').textContent = 
                `${mood} Movie Recommendations`;
        } catch (error) {
            console.error('Error searching by mood:', error);
        }
    }

    async searchMovies() {
        const title = document.getElementById('title-search').value;
        const rating = document.getElementById('rating-search').value;
        const year = document.getElementById('year-search').value;

        let url = `${this.baseUrl}/movies/search?`;
        const params = [];
        
        if (title) params.push(`title=${encodeURIComponent(title)}`);
        if (rating) params.push(`rating=${rating}`);
        if (year) params.push(`year=${year}`);

        url += params.join('&');

        try {
            const response = await fetch(url);
            const movies = await response.json();
            this.displayMovies(movies, 'movies-grid');
            document.getElementById('results-title').textContent = 'Search Results';
        } catch (error) {
            console.error('Error searching movies:', error);
        }
    }

    displayMovies(movies, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (movies.length === 0) {
            container.innerHTML = '<p class="no-results" style="color: white; text-align: center; grid-column: 1/-1;">No movies found</p>';
            return;
        }

        container.innerHTML = movies.map(movie => this.generateMovieCardHTML(movie)).join('');
    }

    generateMovieCardHTML(movie) {
        const isFavorited = this.isFavorite(movie);
        const starRating = this.generateStarRating(movie.rating);
        const description = this.generateMockDescription(movie);
        
        return `
            <div class="movie-card">
                <div class="movie-badge">${movie.year}</div>
                <img src="${movie.imageUrl}" alt="${movie.title}" class="movie-poster" 
                     onerror="this.src='https://via.placeholder.com/300x450/667eea/white?text=No+Image'">
                <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" 
                        onclick="app.toggleFavorite(${JSON.stringify(movie).replace(/'/g, "\\'")})">
                    <i class="fas fa-heart"></i>
                </button>
                
                <div class="movie-overlay">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-details">
                        <span class="movie-platform">${movie.platform}</span>
                        <div class="rating-stars">${starRating}</div>
                    </div>
                    <p class="movie-description">${description}</p>
                    <div class="movie-actions">
                        <button class="action-btn trailer-btn" onclick="app.trailerManager.showTrailer('${movie.title}')">
                            <i class="fas fa-play"></i> Trailer
                        </button>
                        <button class="action-btn favorite-btn ${isFavorited ? 'favorited' : ''}" 
                                onclick="app.toggleFavorite(${JSON.stringify(movie).replace(/'/g, "\\'")})">
                            <i class="fas fa-heart"></i> ${isFavorited ? 'Unfavorite' : 'Favorite'}
                        </button>
                    </div>
                </div>
                
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-details">
                        <span class="movie-platform">${movie.platform}</span>
                        <span class="movie-year">${movie.year}</span>
                    </div>
                    <div class="movie-details">
                        <span class="movie-genre">${movie.genre}</span>
                        <span class="movie-rating">
                            <i class="fas fa-star"></i>${movie.rating}
                        </span>
                    </div>
                    <button class="trailer-btn" onclick="app.trailerManager.showTrailer('${movie.title}')">
                        <i class="fas fa-play"></i> Watch Trailer
                    </button>
                </div>
            </div>
        `;
    }

    generateStarRating(rating) {
        const stars = Math.round(rating / 2);
        return '★'.repeat(stars) + '☆'.repeat(5 - stars);
    }

    generateMockDescription(movie) {
        const descriptions = {
            'Happy': `A delightful ${movie.genre.toLowerCase()} film that will lift your spirits and bring joy to your day.`,
            'Sad': `A powerful ${movie.genre.toLowerCase()} story that explores deep emotions and human experiences.`,
            'Romantic': `A beautiful ${movie.genre.toLowerCase()} romance that will capture your heart.`,
            'Excited': `An thrilling ${movie.genre.toLowerCase()} adventure full of excitement and action.`,
            'Scary': `A chilling ${movie.genre.toLowerCase()} experience that will keep you on the edge of your seat.`,
            'Recent': `A recently released ${movie.genre.toLowerCase()} movie that's getting great reviews.`
        };
        return descriptions[movie.mood] || `An excellent ${movie.genre.toLowerCase()} movie worth watching.`;
    }

    displayCarousel(movies) {
        const container = document.getElementById('recent-carousel');
        if (!container || movies.length === 0) return;

        container.innerHTML = movies.map(movie => `
            <div class="movie-card" style="min-width: 250px;">
                <img src="${movie.imageUrl}" alt="${movie.title}" class="movie-poster"
                     onerror="this.src='https://via.placeholder.com/250x350/667eea/white?text=No+Image'">
                <button class="favorite-btn ${this.isFavorite(movie) ? 'favorited' : ''}" 
                        onclick="app.toggleFavorite(${JSON.stringify(movie).replace(/'/g, "\\'")})">
                    <i class="fas fa-heart"></i>
                </button>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-details">
                        <span class="movie-rating">
                            <i class="fas fa-star"></i>${movie.rating}
                        </span>
                        <span class="movie-year">${movie.year}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    isFavorite(movie) {
        return this.favorites.some(fav => fav.title === movie.title);
    }

    toggleFavorite(movie) {
        const index = this.favorites.findIndex(fav => fav.title === movie.title);
        
        if (index > -1) {
            this.favorites.splice(index, 1);
        } else {
            this.favorites.push(movie);
        }

        localStorage.setItem('favorites', JSON.stringify(this.favorites));
        this.loadFavorites();
        this.updateFavoriteButtons();
    }

    updateFavoriteButtons() {
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            const movieTitle = btn.closest('.movie-card').querySelector('.movie-title').textContent;
            const isFavorited = this.favorites.some(fav => fav.title === movieTitle);
            btn.classList.toggle('favorited', isFavorited);
        });
    }

    loadFavorites() {
        const container = document.getElementById('favorites-grid');
        const noFavorites = document.getElementById('no-favorites');
        
        if (!container) return;

        if (this.favorites.length === 0) {
            if (noFavorites) noFavorites.style.display = 'block';
            container.innerHTML = '';
        } else {
            if (noFavorites) noFavorites.style.display = 'none';
            this.displayMovies(this.favorites, 'favorites-grid');
        }
    }

    showPage(pageName) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.page === pageName);
        });

        document.querySelectorAll('.page').forEach(page => {
            page.classList.toggle('active', page.id === `${pageName}-page`);
        });

        if (pageName === 'favorites') {
            this.loadFavorites();
        }
    }
}

// Trailer functionality
class TrailerManager {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
        this.modal = document.getElementById('trailer-modal');
        this.trailerFrame = document.getElementById('trailer-frame');
        this.closeBtn = document.querySelector('.close-btn');
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.closeBtn.addEventListener('click', () => this.hideTrailer());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.hideTrailer();
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.hideTrailer();
        });
    }

    async showTrailer(movieTitle) {
        try {
            const response = await fetch(`${this.baseUrl}/movies/${encodeURIComponent(movieTitle)}/trailer`);
            const data = await response.json();
            
            if (data.trailerUrl) {
                this.trailerFrame.src = data.trailerUrl;
                this.modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            } else {
                alert('Trailer not available for this movie.');
            }
        } catch (error) {
            console.error('Error loading trailer:', error);
            alert('Error loading trailer. Please try again.');
        }
    }

    hideTrailer() {
        this.trailerFrame.src = '';
        this.modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Advanced search functionality
class AdvancedSearch {
    constructor(movieApp) {
        this.movieApp = movieApp;
        this.currentFilters = {};
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('advanced-search-btn').addEventListener('click', () => {
            this.performAdvancedSearch();
        });

        document.getElementById('reset-filters-btn').addEventListener('click', () => {
            this.resetFilters();
        });

        document.querySelectorAll('.advanced-filters input').forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performAdvancedSearch();
            });
        });
    }

    async performAdvancedSearch() {
        this.collectFilters();
        
        const params = new URLSearchParams();
        Object.entries(this.currentFilters).forEach(([key, value]) => {
            if (value) params.append(key, value);
        });

        try {
            const response = await fetch(`${this.movieApp.baseUrl}/movies/advanced-search?${params}`);
            const movies = await response.json();
            this.movieApp.displayMovies(movies, 'movies-grid');
            document.getElementById('results-title').textContent = 'Advanced Search Results';
        } catch (error) {
            console.error('Error performing advanced search:', error);
        }
    }

    collectFilters() {
        this.currentFilters = {
            title: document.getElementById('advanced-title-search').value,
            genre: document.getElementById('advanced-genre-search').value,
            platform: document.getElementById('advanced-platform-search').value,
            minRating: document.getElementById('advanced-min-rating').value,
            maxRating: document.getElementById('advanced-max-rating').value,
            minYear: document.getElementById('advanced-min-year').value,
            maxYear: document.getElementById('advanced-max-year').value,
            mood: document.getElementById('advanced-mood-search').value
        };
    }

    resetFilters() {
        document.querySelectorAll('.advanced-filters input, .advanced-filters select').forEach(element => {
            element.value = '';
        });
        this.currentFilters = {};
        this.movieApp.loadWelcomeData();
    }
}

// Watch history functionality
class WatchHistory {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
        this.setupWatchTracking();
    }

    setupWatchTracking() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.trailer-btn')) {
                const movieCard = e.target.closest('.movie-card');
                if (movieCard) {
                    const movieTitle = movieCard.querySelector('.movie-title').textContent;
                    this.recordWatch(movieTitle, 2);
                }
            }
        });
    }

    async recordWatch(movieTitle, duration) {
        try {
            await fetch(`${this.baseUrl}/watch-history`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    movieTitle: movieTitle,
                    duration: duration
                })
            });
        } catch (error) {
            console.error('Error recording watch:', error);
        }
    }
}

// Carousel functionality
function moveCarousel(direction) {
    const carousel = document.querySelector('.carousel-container');
    const cardWidth = document.querySelector('.movie-card').offsetWidth + 16;
    const scrollAmount = cardWidth * direction;
    
    carousel.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new MovieApp();
});

// Error handling for images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG' && e.target.classList.contains('movie-poster')) {
        e.target.src = 'https://via.placeholder.com/300x450/667eea/white?text=No+Image';
    }
}, true);