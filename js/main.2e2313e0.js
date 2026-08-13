document.addEventListener('DOMContentLoaded', () => {

  // Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close mobile nav on link click
    document.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Menu Category Filtering
  const tabs = document.querySelectorAll('.menu-tab');
  const blocks = document.querySelectorAll('.menu-category-block');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetCategory = tab.getAttribute('data-category');

      blocks.forEach(block => {
        if (targetCategory === 'all' || block.getAttribute('data-cat') === targetCategory) {
          block.style.display = 'block';
        } else {
          block.style.display = 'none';
        }
      });
    });
  });

  // Menu Live Search
  const searchInput = document.getElementById('menu-search-input');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const menuItems = document.querySelectorAll('.menu-item');

      if (query === '') {
        // Reset tabs behavior
        const activeTab = document.querySelector('.menu-tab.active');
        const activeCategory = activeTab ? activeTab.getAttribute('data-category') : 'all';

        blocks.forEach(block => {
          if (activeCategory === 'all' || block.getAttribute('data-cat') === activeCategory) {
            block.style.display = 'block';
          } else {
            block.style.display = 'none';
          }
        });

        menuItems.forEach(item => item.style.display = 'flex');
        return;
      }

      // Show all blocks while searching
      blocks.forEach(block => block.style.display = 'block');

      menuItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // Live Opening Hours Status Check
  const statusElement = document.getElementById('hero-status');
  if (statusElement) {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinutes = now.getMinutes();
    const timeInMinutes = currentHour * 60 + currentMinutes;

    // 08:00 AM = 480 mins, 23:30 PM = 1410 mins
    const openTime = 8 * 60;
    const closeTime = 23 * 60 + 30;

    if (timeInMinutes >= openTime && timeInMinutes <= closeTime) {
      statusElement.innerHTML = '<span class="status-indicator"></span><span class="status-text">Abierto ahora • Lunes a Domingo de 08:00 a 23:30 hs</span>';
    } else {
      statusElement.innerHTML = '<span class="status-indicator" style="background-color: #ef4444; box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);"></span><span class="status-text" style="color: #b91c1c;">Cerrado en este momento • Abre hoy a las 08:00 hs</span>';
      statusElement.style.backgroundColor = '#fef2f2';
      statusElement.style.borderColor = '#fecaca';
    }
  }

  // Smooth Header Shadow on Scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

});