// function clickHer(){
//     var tabBar= document.getElementById("child-2-p-tab-bar");
//     var parentTabBar= document.getElementById("parent-bar-1");
//     var i= document.getElementById("arrow");
    // var num=1;
//     if(tabBar.offsetHeight>65 || parentTabBar >200 ){
//             i.style.transform = "rotate(180deg)";
//             i.style.marginTop="10px";
//             tabBar.style.height = "0px";
//             parentTabBar.style.height = "50px";
            
//     }
//     else{
//         i.style.transform = "rotate(0deg)";
//         tabBar.style.height = "150px";
//         i.style.marginTop="10px";
//         parentTabBar.style.height = "220px";
//     }
// }
// function clickTo(){
//     var tabBar2= document.getElementById("child-2-p-tab-bar");
//     var parentTabBar2= document.getElementById("parent-bar-2");
    // var i= document.getElementById("arrow");
    // var num=1;
    // if(tabBar2.offsetHeight>65 || parentTabBar2 >200 ){
            // i.style.transform = "rotate(180deg)";
            // i.style.marginTop="10px";
    //         tabBar2.style.height = "0px";
    //         parentTabBar2.style.height = "50px";
    //         parentTabBar2.style.height = "50px";
    // }
    // else{
        // i.style.transform = "rotate(0deg)";
        // tabBar2.style.height = "150px";
        // i.style.marginTop="10px";
//         parentTabBar2.style.height = "220px";
//     }
// }
// function clickOn(){
//     var tabBar3= document.getElementById("child-3-p-tab-bar");
//     var parentTabBar3= document.getElementById("parent-bar-3");
//     var i= document.getElementById("arrow");
    // var num=1;
//     if(tabBar3.offsetHeight>65 || parentTabBar3 >200 ){
//             i.style.transform = "rotate(180deg)";
//             i.style.marginTop="10px";
//             tabBar3.style.height = "0px";
//             parentTabBar3.style.height = "50px";
//     }
//     else{
//         i.style.transform = "rotate(0deg)";
//         tabBar3.style.height = "150px";
//         i.style.marginTop="10px";
//         parentTabBar3.style.height = "220px";
//     }
// }


// Collapse functionality
const collapseArrows = {
    first: document.getElementById("arrow"),
    second: document.getElementById("arrow-2"),
    third: document.getElementById("arrow-3")
};

const collapseDivs = {
    first: document.querySelector(".child-1-tab-bar"),
    second: document.querySelector(".child-2-2-tab-bar"),
    third: document.querySelector(".child-3-tab-bar")
};

// Initialize first collapse state
collapseArrows.first.style.transform = "rotate(180deg)";
collapseDivs.first.style.height = "220px";

function toggleCollapse(elemDIV, elemID) {
    const elemI = document.getElementById(elemID);
    const elemD = document.querySelector(`.${elemDIV}`);
    
    if (elemD.offsetHeight < 65) {
        elemI.style.transform = "rotate(180deg)";
        elemD.style.height = "200px";
    } else {
        elemI.style.transform = "rotate(0deg)";
        elemD.style.height = "60px";
    }

    // Reset other sections
    Object.keys(collapseArrows).forEach(key => {
        if (collapseArrows[key] !== elemI) {
            collapseArrows[key].style.transform = "rotate(0deg)";
            collapseDivs[key].style.height = "50px";
        }
    });
}

// Carousel functionality
const carousel1 = {
    curr: document.getElementById("s5_curr"),
    prev: document.getElementById("s5_prev"),
    next: document.getElementById("s5_next")
};

const carousel2 = {
    curr: document.getElementById("s5_curr2"),
    prev: document.getElementById("s5_prev2"),
    next: document.getElementById("s5_next2")
};

function rotateCarousel(carousel, direction) {
    const { curr, prev, next } = carousel;
    curr.style.display = "none";
    
    if (direction === 'forward') {
        next.style.display = "flex";
        carousel.curr = next;
        carousel.next = prev;
        carousel.prev = curr;
    } else {
        prev.style.display = "flex";
        carousel.curr = prev;
        carousel.prev = next;
        carousel.next = curr;
    }
}

// Header scroll effect
const header = document.getElementById("s1_Header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        header.style.backgroundColor = "#000000d7";
        header.style.color = "#f05353b0";
    } else {
        header.style.backgroundColor = "transparent";
        header.style.color = "#000";
    }
});

