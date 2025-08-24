
// Music player controls
const musicAudio = document.getElementById('music-audio');
const playBtn = document.getElementById('music-play');
const pauseBtn = document.getElementById('music-pause');

if (musicAudio && playBtn && pauseBtn) {
  playBtn.addEventListener('click', () => {
    musicAudio.play();
  });
  pauseBtn.addEventListener('click', () => {
    musicAudio.pause();
  });
}