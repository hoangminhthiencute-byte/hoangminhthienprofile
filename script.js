// Copy Account Number Function
function copyAccountNumber() {
    const accountNumber = '9999998999931';
    
    // Copy to clipboard
    navigator.clipboard.writeText(accountNumber).then(() => {
        showToast('Đã sao chép số tài khoản!');
    }).catch(err => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = accountNumber;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            showToast('Đã sao chép số tài khoản!');
        } catch (err) {
            showToast('Không thể sao chép. Vui lòng thử lại!');
        }
        
        document.body.removeChild(textArea);
    });
}

// Show Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastSpan = toast.querySelector('span');
    
    toastSpan.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Create Snow Effect
function createSnow() {
    const snowContainer = document.querySelector('.snow-container');
    if (!snowContainer) return;
    
    const snowflakes = ['❄', '❅', '❆', '✦', '✧', '✩', '✪', '✫'];
    const numSnowflakes = 50; // Số lượng bông tuyết
    
    for (let i = 0; i < numSnowflakes; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        
        // Random snowflake symbol
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        
        // Random size
        const sizeClass = ['small', 'medium', 'large'][Math.floor(Math.random() * 3)];
        snowflake.classList.add(sizeClass);
        
        // Random starting position
        snowflake.style.left = Math.random() * 100 + '%';
        
        // Random animation delay
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        
        // Random horizontal drift (more natural movement)
        const drift = (Math.random() - 0.5) * 150;
        snowflake.style.setProperty('--drift', drift + 'px');
        
        // Custom animation duration for each snowflake (varied speeds)
        const duration = 8 + Math.random() * 12;
        snowflake.style.animationDuration = duration + 's';
        
        snowContainer.appendChild(snowflake);
        
        // Remove snowflake after animation completes
        setTimeout(() => {
            if (snowflake.parentNode) {
                snowflake.remove();
                // Create new snowflake to maintain continuous snowfall
                createSingleSnowflake();
            }
        }, duration * 1000);
    }
}

// Create a single snowflake (for continuous snowfall)
function createSingleSnowflake() {
    const snowContainer = document.querySelector('.snow-container');
    if (!snowContainer) return;
    
    const snowflakes = ['❄', '❅', '❆', '✦', '✧', '✩', '✪', '✫'];
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    
    snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
    
    const sizeClass = ['small', 'medium', 'large'][Math.floor(Math.random() * 3)];
    snowflake.classList.add(sizeClass);
    
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.animationDelay = '0s';
    
    // Random horizontal drift
    const drift = (Math.random() - 0.5) * 150;
    snowflake.style.setProperty('--drift', drift + 'px');
    
    const duration = 8 + Math.random() * 12;
    snowflake.style.animationDuration = duration + 's';
    
    snowContainer.appendChild(snowflake);
    
    setTimeout(() => {
        if (snowflake.parentNode) {
            snowflake.remove();
            createSingleSnowflake();
        }
    }, duration * 1000);
}

