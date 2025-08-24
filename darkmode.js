// darkmode.js
function setDarkMode(enabled) {
    const darkModeIcon = document.getElementById('dark-mode-icon');
    if (enabled) {
      document.body.classList.add('dark-mode');
      if (darkModeIcon) darkModeIcon.textContent = '☀️';
      localStorage.setItem('darkMode', 'true');
    } else {
      document.body.classList.remove('dark-mode');
      if (darkModeIcon) darkModeIcon.textContent = '🌙';
      localStorage.setItem('darkMode', 'false');
    }
  }
  
  document.addEventListener('DOMContentLoaded', function() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
      darkModeToggle.addEventListener('click', function() {
        const enabled = !document.body.classList.contains('dark-mode');
        setDarkMode(enabled);
      });
    }
    if (localStorage.getItem('darkMode') === 'true') {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
  });