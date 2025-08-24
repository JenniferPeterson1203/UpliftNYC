document.addEventListener('DOMContentLoaded', function() {
  const list = document.getElementById('all-history-list');
  const noEntries = document.getElementById('no-entries');
  const checkIns = JSON.parse(localStorage.getItem('checkIns')) || [];

  if (checkIns.length === 0) {
    noEntries.classList.remove('d-none');
    return;
  }

  checkIns.forEach(entry => {
    const li = document.createElement('li');
    li.classList.add('list-group-item');
    li.textContent = `${entry.date} — ${entry.mood} — ${entry.journal}`;
    list.appendChild(li);
  });
}); 