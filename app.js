// Import questions data
import { systemDesignQuestions } from './questions.js';

// ===========================
// Application State
// ===========================
const appState = {
    allQuestions: [],
    filteredQuestions: [],
    currentIndex: 0,
    filters: {
        difficulty: 'all',
        seniority: 'all',
        search: ''
    },
    viewedQuestions: new Set(),
    isDarkMode: false,
    isAnswerVisible: false
};

// ===========================
// DOM Elements
// ===========================
const elements = {
    // Filters
    searchInput: document.getElementById('searchInput'),
    difficultyFilter: document.getElementById('difficultyFilter'),
    seniorityFilter: document.getElementById('seniorityFilter'),
    clearFiltersBtn: document.getElementById('clearFilters'),
    resultsCount: document.getElementById('resultsCount'),

    // Question Card
    questionCard: document.getElementById('questionCard'),
    questionIcon: document.getElementById('questionIcon'),
    questionCategory: document.getElementById('questionCategory'),
    difficultyBadge: document.getElementById('difficultyBadge'),
    seniorityBadge: document.getElementById('seniorityBadge'),
    questionText: document.getElementById('questionText'),

    // Answer
    toggleAnswerBtn: document.getElementById('toggleAnswer'),
    answerContent: document.getElementById('answerContent'),
    answerHtml: document.getElementById('answerHtml'),

    // Progress
    viewedIndicator: document.getElementById('viewedIndicator'),

    // Navigation
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    currentQuestion: document.getElementById('currentQuestion'),
    totalQuestions: document.getElementById('totalQuestions'),

    // Footer Stats
    totalQuestionsFooter: document.getElementById('totalQuestionsFooter'),
    viewedCount: document.getElementById('viewedCount'),
    progressPercent: document.getElementById('progressPercent'),

    // Theme
    themeToggle: document.getElementById('themeToggle'),

    // Overlays
    loadingOverlay: document.getElementById('loadingOverlay'),
    errorOverlay: document.getElementById('errorOverlay'),
    retryBtn: document.getElementById('retryBtn')
};

// ===========================
// Local Storage Management
// ===========================
const storage = {
    VIEWED_KEY: 'system-design-viewed',
    THEME_KEY: 'system-design-theme',

    getViewed() {
        try {
            const data = localStorage.getItem(this.VIEWED_KEY);
            return data ? new Set(JSON.parse(data)) : new Set();
        } catch (e) {
            console.error('Error loading viewed questions:', e);
            return new Set();
        }
    },

    saveViewed(viewedSet) {
        try {
            localStorage.setItem(this.VIEWED_KEY, JSON.stringify([...viewedSet]));
        } catch (e) {
            console.error('Error saving viewed questions:', e);
        }
    },

    getTheme() {
        try {
            const theme = localStorage.getItem(this.THEME_KEY);
            return theme || 'light';
        } catch (e) {
            return 'light';
        }
    },

    saveTheme(theme) {
        try {
            localStorage.setItem(this.THEME_KEY, theme);
        } catch (e) {
            console.error('Error saving theme:', e);
        }
    }
};

// ===========================
// Initialization
// ===========================
function initializeApp() {
    try {
        // Show loading
        showLoading();

        // Load questions
        appState.allQuestions = systemDesignQuestions;
        appState.filteredQuestions = [...appState.allQuestions];

        // Load saved state
        appState.viewedQuestions = storage.getViewed();
        appState.isDarkMode = storage.getTheme() === 'dark';

        // Apply theme
        applyTheme();

        // Setup event listeners
        setupEventListeners();

        // Display first question
        if (appState.filteredQuestions.length > 0) {
            displayQuestion(0);
            updateStats();
        } else {
            showError('No questions found');
        }

        // Hide loading
        hideLoading();
    } catch (error) {
        console.error('Initialization error:', error);
        showError('Failed to load questions. Please refresh the page.');
    }
}

// ===========================
// Event Listeners
// ===========================
function setupEventListeners() {
    // Filters
    elements.searchInput.addEventListener('input', debounce(handleFilterChange, 300));
    elements.difficultyFilter.addEventListener('change', handleFilterChange);
    elements.seniorityFilter.addEventListener('change', handleFilterChange);
    elements.clearFiltersBtn.addEventListener('click', clearFilters);

    // Navigation
    elements.prevBtn.addEventListener('click', () => navigateQuestion(-1));
    elements.nextBtn.addEventListener('click', () => navigateQuestion(1));

    // Answer toggle
    elements.toggleAnswerBtn.addEventListener('click', toggleAnswer);

    // Theme
    elements.themeToggle.addEventListener('click', toggleTheme);

    // Retry
    elements.retryBtn.addEventListener('click', () => {
        hideError();
        initializeApp();
    });

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyPress);
}

