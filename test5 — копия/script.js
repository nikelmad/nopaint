// Мобильное меню
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    document.querySelector('nav').classList.toggle('active');
    
    // Анимация иконки меню
    const icon = this.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Закрытие мобильного меню при клике на ссылку
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelector('nav').classList.remove('active');
        document.querySelector('.mobile-menu-btn i').classList.remove('fa-times');
        document.querySelector('.mobile-menu-btn i').classList.add('fa-bars');
    });
});

// Плавная прокрутка к якорям
document.querySelectorAll('nav a, .btn').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Модальные окна
const contactBtn = document.getElementById('contactBtn');
const appointmentBtn = document.getElementById('appointmentBtn');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const contactModal = document.getElementById('contactModal');
const appointmentModal = document.getElementById('appointmentModal');
const closeBtns = document.querySelectorAll('.close');

// Открытие модального окна контактов
contactBtn.addEventListener('click', function(e) {
    e.preventDefault();
    contactModal.style.display = 'block';
});

// Открытие модального окна записи
appointmentBtn.addEventListener('click', function(e) {
    e.preventDefault();
    appointmentModal.style.display = 'block';
});

learnMoreBtn.addEventListener('click', function(e) {
    e.preventDefault();
    appointmentModal.style.display = 'block';
});

// Закрытие модальных окон
closeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        contactModal.style.display = 'none';
        appointmentModal.style.display = 'none';
    });
});

// Закрытие модальных окон при клике вне их
window.addEventListener('click', function(e) {
    if (e.target === contactModal) {
        contactModal.style.display = 'none';
    }
    if (e.target === appointmentModal) {
        appointmentModal.style.display = 'none';
    }
});

// Закрытие модальных окон при нажатии Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        contactModal.style.display = 'none';
        appointmentModal.style.display = 'none';
    }
});

// Обработка формы оценки стоимости
document.getElementById('costEstimationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Собираем данные формы
    const formData = {
        name: document.getElementById('costName').value,
        phone: document.getElementById('costPhone').value,
        car: document.getElementById('costCar').value,
        description: document.getElementById('costDescription').value
    };
    
    // В реальном приложении здесь был бы код отправки данных на сервер
    alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время для оценки стоимости ремонта.');
    
    // Очищаем форму
    this.reset();
});

// Анимации при скролле
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.98)';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.7)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
    }
});

// Закрытие мобильного меню при изменении размера окна (если перешли на десктоп)
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('nav').classList.remove('active');
        document.querySelector('.mobile-menu-btn i').classList.remove('fa-times');
        document.querySelector('.mobile-menu-btn i').classList.add('fa-bars');
    }
});


