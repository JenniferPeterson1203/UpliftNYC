
// Load favorite quotes from localStorage
const FAVORITES_KEY = 'favoriteQuotes';
const list = document.getElementById('favorites-list');

function loadFavorites() {
  const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];

  if (favorites.length === 0) {
    list.innerHTML = '<div class="col-12 text-center text-muted">No favorite quotes saved yet.</div>';
    return;
  }

  list.innerHTML = ''; // Clear the list
  
  // Create rows with 3 cards each
  for (let i = 0; i < favorites.length; i += 3) {
    const rowDiv = document.createElement('div');
    rowDiv.classList.add('row', 'mb-3');
    
    // Add up to 3 cards per row
    for (let j = 0; j < 3 && i + j < favorites.length; j++) {
      const quote = favorites[i + j];
      
      const colDiv = document.createElement('div');
      colDiv.classList.add('col-md-4', 'mb-3');
      
      const cardDiv = document.createElement('div');
      cardDiv.classList.add('card', 'h-100', 'shadow-sm');
      
      const cardBody = document.createElement('div');
      cardBody.classList.add('card-body', 'd-flex', 'flex-column');
      
      cardBody.innerHTML = `
        <blockquote class="mb-2 flex-grow-1">"${quote.text}"</blockquote>
        <footer class="blockquote-footer mt-auto">${quote.author}</footer>
      `;
      
      cardDiv.appendChild(cardBody);
      colDiv.appendChild(cardDiv);
      rowDiv.appendChild(colDiv);
    }
    
    list.appendChild(rowDiv);
  }
}

// Handle custom quote form submission
document.addEventListener('DOMContentLoaded', function() {
  loadFavorites();
  
  const addQuoteForm = document.getElementById('add-quote-form');
  if (addQuoteForm) {
    addQuoteForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const quoteText = document.getElementById('custom-quote').value.trim();
      const author = document.getElementById('custom-author').value.trim();
      
      if (!quoteText || !author) {
        alert('Please fill in both the quote and author fields.');
        return;
      }
      
      // Save the new quote
      const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
      favorites.unshift({ text: quoteText, author: author });
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      
      // Clear the form
      document.getElementById('custom-quote').value = '';
      document.getElementById('custom-author').value = '';
      
      // Reload the favorites display
      loadFavorites();
      
      // Show success message
      alert('Quote added to favorites! 💾');
    });
  }
});
