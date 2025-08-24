// alert.js
function showJournalAlert(message) {
    const alertBox = document.getElementById('custom-alert');
    alertBox.textContent = message;
    alertBox.classList.remove('d-none');
    // Hide after 3 seconds
    setTimeout(() => {
      alertBox.classList.add('d-none');
    }, 3000);
  }