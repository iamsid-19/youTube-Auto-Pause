//fires when a browser tab becomes visible or hidden.
document.addEventListener('visibilitychange', handleVideoPause);
//when you move from browser to other apps.
window.addEventListener('blur', handleVideoPause);
//it fires when an element gains focus.
window.addEventListener('focus', handleVideoResume);

const video = document.querySelector('.html5-main-video');
function handleVideoPause() {
  
  // Check if the page is hidden or the window has lost focus
  if(video && (document.hidden || !document.hasFocus())) {
    video.pause();
    console.log("Extension paused video due to window blur or tab change.");
  }
}

function handleVideoResume() {
 
  if(video) {
    video.play();
    console.log("Extension resumed video due to window focus.");
  }
}