// ===========================
// Question Display
// ===========================
function displayQuestion(index) {
    if (index < 0 || index >= appState.filteredQuestions.length) {
        return;
    }

    const question = appState.filteredQuestions[index];
    appState.currentIndex = index;

    // Update question content
    elements.questionIcon.textContent = question.icon || '🏛️';
    elements.questionCategory.textContent = question.category || 'System Design';
    elements.questionText.textContent = question.question;

    // Update badges
    updateBadge(elements.difficultyBadge, question.difficulty || 'advanced');
    updateBadge(elements.seniorityBadge, question.seniority || 'staff');

    // Update answer
    elements.answerHtml.innerHTML = question.answer || '<p>No answer available.</p>';

    // Reset answer visibility
    hideAnswer();

    // Mark as viewed
    markAsViewed(question.id);

    // Update navigation
    updateNavigation();

    // Update viewed indicator
    updateViewedIndicator();

    // Animate card
    animateCard();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateBadge(badge, value) {
    badge.textContent = value;
    badge.className = 'badge';

    if (badge === elements.difficultyBadge) {
        badge.classList.add('difficulty-badge', value.toLowerCase());
    } else {
        badge.classList.add('seniority-badge');
    }
}

function animateCard() {
    elements.questionCard.style.animation = 'none';
    setTimeout(() => {
        elements.questionCard.style.animation = '';
    }, 10);
}

// ===========================
// Filtering & Search
// ===========================
function handleFilterChange() {
    // Update filter state
    appState.filters.search = elements.searchInput.value.toLowerCase().trim();
    appState.filters.difficulty = elements.difficultyFilter.value;
    appState.filters.seniority = elements.seniorityFilter.value;

    // Apply filters
    applyFilters();

    // Reset to first question
    if (appState.filteredQuestions.length > 0) {
        displayQuestion(0);
    } else {
        showNoResults();
    }

    // Update results count
    updateResultsCount();
}

function applyFilters() {
    appState.filteredQuestions = appState.allQuestions.filter(question => {
        // Search filter
        if (appState.filters.search) {
            const searchLower = appState.filters.search;
            const questionLower = question.question.toLowerCase();
            const answerLower = (question.answer || '').toLowerCase();

            if (!questionLower.includes(searchLower) && !answerLower.includes(searchLower)) {
                return false;
            }
        }

        // Difficulty filter
        if (appState.filters.difficulty !== 'all') {
            if (question.difficulty !== appState.filters.difficulty) {
                return false;
            }
        }

        // Seniority filter
        if (appState.filters.seniority !== 'all') {
            if (question.seniority !== appState.filters.seniority) {
                return false;
            }
        }

        return true;
    });
}

function clearFilters() {
    // Reset filter inputs
    elements.searchInput.value = '';
    elements.difficultyFilter.value = 'all';
    elements.seniorityFilter.value = 'all';

    // Reset filter state
    appState.filters = {
        difficulty: 'all',
        seniority: 'all',
        search: ''
    };

    // Reapply filters
    handleFilterChange();
}

function updateResultsCount() {
    const total = appState.allQuestions.length;
    const filtered = appState.filteredQuestions.length;

    if (filtered === total) {
        elements.resultsCount.textContent = `Showing all ${total} questions`;
    } else {
        elements.resultsCount.textContent = `Showing ${filtered} of ${total} questions`;
    }
}

function showNoResults() {
    elements.questionText.textContent = 'No questions match your filters';
    elements.questionCategory.textContent = '';
    elements.questionIcon.textContent = '🔍';
    elements.answerHtml.innerHTML = '<p>Try adjusting your filters or search terms.</p>';
    hideAnswer();
}

// ===========================
// Navigation
// ===========================
function navigateQuestion(direction) {
    const newIndex = appState.currentIndex + direction;

    if (newIndex >= 0 && newIndex < appState.filteredQuestions.length) {
        displayQuestion(newIndex);
    }
}

function updateNavigation() {
    const isFirst = appState.currentIndex === 0;
    const isLast = appState.currentIndex === appState.filteredQuestions.length - 1;

    elements.prevBtn.disabled = isFirst;
    elements.nextBtn.disabled = isLast;

    elements.currentQuestion.textContent = appState.currentIndex + 1;
    elements.totalQuestions.textContent = appState.filteredQuestions.length;
}

function handleKeyPress(e) {
    // Ignore if typing in input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') {
        return;
    }

    switch (e.key) {
        case 'ArrowLeft':
            navigateQuestion(-1);
            break;
        case 'ArrowRight':
            navigateQuestion(1);
            break;
        case 'Enter':
            toggleAnswer();
            break;
    }
}

