
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', function () {
    navMenu.classList.toggle('open');
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, 2500);
}

// სიაშ დამატება 
function addToList(name) {
  showToast('✅ ' + name + ' — სიაში დაემატა!');
}
//ფილტრები
const filterBar = document.getElementById('filter-bar');
const exploreGrid = document.getElementById('explore-grid');

if (filterBar && exploreGrid) {
  const filterBtns = filterBar.querySelectorAll('.filter-btn');
  const cards = exploreGrid.querySelectorAll('.card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Remove active from all
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');

      cards.forEach(function (card) {
        if (filter === 'all') {
          card.style.display = 'block';
        } else {
          if (card.getAttribute('data-category') === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });
}

var bucketItems = document.querySelectorAll('.bucket-item');
var progressBar = document.getElementById('progress-bar');
var progressLabel = document.getElementById('progress-label');
var progressEmoji = document.getElementById('progress-emoji');

var completedCount = 0;
var total = bucketItems.length;

function updateProgress() {
  var percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;
  if (progressBar) progressBar.style.width = percent + '%';
  if (progressLabel) progressLabel.textContent = completedCount + ' / ' + total + ' გაკეთებულია';

}

bucketItems.forEach(function (item) {
  item.addEventListener('click', function () {
    var wasDone = item.classList.contains('completed');

    if (wasDone) {
      item.classList.remove('completed');
      item.classList.add('pending');
      completedCount--;
      showToast('გაუქმება');
    } else {
      item.classList.remove('pending');
      item.classList.add('completed');
      completedCount++;
      var name = item.querySelector('h3') ? item.querySelector('h3').textContent : '';
      showToast('შესრულებულია: ' + name);
    }

    updateProgress();
  });
});

// init progress
updateProgress();

// სქროლის ანიმაცია
var fadeEls = document.querySelectorAll('.card, .bucket-item, .stat-box');

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(function (el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
