
//topbar js

// Select only the icon spans inside topbar
const topbar = document.querySelector('.topbar');
const icons = Array.from(topbar.children).filter(el => el.tagName === 'SPAN' && el.classList.contains('material-symbols-outlined'));
const clents={
  "client1": "Client One",
  "client2": "Client Two",
  "client3": "Client Thre"
}
// Assign icons
const notifIcon = icons[0];      // notifications
const fullscreenIcon = icons[1]; // fullscreen
const userIcon = icons[2];       // person

// User menu
const userMenu = document.getElementById('user-menu');

// Notifications click
notifIcon.addEventListener('click', () => {
  alert("You have new notifications!");
});

// Fullscreen toggle
fullscreenIcon.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

// Toggle user menu
userIcon.addEventListener('click', (e) => {
  const rect = userIcon.getBoundingClientRect();
  userMenu.style.position = 'absolute';
  userMenu.style.top = rect.bottom + "px";
  userMenu.style.left = rect.left + "px";
  userMenu.style.display = userMenu.style.display === 'none' ? 'block' : 'none';
});

// Close user menu when clicking outside
document.addEventListener('click', (e) => {
  if (!userMenu.contains(e.target) && !userIcon.contains(e.target)) {
    userMenu.style.display = 'none';
  }
});



