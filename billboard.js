// ✅ TEMPORARY placeholder version — just for testing/presenting without fetch

// function fetchBillboardQuote() {
    // billboard.js

// ✨ Quotes by Black American women
const quotes = [
  { text: "I will not have my life narrowed down...", author: "Bell Hooks" },
  { text: "If you're always trying to be normal...", author: "Maya Angelou" },
  { text: "Don't wait around for other people to be happy...", author: "Alice Walker" },
  { text: "I am my best work...", author: "Audre Lorde" },
  { text: "Dreams are lovely...", author: "Shonda Rhimes" },
  { text: "Surround yourself with only people who are going to lift you higher.", author: "Oprah Winfrey" },
  { text: "It's not the load that breaks you down...", author: "Lena Horne" },
  { text: "I’m not afraid of storms...", author: "Louisa May Alcott" },
  { text: "You don't make progress by standing on the sidelines...", author: "Shirley Chisholm" },
  { text: "Never work just for money...", author: "Marian Wright Edelman" },
  { text: "I thrive on obstacles...", author: "Octavia Butler" },
  { text: "I have standards I don't plan on lowering...", author: "Zendaya" },
  { text: "Your silence will not protect you.", author: "Audre Lorde" },
  { text: "When they go low, we go high.", author: "Michelle Obama" },
  { text: "Success is liking yourself...", author: "Maya Angelou" },
  { text: "I am deliberate and afraid of nothing.", author: "Audre Lorde" },
  { text: "I am not meant to be subtle.", author: "Kamala Harris" },
  { text: "Black history is American history.", author: "Activists" },
  { text: "Caring for myself is not self-indulgence...", author: "Audre Lorde" },
  { text: "Just because someone doesn’t see your value...", author: "Tabitha Brown" }
];

// 🟡 FAVORITES HANDLING
const FAVORITES_KEY = 'favoriteQuotes';

function saveFavorite(quoteObj) {
  let favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  favorites.unshift(quoteObj);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

// ✨ DISPLAY WITH COLOR
function displayRandomQuote() {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  const quoteText = `"${randomQuote.text}" — ${randomQuote.author}`;

  const span = document.querySelector('#quote-billboard .billboard-text');
  if (!span) return;

  span.classList.remove("fade-in");
  void span.offsetWidth;
  span.textContent = quoteText;
  span.classList.add("fade-in");

  const colors = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#C77DFF", "#FF9CEE", "#FFC75F"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  span.style.color = randomColor;

  // FOR SAVING TO FAVORITES
  span.setAttribute("data-quote", randomQuote.text);
  span.setAttribute("data-author", randomQuote.author);
}

// AUTOMATICALLY ROTATE THE QUOTES EVERY 10 SECONDS
let billboardTimer;
function startAutoRotate() {
  billboardTimer = setInterval(displayRandomQuote, 10000); // 
}

// ON LOAD
document.addEventListener('DOMContentLoaded', () => {
  displayRandomQuote();
  startAutoRotate();

  const newQuoteBtn = document.getElementById('new-quote-btn');
  if (newQuoteBtn) {
    newQuoteBtn.addEventListener('click', displayRandomQuote);
  }

  const favBtn = document.getElementById('favorite-quote-btn');
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      const span = document.querySelector('#quote-billboard .billboard-text');
      const text = span.getAttribute('data-quote');
      const author = span.getAttribute('data-author');
      saveFavorite({ text, author });
      showJournalAlert("Quote saved to favorites 💾");
    });
  }
});

//   }
  
  
  // 🔁 Load the quote on page ready
//   document.addEventListener('DOMContentLoaded', fetchBillboardQuote);
  
  
  // 🚫 COMMENTED OUT actual fetch version...remember to turn this ON for your demo!
  // function fetchBillboardQuote() {
  //   const url = 'https://quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com/quote?token=ipworld.info';
  //   const options = {
  //     method: 'GET',
  //     headers: {
  //       'x-rapidapi-key': '1fd2a61319msh3a7c4176e791a99p143ad3jsn3b554bbeb842',
  //       'x-rapidapi-host': 'quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com'
  //     }
  //   };
  
  //   fetch(url, options)
  //     .then(response => response.json())
  //     .then(data => {
  //       const quoteText = `"${data.text}" — ${data.author || "Unknown"}`;
  //       const span = document.querySelector('#quote-billboard .billboard-text');
  
  //       if (span) {
  //         span.textContent = quoteText;
  
  //         const colors = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#C77DFF", "#FF9CEE", "#FFC75F"];
  //         const randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  //         span.style.color = randomColor;
  //         span.classList.remove("billboard-text", "glow-text");
  //         void span.offsetWidth;
  //         span.classList.add("billboard-text", "glow-text");
  //       }
  //     })
  //     .catch(err => {
  //       const span = document.querySelector('#quote-billboard .billboard-text');
  //       if (span) {
  //         span.textContent = "Stay motivated!";
  //       }
  //       console.error("Error fetching billboard quote:", err);
  //     });
  // }
  