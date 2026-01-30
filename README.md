# System Design Interview Questions - Study App

An interactive web application for studying system design interview questions. Features filtering, search, progress tracking, dark mode, and keyboard navigation.

## Features

### 📚 Question Display
- Card-based interface showing one question at a time
- Expandable answers with rich HTML formatting
- Question metadata (category, difficulty, seniority level)
- Smooth animations and transitions

### 🔍 Filtering & Search
- **Search**: Find questions by keyword in both questions and answers
- **Difficulty Filter**: Filter by Basic, Intermediate, or Advanced
- **Seniority Filter**: Filter by Junior, Mid, Senior, Staff, or Principal
- Real-time filtering with instant results

### 📊 Progress Tracking
- Automatically tracks which questions you've viewed
- Progress stats in footer (viewed count, completion percentage)
- Data persists between sessions using localStorage

### 🎨 Modern UI/UX
- **Dark/Light Mode**: Toggle with persistent preference
- **Responsive Design**: Works perfectly on mobile and desktop
- **Keyboard Navigation**: Use arrow keys and Enter for quick navigation
- **Smooth Animations**: Polished transitions and effects

### ⌨️ Keyboard Shortcuts
- `←` Previous question
- `→` Next question
- `Enter` Toggle answer visibility

## Getting Started

### Local Development

1. **Open directly in browser**
   ```bash
   # Navigate to the project directory
   cd system-design-study

   # Open index.html in your default browser
   open index.html  # macOS
   # or
   xdg-open index.html  # Linux
   # or double-click index.html in Windows
   ```

2. **Using a local server (recommended)**
   ```bash
   # Option 1: Python
   python -m http.server 8000
   # Then visit: http://localhost:8000

   # Option 2: Node.js (npx http-server)
   npx http-server -p 8000
   # Then visit: http://localhost:8000

   # Option 3: VS Code Live Server extension
   # Right-click index.html and select "Open with Live Server"
   ```

### GitHub Pages Deployment

1. **Create a new GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: System Design Study App"
   ```

2. **Push to GitHub**
   ```bash
   # Create a new repo on GitHub first, then:
   git remote add origin https://github.com/YOUR_USERNAME/system-design-study.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Under "Source", select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" directory
   - Click "Save"
   - Your site will be available at: `https://YOUR_USERNAME.github.io/system-design-study/`

## Project Structure

```
system-design-study/
├── index.html      # Main HTML structure
├── styles.css      # Modern minimal styling with dark mode
├── app.js          # Application logic and state management
├── questions.js    # Interview questions data
├── README.md       # This file
└── .gitignore      # Git ignore rules
```

## Browser Compatibility

- ✅ Chrome/Edge (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Mobile browsers (iOS Safari 12+, Chrome Android)

## Data Structure

Questions are stored in `questions.js` as an array of objects:

```javascript
{
    id: 69,
    category: "System Design",
    icon: "🏛️",
    question: "Design the architecture for...",
    difficulty: "advanced",
    seniority: "staff",
    answer: `<h4>HTML formatted answer...</h4>`
}
```

## Customization

### Adding New Questions

Edit `questions.js` and add new question objects to the `systemDesignQuestions` array:

```javascript
export const systemDesignQuestions = [
    // ... existing questions
    {
        id: 92,
        category: "System Design",
        icon: "🔧",
        question: "Your new question here",
        difficulty: "intermediate",
        seniority: "mid",
        answer: `<h4>Your answer here</h4>`
    }
];
```

### Customizing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --accent-primary: #3b82f6;  /* Primary color */
    --accent-hover: #2563eb;    /* Hover state */
    /* ... more variables */
}
```

### Changing Font

Update the font-family in `styles.css`:

```css
body {
    font-family: 'Your Font', sans-serif;
}
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, Variables
- **JavaScript (ES6+)**: Vanilla JS with modules
- **LocalStorage**: Progress persistence
- **GitHub Pages**: Free hosting

## Performance

- **File Sizes**:
  - index.html: ~5KB
  - styles.css: ~15KB
  - app.js: ~20KB
  - questions.js: ~890KB
- **Total**: ~930KB (lightweight and fast)
- **No external dependencies**: Fast loading, works offline after first load

## Features Roadmap

Future enhancements to consider:

- [ ] Quiz mode with hidden answers
- [ ] Flashcard view for quick review
- [ ] Bookmark/favorite questions
- [ ] Export progress to JSON
- [ ] Share specific questions via URL
- [ ] Personal notes on questions
- [ ] Print-friendly styling
- [ ] Time tracking per question
- [ ] Multiple question categories

## Troubleshooting

### Questions not loading
- Check browser console for errors
- Ensure `questions.js` exists and is properly formatted
- Try opening in a different browser
- Clear browser cache and reload

### ES6 Module errors
- Use a local server instead of opening file:// directly
- Ensure your server supports ES6 modules
- Check that all file paths are correct

### Dark mode not persisting
- Check if localStorage is enabled in your browser
- Clear localStorage and try again
- Check browser privacy settings

### Styling issues
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Disable browser extensions that might interfere

## Contributing

Feel free to fork this project and customize it for your own study needs!

## License

This project is open source and available for personal use and modification.

## Credits

Built with vanilla JavaScript for maximum simplicity and performance.
Designed for studying system design interview questions effectively.

---

**Happy Studying! 🚀**

For questions or issues, please check the browser console for error messages.