// ===========================
// Answer Toggle
// ===========================
function toggleAnswer() {
    appState.isAnswerVisible = !appState.isAnswerVisible;

    if (appState.isAnswerVisible) {
        showAnswer();
    } else {
        hideAnswer();
    }
}

function showAnswer() {
    appState.isAnswerVisible = true;
    elements.answerContent.classList.remove('hidden');
    elements.answerContent.classList.add('expanded');

    const toggleIcon = elements.toggleAnswerBtn.querySelector('.toggle-icon');
    const toggleText = elements.toggleAnswerBtn.querySelector('.toggle-text');

    toggleIcon.classList.add('expanded');
    toggleText.textContent = 'Hide Answer';
}

function hideAnswer() {
    appState.isAnswerVisible = false;
    elements.answerContent.classList.add('hidden');
    elements.answerContent.classList.remove('expanded');

    const toggleIcon = elements.toggleAnswerBtn.querySelector('.toggle-icon');
    const toggleText = elements.toggleAnswerBtn.querySelector('.toggle-text');

    toggleIcon.classList.remove('expanded');
    toggleText.textContent = 'Show Answer';
}

// ===========================
// Progress Tracking
// ===========================
function markAsViewed(questionId) {
    if (!appState.viewedQuestions.has(questionId)) {
        appState.viewedQuestions.add(questionId);
        storage.saveViewed(appState.viewedQuestions);
        updateStats();
    }
}

function updateViewedIndicator() {
    const currentQuestion = appState.filteredQuestions[appState.currentIndex];
    if (currentQuestion && appState.viewedQuestions.has(currentQuestion.id)) {
        elements.viewedIndicator.classList.add('visible');
    } else {
        elements.viewedIndicator.classList.remove('visible');
    }
}

function updateStats() {
    const total = appState.allQuestions.length;
    const viewed = appState.viewedQuestions.size;
    const percent = total > 0 ? Math.round((viewed / total) * 100) : 0;

    elements.totalQuestionsFooter.textContent = total;
    elements.viewedCount.textContent = viewed;
    elements.progressPercent.textContent = `${percent}%`;
}

// ===========================
// Theme Management
// ===========================
function toggleTheme() {
    appState.isDarkMode = !appState.isDarkMode;
    applyTheme();
    storage.saveTheme(appState.isDarkMode ? 'dark' : 'light');
}

function applyTheme() {
    const themeIcon = elements.themeToggle.querySelector('.theme-icon');

    if (appState.isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.textContent = '🌙';
    }
}

// ===========================
// Loading & Error States
// ===========================
function showLoading() {
    elements.loadingOverlay.classList.remove('hidden');
}

function hideLoading() {
    elements.loadingOverlay.classList.add('hidden');
}

function showError(message) {
    elements.errorOverlay.classList.remove('hidden');
    const errorMessage = elements.errorOverlay.querySelector('#errorMessage');
    if (errorMessage) {
        errorMessage.textContent = message;
    }
}

function hideError() {
    elements.errorOverlay.classList.add('hidden');
}

// ===========================
// Utility Functions
// ===========================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===========================
// Initialize on Load
// ===========================
window.addEventListener('DOMContentLoaded', initializeApp);

// Handle errors
window.addEventListener('error', (e) => {
    console.error('Runtime error:', e.error);
    showError('An error occurred. Please refresh the page.');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    showError('An error occurred. Please refresh the page.');
});

// Export for debugging (optional)
if (typeof window !== 'undefined') {
    window.debugApp = {
        state: appState,
        elements,
        functions: {
            displayQuestion,
            navigateQuestion,
            applyFilters,
            clearFilters,
            toggleTheme
        }
    };
}
