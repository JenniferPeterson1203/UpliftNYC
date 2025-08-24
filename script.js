let selectedMood = null;
const moodButtons = document.querySelectorAll(".mood-btn");

moodButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedMood = button.textContent;
    // Add visual highlight
    moodButtons.forEach(btn => btn.classList.remove("btn-warning"));
    button.classList.add("btn-warning");
  });
});

// Save the entry to localstorage
document.getElementById("save-btn").addEventListener("click", () => {
    const journalText = document.getElementById("journal").value;
    if (!selectedMood) {
      showJournalAlert("Please select a mood before saving your journal entry!");
  return;
    }
  
    const checkIn = {
      mood: selectedMood,
      journal: journalText,
      date: new Date().toLocaleString()
    };
  
    // Get existing check-ins from localStorage
    let checkIns = JSON.parse(localStorage.getItem("checkIns")) || [];
    checkIns.unshift(checkIn); // add new one to the top
    localStorage.setItem("checkIns", JSON.stringify(checkIns));
  
    // Show confirmation and wellness tip
    document.getElementById("confirmation").textContent = "Check-in saved 💾";
    document.getElementById("journal").value = "";
    displayTip();
    loadCheckIns();
  });
  
//   Show the wellness tip
function displayTip() {
  const moodTips = {
    '😊': [
      "Share your happiness with someone today!",
      "Keep spreading those good vibes!",
      "Celebrate your wins, big or small! 🎉"
    ],
    '😐': [
      "Try a small act of kindness for yourself.",
      "Take a mindful moment to check in with your body.",
      "A short walk might help shift your mood."
    ],
    '😢': [
      "It's okay to feel sad. Reach out to a friend if you can.",
      "Write down your feelings to process them.",
      "Remember, tough times don't last. Be gentle with yourself."
    ],
    '😡': [
      "Take a few deep breaths before reacting.",
      "Channel your energy into something creative or physical.",
      "It's okay to step away and cool down."
    ],
    '😰': [
      "Try a grounding exercise: name 5 things you see.",
      "Slow, deep breaths can help calm your mind.",
      "Remind yourself: you are safe right now."
    ]
  };
  let tips = moodTips[selectedMood] || [
    "Try a 5-minute breathing break 🌬️",
    "Take a walk or stretch your arms 🧘",
    "Drink a glass of water 💧",
    "Talk to someone you trust 🫂",
    "Write down 3 things you're grateful for ✍️"
  ];
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById("wellness-tip").textContent = `💡 Tip: ${randomTip}`;
}


//   Load the recent check ins
function loadCheckIns() {
    const list = document.getElementById("history-list");
    list.innerHTML = ""; // clear
    const checkIns = JSON.parse(localStorage.getItem("checkIns")) || [];
    checkIns.slice(0, 3).forEach(entry => {
      const li = document.createElement("li");
      li.classList.add("list-group-item");
      li.textContent = `${entry.date} — ${entry.mood} — ${entry.journal}`;
      list.appendChild(li);
    });
  }
  
  // TOGGLE HELP BTN
  document.getElementById("help-btn").addEventListener("click", () => {
    const section = document.getElementById("resource-section");
    section.classList.toggle("d-none");
  });
  
  // Load on page start
  window.onload = loadCheckIns;

  

