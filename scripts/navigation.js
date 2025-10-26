// Навигация и мобильное меню
document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const closeMenu = document.getElementById('close-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Открытие мобильного меню
    mobileMenuBtn.addEventListener('click', function() {
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden'; // Блокируем скролл
    });
    
    // Закрытие мобильного меню
    closeMenu.addEventListener('click', function() {
        mobileNav.classList.remove('active');
        document.body.style.overflow = ''; // Разблокируем скролл
    });
    
    // Закрытие меню при клике на ссылку
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Скрытие навигации при скролле
    const navigation = document.getElementById('navigation');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        if (window.innerWidth <= 768) {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                // Прокрутка вниз - скрываем навигацию
                navigation.classList.add('hidden');
            } else {
                // Прокрутка вверх - показываем навигацию
                navigation.classList.remove('hidden');
            }
        }
        lastScrollY = window.scrollY;
    });
    
    // Плавная прокрутка к разделам
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
});