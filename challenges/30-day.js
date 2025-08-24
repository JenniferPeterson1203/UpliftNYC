const journalPrompts = [
    "What are three things you're grateful for today?",
    "Describe a moment you felt truly at peace.",
    "What is one habit you'd like to break? Why?",
    "Write a letter to your younger self.",
    "What does self-care look like for you right now?",
    "Describe your ideal day from start to finish.",
    "What is something you’ve been avoiding? Why?",
    "Write about a time you overcame a fear.",
    "Who in your life inspires you the most? Why?",
    "What are five things you love about yourself?",
    "Describe a time you felt proud of yourself.",
    "What does success mean to you?",
    "How do you usually handle stress?",
    "Write about a dream you remember.",
    "What boundaries do you need to set or reinforce?",
    "What does your inner critic sound like? How can you respond kindly?",
    "Describe a place where you feel safe.",
    "What brings you joy lately?",
    "What limiting belief do you want to let go of?",
    "List 10 things that make you smile.",
    "How do you want to feel at the end of this month?",
    "What advice would you give your future self?",
    "Describe a challenge you're currently facing.",
    "What role does social media play in your life?",
    "What does healing mean to you?",
    "What are three small wins from this week?",
    "What would you do if you knew you couldn’t fail?",
    "Write about someone who changed your life for the better.",
    "How do you show love to others? To yourself?",
    "What are you most excited for in the next 30 days?"
  ];
  

  // Helper: Get or set the challenge start date in localStorage
function getChallengeStartDate() {
    let start = localStorage.getItem('challengeStartDate');
    if (!start) {
      start = new Date().toISOString().split('T')[0]; // today as YYYY-MM-DD
      localStorage.setItem('challengeStartDate', start);
    }
    return start;
  }
  
  // CALCULATE WHICH DAY OF THE CHALLENGE IT IS
  function getChallengeDay() {
    const start = new Date(getChallengeStartDate());
    const today = new Date();
    const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
    return Math.min(diff + 1, journalPrompts.length); // Day 1 is index 0
  }
  
  // DISPLAY TODAY'S PROMPT
  function showTodayPrompt() {
    const day = getChallengeDay();
    const prompt = journalPrompts[day - 1] || "Challenge complete! 🎉";
    document.getElementById('today-prompt').innerHTML = `<h4>Day ${day} Prompt:</h4><p>${prompt}</p>`;
  }
  
  showTodayPrompt();

  function getStreak() {
    // Get streak from localStorage, or start at 0
    return parseInt(localStorage.getItem('journalStreak') || '0', 10);
  }
  
  function setStreak(streak) {
    localStorage.setItem('journalStreak', streak);
  }
  
  function updateStreakDisplay() {
    const streak = getStreak();
    document.getElementById('streak').innerHTML = `<strong>Streak:</strong> ${streak} day${streak === 1 ? '' : 's'}`;
  }

//   SAVE & LOAD ENTRIES BY DAY
function saveEntry(day, text) {
    const entries = JSON.parse(localStorage.getItem('challengeEntries') || '{}');
    entries[`day${day}`] = text;
    localStorage.setItem('challengeEntries', JSON.stringify(entries));
  }
  
  function getEntry(day) {
    const entries = JSON.parse(localStorage.getItem('challengeEntries') || '{}');
    return entries[`day${day}`] || null;
  }
  
  function getAllEntries() {
    return JSON.parse(localStorage.getItem('challengeEntries') || '{}');
  }

  


//   SHOW ALL PAST ENTRIES
function renderPastEntries() {
    const entries = getAllEntries();
    const list = document.getElementById('past-entries');
    list.innerHTML = "";
  
    Object.entries(entries).forEach(([key, value]) => {
      const day = key.replace("day", "");
      const li = document.createElement('li');
      li.className = "list-group-item";
      li.innerHTML = `<strong>Day ${day}:</strong> ${value}`;
      list.appendChild(li);
    });
  }

// CHARACTER COUNTING AND VALIDATION
const challengeJournal = document.getElementById('challenge-journal');
const charCount = document.getElementById('char-count');

if (challengeJournal && charCount) {
  challengeJournal.addEventListener('input', function() {
    const length = this.value.length;
    charCount.textContent = length;
    
    // Change color based on character count
    if (length >= 150) {
      charCount.style.color = '#28a745'; // green
    } else {
      charCount.style.color = '#dc3545'; // red
    }
    
    // DISABLE/ENABLE SUBMIT BUTTON FOR THE CHARACTER MINIMUM REQUIREMENT
    const submitBtn = document.getElementById('submit-entry');
    
    if (length >= 150) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('btn-secondary');
      submitBtn.classList.add('btn-success');
    } else {
      submitBtn.disabled = true;
      submitBtn.classList.remove('btn-success');
      submitBtn.classList.add('btn-secondary');
    }
  });
}

// INCLUDE VALIDATION TO THE SUBMIT BUTTON
document.getElementById('submit-entry').addEventListener('click', function() {
  const entry = document.getElementById('challenge-journal').value;
  
  // CHECK IF USER ALREADY SUBMITTED AN ENTRY TODAY
  const today = new Date().toISOString().split('T')[0];
  const lastSubmission = localStorage.getItem('lastChallengeSubmission');
  
  if (lastSubmission === today) {
    showJournalAlert("You can add a new entry tomorrow. See you then!");
    return;
  }
  
  // SAVE TODAY'S SUBMISSION DATE
  localStorage.setItem('lastChallengeSubmission', today);
  
  // Save the entry
  const day = getChallengeDay();
  saveEntry(day, entry);
  
  // UPDATE THE STREAK
  let streak = getStreak();
  setStreak(streak + 1);
  updateStreakDisplay();
  
  // SHOW THE SUCCESS MESSAGE
  showJournalAlert('Great job! Your entry has been saved and your streak updated!');
  
  // CLEAR THE FORM
  document.getElementById('challenge-journal').value = '';
  document.getElementById('char-count').textContent = '0';
  
  // SHOW ENTRY CONFIRMATION
  document.getElementById('entry-confirmation').textContent = `✅ Entry saved for Day ${day}!`;
  
  // RENDER PAST ENTRIES IN ORDER TO SHOW THE NEW ENTRY
  renderPastEntries();
});

// ONLY 1 ENTRY A DAY ALERT
function showJournalAlert(message) {
    const alertBox = document.getElementById('custom-alert');
    alertBox.textContent = message;
    alertBox.classList.remove('d-none');
    // Hide after 3 seconds
    setTimeout(() => {
      alertBox.classList.add('d-none');
    }, 3000);
  }

//   ON PAGE LOAD
document.addEventListener('DOMContentLoaded', () => {
  showTodayPrompt();
  updateStreakDisplay(); // This will show "Streak: 0 days" on Day 1
  renderPastEntries();
});