// Scroll to top button
const scrollTopBtn = document.getElementById("Arrow");
window.onscroll = function() {
    // Show/hide scroll to top button
    scrollTopBtn.style.display = window.scrollY > 150 ? "block" : "none";

    // Section visibility based on scroll position
    const sections = {
        section2: { start: 233, end: 1431 },
        section3: { start: 896, end: 1986 },
        section4: { start: 1583, end: 2811 },
        section5: { start: 2318, end: 3617 },
        section6: { start: 3177, end: 4535 },
        section7: { start: 4101, end: 5910 },
        section8: { start: 5496, end: 6632 },
        section9: { start: 6144, end: 7239 },
        section10: { start: 6791, end: 7509 },
        section11: { start: 7039, end: 8055 }
    };

    Object.entries(sections).forEach(([sectionId, range]) => {
        const section = document.querySelector(`.${sectionId}`) || document.getElementById(sectionId);
        if (section) {
            section.style.opacity = (window.scrollY > range.start && window.scrollY < range.end) ? "1" : "0";
        }
    });
};

scrollTopBtn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

// Utility functions
const utils = {
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    fadeIn(element, duration = 300) {
        element.style.opacity = 0;
        element.style.display = 'block';
        let start = null;
        
        function animate(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            element.style.opacity = Math.min(progress / duration, 1);
            if (progress < duration) {
                window.requestAnimationFrame(animate);
            }
        }
        window.requestAnimationFrame(animate);
    },

    fadeOut(element, duration = 300) {
        let start = null;
        
        function animate(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            element.style.opacity = 1 - Math.min(progress / duration, 1);
            if (progress < duration) {
                window.requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
            }
        }
        window.requestAnimationFrame(animate);
    }
};

// Loading state management
const loadingManager = {
    loadingElement: document.createElement('div'),
    
    init() {
        this.loadingElement.className = 'loading-overlay';
        this.loadingElement.innerHTML = `
            <div class="loading-spinner"></div>
            <div class="loading-text">Loading...</div>
        `;
        document.body.appendChild(this.loadingElement);
    },

    show() {
        this.loadingElement.style.display = 'flex';
        utils.fadeIn(this.loadingElement);
    },

    hide() {
        utils.fadeOut(this.loadingElement);
    }
};

// Enhanced scroll animations
const scrollAnimations = {
    init() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        animatedElements.forEach(element => observer.observe(element));
    }
};

// Enhanced carousel with touch support
class EnhancedCarousel {
    constructor(element, options = {}) {
        this.element = element;
        this.options = {
            autoplay: options.autoplay || false,
            interval: options.interval || 5000,
            touchEnabled: options.touchEnabled || true
        };
        
        this.currentIndex = 0;
        this.slides = Array.from(element.querySelectorAll('.carousel-slide'));
        this.totalSlides = this.slides.length;
        
        this.init();
    }

    init() {
        if (this.options.touchEnabled) {
            this.addTouchSupport();
        }
        
        if (this.options.autoplay) {
            this.startAutoplay();
        }
    }

    addTouchSupport() {
        let startX, endX;
        
        this.element.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        this.element.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
        });
    }

    handleSwipe(startX, endX) {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.next();
            } else {
                this.previous();
            }
        }
    }

    startAutoplay() {
        this.autoplayInterval = setInterval(() => {
            this.next();
        }, this.options.interval);
    }

    stopAutoplay() {
        clearInterval(this.autoplayInterval);
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
        this.updateSlides();
    }

    previous() {
        this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlides();
    }

    updateSlides() {
        this.slides.forEach((slide, index) => {
            slide.style.transform = `translateX(${100 * (index - this.currentIndex)}%)`;
        });
    }
}

// Initialize enhanced features
document.addEventListener('DOMContentLoaded', () => {
    // Initialize loading manager
    loadingManager.init();

    // Initialize scroll animations
    scrollAnimations.init();

    // Initialize enhanced carousels
    const carousels = document.querySelectorAll('.enhanced-carousel');
    carousels.forEach(carousel => {
        new EnhancedCarousel(carousel, {
            autoplay: true,
            interval: 5000,
            touchEnabled: true
        });
    });

    // Add smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add responsive navigation
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
});

// Add CSS for new features
const style = document.createElement('style');
style.textContent = `
    .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 9999;
    }

    .loading-spinner {
        width: 50px;
        height: 50px;
        border: 5px solid #f3f3f3;
        border-top: 5px solid #3498db;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    .loading-text {
        color: white;
        margin-top: 10px;
        font-size: 18px;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .animate-on-scroll {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }

    .animate-on-scroll.animated {
        opacity: 1;
        transform: translateY(0);
    }

    .enhanced-carousel {
        position: relative;
        overflow: hidden;
        touch-action: pan-y pinch-zoom;
    }

    .carousel-slide {
        position: absolute;
        width: 100%;
        height: 100%;
        transition: transform 0.5s ease-in-out;
    }

    .nav-toggle {
        display: none;
    }

    @media (max-width: 768px) {
        .nav-toggle {
            display: block;
            cursor: pointer;
        }

        .nav-menu {
            display: none;
        }

        .nav-menu.active {
            display: block;
        }
    }
`;
document.head.appendChild(style);

