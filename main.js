// Scroll to Top Button
const btn = document.getElementById('scrollTopBtn');
if (btn) {
  window.onscroll = () => {
    btn.style.display = (window.scrollY > 200) ? 'block' : 'none';
  };
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Project Estimator Script
const form = document.getElementById('estimatorForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const base = +document.getElementById('serviceSelect').value;
    const pages = +document.getElementById('pagesInput').value;
    const total = base + (pages - 1) * 25;
    document.getElementById('estimateOutput').value = '$' + total;
  });
}





document.querySelectorAll('.timer').forEach(timer => {
  const animate = () => {
    const value = +timer.getAttribute('data-target');
    const count = +timer.innerText;
    const increment = value / 200;
    if (count < value) {
      timer.innerText = Math.ceil(count + increment);
      setTimeout(animate, 15);
    } else {
      timer.innerText = value;
    }
  };
  animate();
});




const newsForm = document.getElementById('newsletterForm');
if (newsForm) {
  newsForm.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('newsletterMsg').style.display = 'block';
    newsForm.reset();
  });
}







function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode setting on page load
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark-mode');
}







document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.filter-item').forEach(item => {
      item.style.display = filter === 'all' || item.classList.contains(filter) ? 'block' : 'none';
    });
  });
});






const clientCarousel = document.getElementById('clientCarousel');
if (clientCarousel) {
  new bootstrap.Carousel(clientCarousel, { interval: 2000 });
}




const blogSearch = document.getElementById('blogSearch');
if (blogSearch) {
  blogSearch.addEventListener('input', function () {
    const search = blogSearch.value.toLowerCase();
    document.querySelectorAll('.blog-card').forEach(card => {
      const match = card.innerText.toLowerCase().includes(search);
      card.style.display = match ? 'block' : 'none';
    });
  });
}




function downloadInvoice() {
  window.print();
}






const counters = document.querySelectorAll('.counter');
const speed = 200;

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = Math.ceil(target / speed);
    if (count < target) {
      counter.innerText = count + increment;
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target;
    }
  };
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      updateCount();
    }
  }, { threshold: 0.5 });

  observer.observe(counter);
});





function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}
