(function() {
    const header = document.querySelector('header');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const contactForm = document.getElementById('contactForm');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
    const sections = document.querySelectorAll('section[id]');

    let lastScroll = 0;

    function handleHeaderScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        if (currentScroll > lastScroll && currentScroll > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    }

    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            document.body.style.overflow = 'hidden';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        }
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = '';
    }

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;
        
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    function handleSmoothScroll(e) {
        const href = this.getAttribute('href');
        if (href && href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                closeMobileMenu();
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    }

    function initProductFilter() {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                productCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 200);
                    }
                });
            });
        });
    }

    function initContactForm() {
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData.entries());
                console.log('Form submitted:', data);
                alert('تم استلام رسالتك بنجاح، سنتواصل معك قريباً');
                contactForm.reset();
            });
        }
    }

    function initAddToCartButtons() {
        const cartBtns = document.querySelectorAll('.product-card .btn-block');
        const cartCount = document.querySelector('.cart-count');
        let count = 3;
        
        cartBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                count++;
                if (cartCount) {
                    cartCount.textContent = count;
                }
                const productName = this.closest('.product-details').querySelector('h3').textContent;
                alert(`تم إضافة ${productName} إلى سلة التسوق`);
            });
        });
    }

    function initNewsletter() {
        const newsletterBtn = document.querySelector('.newsletter .btn-secondary');
        if (newsletterBtn) {
            newsletterBtn.addEventListener('click', function() {
                const input = this.parentElement.querySelector('input');
                if (input.value.trim()) {
                    alert('تم الاشتراك في النشرة البريدية بنجاح');
                    input.value = '';
                } else {
                    alert('الرجاء إدخال بريدك الإلكتروني');
                }
            });
        }
    }

    window.addEventListener('scroll', handleHeaderScroll);
    window.addEventListener('scroll', updateActiveNavLink);
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }
    
    navLinks.forEach(link => link.addEventListener('click', handleSmoothScroll));
    
    initProductFilter();
    initContactForm();
    initAddToCartButtons();
    initNewsletter();
    updateActiveNavLink();
})();