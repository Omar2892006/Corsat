// ============================================
// تعلم برو - منصة الكورسات والخدمات
// JavaScript Application
// ============================================

// ===== DATA =====
const coursesData = [
    {
        id: 1,
        title: "React.js من الصفر حتى الاحتراف - بناء تطبيقات حقيقية",
        category: "programming",
        categoryName: "برمجة وتطوير",
        instructor: "أحمد خالد",
        instructorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
        rating: 4.9,
        reviews: 2340,
        price: 49,
        oldPrice: 120,
        badge: "bestseller",
        badgeText: "الأكثر مبيعاً",
        progress: 0,
        lessons: 45,
        completedLessons: 0
    },
    {
        id: 2,
        title: "UI/UX Design - تصميم تجربة المستخدم الاحترافية",
        category: "design",
        categoryName: "تصميم وإبداع",
        instructor: "سارة محمد",
        instructorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
        rating: 4.8,
        reviews: 1890,
        price: 39,
        oldPrice: 99,
        badge: "new",
        badgeText: "جديد",
        progress: 85,
        lessons: 32,
        completedLessons: 27
    },
    {
        id: 3,
        title: "التسويق الرقمي الشامل - SEO, PPC, Social Media",
        category: "marketing",
        categoryName: "تسويق رقمي",
        instructor: "محمد علي",
        instructorImg: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
        rating: 4.7,
        reviews: 3120,
        price: 59,
        oldPrice: 150,
        badge: "",
        badgeText: "خصم 50%",
        progress: 45,
        lessons: 28,
        completedLessons: 13
    },
    {
        id: 4,
        title: "Python للمبتدئين - تعلم البرمجة بأسلوب عملي",
        category: "programming",
        categoryName: "برمجة وتطوير",
        instructor: "خالد عمر",
        instructorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
        image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
        rating: 4.9,
        reviews: 4560,
        price: 35,
        oldPrice: 80,
        badge: "bestseller",
        badgeText: "الأكثر مبيعاً",
        progress: 92,
        lessons: 38,
        completedLessons: 35
    },
    {
        id: 5,
        title: "Photoshop CC - تصميم جرافيك احترافي من الألف للياء",
        category: "design",
        categoryName: "تصميم وإبداع",
        instructor: "نورا سامي",
        instructorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80",
        rating: 4.6,
        reviews: 1230,
        price: 29,
        oldPrice: 70,
        badge: "",
        badgeText: "",
        progress: 10,
        lessons: 25,
        completedLessons: 3
    },
    {
        id: 6,
        title: "ريادة الأعمال - من الفكرة إلى الشركة الناشئة",
        category: "business",
        categoryName: "أعمال وريادة",
        instructor: "عمر حسن",
        instructorImg: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
        rating: 4.8,
        reviews: 890,
        price: 45,
        oldPrice: 110,
        badge: "new",
        badgeText: "جديد",
        progress: 0,
        lessons: 20,
        completedLessons: 0
    }
];

const servicesData = [
    {
        id: 1,
        title: "تطوير مواقع الويب",
        desc: "تصميم وتطوير مواقع احترافية",
        icon: "fa-laptop-code",
        iconColor: "blue",
        price: 299,
        unit: "مشروع",
        features: [
            "تصميم UI/UX متجاوب",
            "تطوير Frontend & Backend",
            "تحسين SEO وسرعة الموقع",
            "دعم فني لمدة 3 أشهر"
        ]
    },
    {
        id: 2,
        title: "تصميم الهوية البصرية",
        desc: "شعار، هوية، ومواد تسويقية",
        icon: "fa-paint-brush",
        iconColor: "green",
        price: 149,
        unit: "باقة",
        features: [
            "تصميم شعار احترافي",
            "دليل استخدام الهوية",
            "بطاقات أعمال وخطابات",
            "تصاميم سوشيال ميديا"
        ]
    },
    {
        id: 3,
        title: "إدارة حملات إعلانية",
        desc: "Google Ads, Facebook, Instagram",
        icon: "fa-bullhorn",
        iconColor: "purple",
        price: 199,
        unit: "شهر",
        features: [
            "دراسة السوق والمنافسين",
            "إعداد حملات مستهدفة",
            "تقارير أداء أسبوعية",
            "تحسين معدل التحويل"
        ]
    },
    {
        id: 4,
        title: "إنتاج فيديوهات تعليمية",
        desc: "مونتاج، موشن جرافيك، صوت",
        icon: "fa-video",
        iconColor: "orange",
        price: 99,
        unit: "فيديو",
        features: [
            "مونتاج احترافي 4K",
            "موشن جرافيك ورسوم متحركة",
            "معالجة صوتية وتعليق صوتي",
            "تسليم خلال 5 أيام"
        ]
    }
];