// Add smooth scroll behavior
document.addEventListener('DOMContentLoaded', () => {
    // Initialize snow effect
    createSnow();
    
    // Keep creating new snowflakes periodically
    setInterval(() => {
        if (document.querySelectorAll('.snowflake').length < 50) {
            createSingleSnowflake();
        }
    }, 1000);
    
    // Add animation delays to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Add parallax effect to particles
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
        
        const particles = document.querySelector('.particles-background');
        if (particles) {
            particles.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        }
    });
    
    // Add intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards
    cards.forEach(card => {
        observer.observe(card);
    });
});

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.copy-btn, .contact-link, .footer-icon');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .copy-btn, .contact-link, .footer-icon {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Product Data
const productData = {
    unlock: {
        title: 'Mở Khóa Tài Khoản',
        icon: '<i class="fas fa-unlock-alt"></i>',
        iconClass: 'unlock-icon',
        products: [
            { name: 'Mở khóa Facebook dạng 282', price1: '300.000đ', price2: '500.000đ', note: 'Lần 1: 300k | Lần 2: 500k' },
            { name: 'Mở khóa Facebook dạng 956', price1: '450.000đ', note: 'Lần 1: 250k | Lần 2: 450k' },
            { name: 'Mở khóa Instagram', price1: '200.000đ', price2: '400.000đ', note: 'Lần 1: 200k | Lần 2: 400k' },
            { name: 'Mở khóa TikTok', price1: '250.000đ', price2: '450.000đ', note: 'Lần 1: 250k | Lần 2: 450k' },
            { name: 'Mở khóa Facebook bị vô hiệu hóa', price1: '500.000đ', price2: '800.000đ', note: 'Lần 1: 500k | Lần 2: 800k' }
        ]
    },
    hack: {
        title: 'Lấy Lại Tài Khoản Bị Hack',
        icon: '<i class="fas fa-shield-alt"></i>',
        iconClass: 'security-icon',
        products: [
            { name: 'Lấy lại Facebook bị hack', price1: '400.000đ', price2: '700.000đ', note: 'Lần 1: 400k | Lần 2: 700k' },
            { name: 'Lấy lại Instagram bị hack', price1: '350.000đ', price2: '600.000đ', note: 'Lần 1: 350k | Lần 2: 600k' },
            { name: 'Lấy lại TikTok bị hack', price1: '300.000đ', price2: '550.000đ', note: 'Lần 1: 300k | Lần 2: 550k' },
            { name: 'Khôi phục email liên kết', price1: '200.000đ', price2: '400.000đ', note: 'Lần 1: 200k | Lần 2: 400k' }
        ]
    },
    security: {
        title: 'Bảo Mật Tài Khoản',
        icon: '<i class="fas fa-lock"></i>',
        iconClass: 'lock-icon',
        products: [
            { name: 'Bảo mật Facebook 2 lớp', price1: '150.000đ', price2: '250.000đ', note: 'Lần 1: 150k | Lần 2: 250k' },
            { name: 'Bảo mật Instagram', price1: '150.000đ', price2: '250.000đ', note: 'Lần 1: 150k | Lần 2: 250k' },
            { name: 'Kiểm tra và xóa thiết bị lạ', price1: '100.000đ', price2: '200.000đ', note: 'Lần 1: 100k | Lần 2: 200k' },
            { name: 'Bảo mật toàn diện', price1: '300.000đ', price2: '500.000đ', note: 'Lần 1: 300k | Lần 2: 500k' }
        ]
    },
    ads: {
        title: 'Chạy Quảng Cáo',
        icon: '<i class="fas fa-bullhorn"></i>',
        iconClass: 'ad-icon',
        products: [
            { name: 'Chạy quảng cáo Facebook Ads', price1: '500.000đ', price2: '800.000đ', note: 'Lần 1: 500k | Lần 2: 800k' },
            { name: 'Chạy quảng cáo Google Ads', price1: '600.000đ', price2: '900.000đ', note: 'Lần 1: 600k | Lần 2: 900k' },
            { name: 'Tối ưu quảng cáo hiện có', price1: '400.000đ', price2: '700.000đ', note: 'Lần 1: 400k | Lần 2: 700k' },
            { name: 'Quản lý chiến dịch quảng cáo', price1: '1.000.000đ', price2: '1.500.000đ', note: 'Lần 1: 1tr | Lần 2: 1.5tr' }
        ]
    },
    like: {
        title: 'Tăng Like & Sub',
        icon: '<i class="fas fa-thumbs-up"></i>',
        iconClass: 'like-icon',
        products: [
            { name: 'Tăng like Facebook (1000 like)', price1: '200.000đ', price2: '350.000đ', note: 'Lần 1: 200k | Lần 2: 350k' },
            { name: 'Tăng follow Instagram (1000 follow)', price1: '250.000đ', price2: '400.000đ', note: 'Lần 1: 250k | Lần 2: 400k' },
            { name: 'Tăng subscriber YouTube (1000 sub)', price1: '300.000đ', price2: '500.000đ', note: 'Lần 1: 300k | Lần 2: 500k' },
            { name: 'Tăng like TikTok (1000 like)', price1: '200.000đ', price2: '350.000đ', note: 'Lần 1: 200k | Lần 2: 350k' },
            { name: 'Tăng view YouTube (10k view)', price1: '150.000đ', price2: '250.000đ', note: 'Lần 1: 150k | Lần 2: 250k' }
        ]
    },
    support: {
        title: 'Hỗ Trợ 24/7',
        icon: '<i class="fas fa-headset"></i>',
        iconClass: 'support-icon',
        products: [
            { name: 'Tư vấn dịch vụ', price1: 'Miễn phí', price2: '', note: 'Tư vấn miễn phí' },
            { name: 'Hỗ trợ kỹ thuật', price1: '100.000đ', price2: '200.000đ', note: 'Lần 1: 100k | Lần 2: 200k' },
            { name: 'Hỗ trợ khẩn cấp', price1: '200.000đ', price2: '400.000đ', note: 'Lần 1: 200k | Lần 2: 400k' }
        ]
    }
};

// Open Product Modal
function openProductModal(productType) {
    const modal = document.getElementById('productModal');
    const data = productData[productType];
    
    if (!data) return;
    
    // Set modal title and icon
    document.getElementById('modalTitle').textContent = data.title;
    const modalIcon = document.getElementById('modalIcon');
    modalIcon.innerHTML = data.icon;
    modalIcon.className = `modal-icon ${data.iconClass}`;
    
    // Generate products list
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = '';
    
    data.products.forEach((product, index) => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML = `
            <div class="product-item-header">
                <h4 class="product-item-name">${product.name}</h4>
            </div>
            <div class="product-item-prices">
                <div class="price-box">
                    <span class="price-label">Lần 1:</span>
                    <span class="price-value">${product.price1}</span>
                </div>
                ${product.price2 ? `
                <div class="price-box">
                    <span class="price-label">Lần 2:</span>
                    <span class="price-value">${product.price2}</span>
                </div>
                ` : ''}
            </div>
            <p class="product-item-note">${product.note}</p>
        `;
        productsList.appendChild(productItem);
    });
    
    // Show modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close Product Modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

// Add click event to product cards
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card[data-product]');
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productType = this.getAttribute('data-product');
            openProductModal(productType);
        });
    });
    
    // Close modal when clicking overlay
    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeProductModal);
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProductModal();
        }
    });
});
