const galleryImages = [
    { src: '微信图片_20260712224600_12_3.jpg', title: '家庭合影' },
    { src: '微信图片_20260712224559_11_3.jpg', title: '快乐时光' },
    { src: '微信图片_20260712224556_10_3.jpg', title: '美好回忆' },
    { src: '微信图片_20260712224555_9_3.jpg', title: '幸福时刻' },
    { src: '微信图片_20260712224553_8_3.jpg', title: '生活点滴' },
    { src: '微信图片_20260712224549_7_3.jpg', title: '温馨瞬间' },
    { src: '微信图片_20260712224548_6_3.jpg', title: '快乐童年' },
    { src: '微信图片_20260712224543_5_3.jpg', title: '美好时光' },
    { src: '微信图片_20260712224541_4_3.jpg', title: '精彩时刻' },
    { src: '微信图片_20260712224537_3_3.jpg', title: '难忘回忆' },
    { src: '微信图片_20260712224534_2_3.jpg', title: '珍贵记忆' },
    { src: 'me.jpg', title: '我的照片' }
];

let currentImageIndex = 0;

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const backToTopBtn = document.getElementById('backToTop');
    const messageForm = document.getElementById('messageForm');
    const galleryGrid = document.getElementById('galleryGrid');

    if (galleryGrid) {
        renderGallery();
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            alert(`感谢你的留言，${name}！\n\n我会尽快回复你的邮件：${email}\n\n留言内容：${message}`);
            
            messageForm.reset();
        });
    }

    const hobbyCards = document.querySelectorAll('.hobby-card');
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    hobbyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = `all 0.6s ease ${index * 0.2}s`;
    });

    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 200);
                });
                timelineObserver.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const schoolSection = document.getElementById('school');
    if (schoolSection) {
        timelineObserver.observe(schoolSection);
    }
});

function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    galleryGrid.innerHTML = galleryImages.map((image, index) => `
        <div class="gallery-item" onclick="openLightbox(${index})">
            <img src="${image.src}" alt="${image.title}" loading="lazy">
            <div class="gallery-item-overlay">
                <span class="gallery-item-title">${image.title}</span>
            </div>
        </div>
    `).join('');

    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        item.style.transition = `all 0.4s ease ${index * 0.05}s`;
    });

    const galleryObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                galleryItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, index * 50);
                });
                galleryObserver.disconnect();
            }
        });
    }, { threshold: 0.2 });

    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
        galleryObserver.observe(gallerySection);
    }
}

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');

    lightboxImage.src = galleryImages[index].src;
    lightboxCaption.textContent = `${index + 1} / ${galleryImages.length} - ${galleryImages[index].title}`;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightbox();
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightbox();
}

function updateLightbox() {
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');

    lightboxImage.style.opacity = '0';
    setTimeout(() => {
        lightboxImage.src = galleryImages[currentImageIndex].src;
        lightboxCaption.textContent = `${currentImageIndex + 1} / ${galleryImages.length} - ${galleryImages[currentImageIndex].title}`;
        lightboxImage.onload = function() {
            lightboxImage.style.opacity = '1';
        };
    }, 200);
}

document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('show')) return;

    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        prevImage();
    } else if (e.key === 'ArrowRight') {
        nextImage();
    }
});