const testimonialsData = [
    {
        text: "كورس React.js كان نقطة تحول في مسيرتي المهنية! الشرح واضح والمشاريع العملية فعلاً بتجهزك لسوق العمل. خلال 3 شهور بعد الكورس حصلت على وظيفة مطور Frontend.",
        author: "أحمد محمد",
        role: "مطور Frontend - شركة تقنية",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        stars: 5
    },
    {
        text: "الخدمة كانت ممتازة! طلبت تصميم هوية بصرية لشركتي الناشئة والنتيجة فاقت توقعاتي. التواصل سريع والتسليم كان قبل الموعد. أنصح الجميع بشدة.",
        author: "سارة عبدالله",
        role: "مؤسسة شركة تسويق",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        stars: 5
    },
    {
        text: "الدفع كان سهل جداً والموقع سريع. اشتريت كورس التسويق الرقمي وكان من أفضل الاستثمارات اللي عملتها. المحتوى محدث ويتناسب مع سوق العمل الحالي.",
        author: "محمد علي",
        role: "مسوق رقمي مستقل",
        img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        stars: 4.5
    }
];

// ===== STATE =====
let cart = [];
let currentUser = null;
let userCourses = [];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbar();
    initScrollAnimations();
    renderCourses();
    renderServices();
    renderTestimonials();
    initCardValidation();
    loadUserData();
});

// ===== LOADER =====
function initLoader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.getElementById('loader').classList.add('hidden');
        }, 800);
    });
}

// ===== NAVBAR =====
function initNavbar() {
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===== RENDER FUNCTIONS =====
function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    grid.innerHTML = coursesData.map(course => createCourseCard(course)).join('');
}

function createCourseCard(course) {
    const progressPercent = Math.round((course.completedLessons / course.lessons) * 100);
    const canGetCertificate = progressPercent >= 90;
    const hasCertificate = progressPercent === 100;

    return `
        <div class="course-card animate-on-scroll" data-category="${course.category}">
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}">
                ${course.badge ? `<div class="course-badge ${course.badge}">${course.badgeText}</div>` : ''}
                <div class="play-btn"><i class="fas fa-play"></i></div>
            </div>
            <div class="course-content">
                <div class="course-category">${course.categoryName}</div>
                <h3 class="course-title">${course.title}</h3>
                <div class="course-meta">
                    <div class="instructor">
                        <img src="${course.instructorImg}" alt="${course.instructor}">
                        <span>${course.instructor}</span>
                    </div>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${course.rating}</span>
                        <small>(${course.reviews.toLocaleString()})</small>
                    </div>
                </div>
                ${course.progress > 0 ? `
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                    <div class="progress-text">${course.completedLessons}/${course.lessons} درس (${progressPercent}%)</div>
                ` : ''}
                ${canGetCertificate ? `
                    <button class="btn certificate-btn ${hasCertificate ? '' : ''}" 
                        onclick="requestCertificate(${course.id})" 
                        ${!hasCertificate ? 'disabled' : ''}>
                        <i class="fas fa-certificate"></i> 
                        ${hasCertificate ? 'عرض الشهادة' : 'إكمال 100% للحصول على الشهادة'}
                    </button>
                ` : ''}
                <div class="course-footer">
                    <div class="course-price">
                        <span class="price-current">$${course.price}</span>
                        <span class="price-old">$${course.oldPrice}</span>
                    </div>
                    <button class="btn btn-primary enroll-btn" onclick="addToCart(${course.id})">
                        <i class="fas fa-shopping-cart"></i> اشترِ الآن
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = servicesData.map(service => createServiceCard(service)).join('');
}

function createServiceCard(service) {
    return `
        <div class="service-card animate-on-scroll">
            <div class="service-header">
                <div class="service-icon ${service.iconColor}"><i class="fas ${service.icon}"></i></div>
                <div class="service-info">
                    <h3>${service.title}</h3>
                    <p>${service.desc}</p>
                </div>
            </div>
            <ul class="service-features">
                ${service.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
            </ul>
            <div class="service-footer">
                <div class="service-price">$${service.price} <span>/ ${service.unit}</span></div>
                <button class="btn btn-primary" onclick="addServiceToCart(${service.id})">اطلب الخدمة</button>
            </div>
        </div>
    `;
}

function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    grid.innerHTML = testimonialsData.map(t => createTestimonialCard(t)).join('');
}

function createTestimonialCard(t) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
        if (i < Math.floor(t.stars)) {
            stars.push('<i class="fas fa-star"></i>');
        } else if (i < t.stars) {
            stars.push('<i class="fas fa-star-half-alt"></i>');
        } else {
            stars.push('<i class="far fa-star"></i>');
        }
    }
    return `
        <div class="testimonial-card animate-on-scroll">
            <div class="testimonial-stars">${stars.join('')}</div>
            <p class="testimonial-text">${t.text}</p>
            <div class="testimonial-author">
                <img src="${t.img}" alt="${t.author}">
                <div class="author-info">
                    <h4>${t.author}</h4>
                    <p>${t.role}</p>
                </div>
            </div>
        </div>
    `;
}

// ===== CART FUNCTIONS =====
function addToCart(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (course && !cart.find(item => item.id === courseId)) {
        cart.push({ ...course, type: 'course' });
        updateCartUI();
        showToast(`تم إضافة "${course.title}" إلى السلة`);
    } else {
        showToast('هذا الكورس موجود في السلة بالفعل', 'warning');
    }
}

function addServiceToCart(serviceId) {
    const service = servicesData.find(s => s.id === serviceId);
    if (service && !cart.find(item => item.id === serviceId && item.type === 'service')) {
        cart.push({ ...service, type: 'service' });
        updateCartUI();
        showToast(`تم إضافة "${service.title}" إلى السلة`);
    } else {
        showToast('هذه الخدمة موجودة في السلة بالفعل', 'warning');
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    updateCartModal();
}

function updateCartUI() {
    const count = document.getElementById('cartCount');
    if (count) count.textContent = cart.length;
}

function updateCartModal() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:var(--text-light);padding:20px;">السلة فارغة</p>';
        updateTotals(0, 0, 0);
        return;
    }

    let subtotal = 0;
    container.innerHTML = cart.map((item, index) => {
        subtotal += item.price;
        return `
            <div class="order-item">
                <img src="${item.image || 'https://via.placeholder.com/80x60'}" alt="${item.title}">
                <div class="order-item-info" style="flex:1;">
                    <h4>${item.title}</h4>
                    <p>${item.type === 'course' ? 'كورس' : 'خدمة'} • ${item.instructor || item.desc}</p>
                </div>
                <div style="display:flex;align-items:center;gap:12px;">
                    <span style="font-weight:700;color:var(--primary);">$${item.price}</span>
                    <button onclick="removeFromCart(${index})" style="background:none;border:none;color:var(--danger);cursor:pointer;font-size:1rem;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    const discount = subtotal * 0.2;
    const afterDiscount = subtotal - discount;
    const tax = afterDiscount * 0.14;
    const total = afterDiscount + tax;

    updateTotals(subtotal, discount, tax, total);
}

function updateTotals(subtotal, discount, tax, total) {
    const subEl = document.getElementById('subtotal');
    const discEl = document.getElementById('discount');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subEl) subEl.textContent = `$${subtotal.toFixed(2)}`;
    if (discEl) discEl.textContent = `-$${discount.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// ===== MODAL FUNCTIONS =====
function openPaymentModal() {
    document.getElementById('paymentModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    updateCartModal();
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openRegisterModal() {
    document.getElementById('registerModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRegisterModal() {
    document.getElementById('registerModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openCertificateModal() {
    document.getElementById('certificateModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCertificates();
}

function closeCertificateModal() {
    document.getElementById('certificateModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openCertificatePreviewModal() {
    document.getElementById('certificatePreviewModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCertificatePreviewModal() {
    document.getElementById('certificatePreviewModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openAlertModal(title, message, type = 'info') {
    const modal = document.getElementById('alertModal');
    const icon = document.getElementById('alertIcon');
    const titleEl = document.getElementById('alertTitle');
    const msgEl = document.getElementById('alertMessage');

    const icons = {
        info: '<i class="fas fa-info-circle" style="color:var(--primary);"></i>',
        success: '<i class="fas fa-check-circle" style="color:var(--secondary);"></i>',
        warning: '<i class="fas fa-exclamation-triangle" style="color:var(--accent);"></i>',
        error: '<i class="fas fa-times-circle" style="color:var(--danger);"></i>'
    };

    icon.innerHTML = icons[type] || icons.info;
    titleEl.textContent = title;
    msgEl.textContent = message;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAlertModal() {
    document.getElementById('alertModal').classList.remove('active');
    document.body.style.overflow = '';
}

function openMobileMenu() {
    document.getElementById('mobileMenu').classList.add('active');
    document.getElementById('mobileMenuOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    document.getElementById('mobileMenu').classList.remove('active');
    document.getElementById('mobileMenuOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// ===== PAYMENT METHOD SWITCH =====
function switchPaymentMethod(btn, method) {
    document.querySelectorAll('.pm-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.card-form').forEach(f => f.classList.remove('active'));
    document.getElementById(method + 'Form').classList.add('active');
}

// ===== CARD VALIDATION =====
function initCardValidation() {
    const cardNumber = document.getElementById('cardNumber');
    const cardName = document.getElementById('cardName');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvc = document.getElementById('cardCvc');

    if (cardNumber) {
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(.{4})/g, '$1 ').trim();
            e.target.value = value;
            clearError('cardNumber');
        });
    }

    if (cardExpiry) {
        cardExpiry.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + ' / ' + value.slice(2, 4);
            }
            e.target.value = value;
            clearError('cardExpiry');
        });
    }

    if (cardCvc) {
        cardCvc.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
            clearError('cardCvc');
        });
    }

    if (cardName) {
        cardName.addEventListener('input', () => clearError('cardName'));
    }
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + 'Error');
    if (field) field.classList.add('error');
    if (error) {
        error.textContent = message;
        error.classList.add('visible');
    }
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + 'Error');
    if (field) field.classList.remove('error');
    if (error) error.classList.remove('visible');
}

function clearAllErrors() {
    ['cardNumber', 'cardName', 'cardExpiry', 'cardCvc'].forEach(clearError);
}

// ===== PAYMENT PROCESSING =====
function validateCardData() {
    clearAllErrors();
    let isValid = true;

    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const cardName = document.getElementById('cardName').value.trim();
    const cardExpiry = document.getElementById('cardExpiry').value;
    const cardCvc = document.getElementById('cardCvc').value;

    // Validate card number (Luhn algorithm + length check)
    if (!cardNumber || cardNumber.length < 13 || cardNumber.length > 19) {
        showError('cardNumber', 'رقم البطاقة غير صحيح. يجب أن يكون بين 13 و 19 رقماً');
        isValid = false;
    } else if (!luhnCheck(cardNumber)) {
        showError('cardNumber', 'رقم البطاقة غير صالح. يرجى التحقق من الرقم');
        isValid = false;
    }

    // Validate name
    if (!cardName || cardName.length < 3) {
        showError('cardName', 'الرجاء إدخال الاسم كما يظهر على البطاقة');
        isValid = false;
    }

    // Validate expiry
    if (!cardExpiry || !/^\d{2}\s*\/\s*\d{2}$/.test(cardExpiry)) {
        showError('cardExpiry', 'تاريخ الانتهاء غير صحيح. الصيغة: MM / YY');
        isValid = false;
    } else {
        const [month, year] = cardExpiry.split('/').map(s => parseInt(s.trim()));
        const now = new Date();
        const currentYear = now.getFullYear() % 100;
        const currentMonth = now.getMonth() + 1;

        if (month < 1 || month > 12) {
            showError('cardExpiry', 'الشهر يجب أن يكون بين 1 و 12');
            isValid = false;
        } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
            showError('cardExpiry', 'البطاقة منتهية الصلاحية');
            isValid = false;
        }
    }

    // Validate CVC
    if (!cardCvc || cardCvc.length < 3 || cardCvc.length > 4) {
        showError('cardCvc', 'CVC يجب أن يكون 3 أو 4 أرقام');
        isValid = false;
    }

    return isValid;
}

function luhnCheck(cardNumber) {
    let sum = 0;
    let isEven = false;
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i]);
        if (isEven) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
        isEven = !isEven;
    }
    return sum % 10 === 0;
}

function processPayment() {
    if (cart.length === 0) {
        openAlertModal('السلة فارغة', 'الرجاء إضافة كورس أو خدمة إلى السلة قبل الدفع', 'warning');
        return;
    }

    if (!validateCardData()) {
        openAlertModal('بيانات غير صحيحة', 'يرجى تصحيح الأخطاء المحددة في النموذج', 'error');
        return;
    }

    // Show processing
    showToast('جاري التحقق من بيانات البطاقة...');

    // Simulate API call to backend
    setTimeout(() => {
        // Simulate sending data to Google Sheets via Python backend
        sendPaymentToBackend()
            .then(() => {
                showToast('تم الدفع بنجاح! تم إرسال التفاصيل لبريدك');
                cart = [];
                updateCartUI();
                setTimeout(() => closePaymentModal(), 1500);
            })
            .catch(() => {
                openAlertModal('فشل الدفع', 'حدث خطأ أثناء معالجة الدفع. يرجى المحاولة مرة أخرى.', 'error');
            });
    }, 2000);
}

function processPayPalPayment() {
    if (cart.length === 0) {
        openAlertModal('السلة فارغة', 'الرجاء إضافة كورس أو خدمة إلى السلة قبل الدفع', 'warning');
        return;
    }
    showToast('جاري التحويل إلى PayPal...');
    setTimeout(() => {
        showToast('تم الدفع عبر PayPal بنجاح!');
        cart = [];
        updateCartUI();
        setTimeout(() => closePaymentModal(), 1500);
    }, 2000);
}

function processFawryPayment() {
    if (cart.length === 0) {
        openAlertModal('السلة فارغة', 'الرجاء إضافة كورس أو خدمة إلى السلة قبل الدفع', 'warning');
        return;
    }
    showToast('جاري إنشاء كود الدفع...');
    setTimeout(() => {
        openAlertModal('كود الدفع', 'كود الدفع: 12345 | يرجى الدفع من أي منفذ Fawry خلال 24 ساعة', 'success');
    }, 1500);
}

function simulatePayment() {
    showToast('جاري معالجة الدفع...');
    setTimeout(() => {
        showToast('تم الدفع بنجاح! تم إرسال التفاصيل لبريدك');
    }, 2000);
}

// ===== CERTIFICATES =====
function renderCertificates() {
    const container = document.getElementById('certificateList');
    const myCourses = coursesData.filter(c => c.progress > 0);

    if (myCourses.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:40px;">
                <i class="fas fa-certificate" style="font-size:3rem;color:var(--text-muted);margin-bottom:16px;"></i>
                <p style="color:var(--text-light);">لم تسجل في أي كورس بعد. ابدأ رحلتك التعليمية الآن!</p>
                <button class="btn btn-primary" style="margin-top:16px;" onclick="closeCertificateModal(); document.getElementById('courses').scrollIntoView({behavior:'smooth'})">
                    تصفح الكورسات
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = myCourses.map(course => {
        const progressPercent = Math.round((course.completedLessons / course.lessons) * 100);
        const isComplete = progressPercent >= 90;
        const isFullyComplete = progressPercent === 100;

        return `
            <div class="certificate-item ${!isComplete ? 'locked' : ''}">
                <div class="cert-icon ${isComplete ? 'gold' : 'silver'}">
                    <i class="fas ${isComplete ? 'fa-award' : 'fa-lock'}"></i>
                </div>
                <div class="cert-info">
                    <h4>${course.title}</h4>
                    <p>${course.instructor} • ${course.categoryName}</p>
                    <div class="cert-progress">
                        <div class="cert-progress-fill ${isComplete ? 'complete' : 'incomplete'}" style="width: ${progressPercent}%"></div>
                    </div>
                </div>
                <div style="text-align:center;">
                    <div class="cert-status ${isComplete ? 'complete' : 'incomplete'}">
                        ${isFullyComplete ? 'مكتمل ✓' : progressPercent + '%'}
                    </div>
                    ${isComplete ? `
                        <button class="btn btn-primary" style="margin-top:8px;padding:6px 16px;font-size:0.8rem;" 
                            onclick="previewCertificate(${course.id})">
                            <i class="fas fa-eye"></i> عرض
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function requestCertificate(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const progressPercent = Math.round((course.completedLessons / course.lessons) * 100);

    if (progressPercent < 90) {
        openAlertModal('غير مؤهل', `يجب إكمال 90% من الكورس على الأقل. تقدمك الحالي: ${progressPercent}%`, 'warning');
        return;
    }

    if (progressPercent < 100) {
        openAlertModal('تقدم جيد', `تقدمك ${progressPercent}%. أكمل 100% للحصول على الشهادة!`, 'info');
        return;
    }

    previewCertificate(courseId);
}

function previewCertificate(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const container = document.getElementById('certificatePreviewContainer');
    const today = new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
    const userName = currentUser ? currentUser.name : 'محمد أحمد';

    container.innerHTML = `
        <div class="certificate-preview">
            <div class="cert-border">
                <div class="cert-header">
                    <i class="fas fa-award"></i>
                    <h2>شهادة إجتياز</h2>
                </div>
                <div class="cert-body">
                    <p>تُمنح هذه الشهادة إلى</p>
                    <h3>${userName}</h3>
                    <p>لإكماله بنجاح كورس</p>
                    <div class="cert-course">${course.title}</div>
                    <div class="cert-date">بتاريخ: ${today}</div>
                </div>
                <div class="cert-footer">
                    <div class="cert-signature">
                        <div class="sig-line"></div>
                        <p>د. أحمد خالد<br>مدير المنصة</p>
                    </div>
                    <div class="cert-seal">
                        <i class="fas fa-check"></i>
                    </div>
                    <div class="cert-signature">
                        <div class="sig-line"></div>
                        <p>${course.instructor}<br>المحاضر</p>
                    </div>
                </div>
            </div>
            <div class="cert-actions">
                <button class="btn btn-primary" onclick="downloadCertificate(${courseId})">
                    <i class="fas fa-download"></i> تحميل الشهادة
                </button>
                <button class="btn btn-outline" onclick="shareCertificate(${courseId})">
                    <i class="fas fa-share-alt"></i> مشاركة
                </button>
            </div>
        </div>
    `;

    openCertificatePreviewModal();
}

function downloadCertificate(courseId) {
    showToast('جاري تحضير الشهادة للتحميل...');
    setTimeout(() => {
        showToast('تم تحميل الشهادة بنجاح!');
    }, 2000);
}

function shareCertificate(courseId) {
    showToast('تم نسخ رابط الشهادة!');
}

// ===== USER AUTH =====
function loginUser() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        openAlertModal('بيانات ناقصة', 'الرجاء إدخال البريد الإلكتروني وكلمة المرور', 'warning');
        return;
    }

    showToast('جاري تسجيل الدخول...');
    setTimeout(() => {
        currentUser = { name: 'محمد أحمد', email: email };
        localStorage.setItem('ta3allam_user', JSON.stringify(currentUser));
        closeLoginModal();
        showToast('تم تسجيل الدخول بنجاح!');
        updateUIForUser();
    }, 1500);
}

function registerUser() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    if (!name || !email || !password) {
        openAlertModal('بيانات ناقصة', 'الرجاء ملء جميع الحقول', 'warning');
        return;
    }

    if (password.length < 6) {
        openAlertModal('كلمة مرور ضعيفة', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'warning');
        return;
    }

    showToast('جاري إنشاء الحساب...');
    setTimeout(() => {
        currentUser = { name: name, email: email };
        localStorage.setItem('ta3allam_user', JSON.stringify(currentUser));
        closeRegisterModal();
        showToast('تم إنشاء الحساب بنجاح!');
        updateUIForUser();
    }, 1500);
}

function updateUIForUser() {
    // Update UI elements based on logged in user
}

function loadUserData() {
    const saved = localStorage.getItem('ta3allam_user');
    if (saved) {
        currentUser = JSON.parse(saved);
    }
}

// ===== SEARCH =====
function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!query) return;

    const courseCards = document.querySelectorAll('.course-card');
    let found = false;

    courseCards.forEach(card => {
        const title = card.querySelector('.course-title').textContent.toLowerCase();
        const category = card.querySelector('.course-category').textContent.toLowerCase();

        if (title.includes(query) || category.includes(query)) {
            card.style.display = 'block';
            card.style.opacity = '1';
            found = true;
        } else {
            card.style.display = 'none';
        }
    });

    if (found) {
        document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
        showToast(`تم العثور على نتائج لـ "${query}"`);
    } else {
        openAlertModal('لا توجد نتائج', `لم يتم العثور على كورسات مطابقة لـ "${query}"`, 'info');
    }
}

// ===== COURSE TABS =====
function switchTab(btn, category) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const cards = document.querySelectorAll('.course-card');
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => card.style.opacity = '1', 10);
        } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
        }
    });
}

function filterCourses(category) {
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        if (tab.textContent.includes(getCategoryName(category))) {
            tab.click();
        }
    });
}

function getCategoryName(cat) {
    const names = { programming: 'برمجة', design: 'تصميم', marketing: 'تسويق', business: 'أعمال', language: 'لغات', photo: 'تصوير' };
    return names[cat] || 'الكل';
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    toastMsg.textContent = msg;
    toast.className = type === 'error' ? 'error' : type === 'warning' ? 'warning' : '';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
    }, 3000);
}

// ===== BACKEND INTEGRATION =====
async function sendPaymentToBackend() {
    // This function sends payment data to the Python backend
    // which then saves it to Google Sheets
    const paymentData = {
        items: cart.map(item => ({
            id: item.id,
            title: item.title,
            type: item.type,
            price: item.price
        })),
        total: cart.reduce((sum, item) => sum + item.price, 0),
        timestamp: new Date().toISOString(),
        user: currentUser ? currentUser.email : 'guest'
    };

    try {
        const response = await fetch('/api/payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(paymentData)
        });
        return response.ok;
    } catch (e) {
        console.log('Backend not available, using local storage fallback');
        // Fallback: save to localStorage
        const payments = JSON.parse(localStorage.getItem('ta3allam_payments') || '[]');
        payments.push(paymentData);
        localStorage.setItem('ta3allam_payments', JSON.stringify(payments));
        return true;
    }
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePaymentModal();
        closeMobileMenu();
        closeLoginModal();
        closeRegisterModal();
        closeCertificateModal();
        closeCertificatePreviewModal();
        closeAlertModal();
    }
});

// Close modal on overlay click
document.getElementById('paymentModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('paymentModal')) closePaymentModal();
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});