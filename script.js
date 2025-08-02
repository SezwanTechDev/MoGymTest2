// Elite MoGym JavaScript
$(document).ready(function() {
    'use strict';

    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000, 'easeInOutExpo');
        }
    });

    // Counter animation
    function animateCounters() {
        $('.stat-number[data-count]').each(function() {
            var $this = $(this);
            var countTo = $this.attr('data-count');
            
            $({ countNum: $this.text() }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }

    // Trigger counter animation when stats section is in view
    function checkCounters() {
        var statsSection = $('.stats-section');
        var windowTop = $(window).scrollTop();
        var windowBottom = windowTop + $(window).height();
        var elementTop = statsSection.offset().top;
        var elementBottom = elementTop + statsSection.height();

        if ((elementBottom >= windowTop) && (elementTop <= windowBottom) && !statsSection.hasClass('animated')) {
            statsSection.addClass('animated');
            animateCounters();
        }
    }

    // Hero stats counter animation
    function animateHeroStats() {
        $('.hero-stats .stat-number[data-count]').each(function() {
            var $this = $(this);
            var countTo = $this.attr('data-count');
            
            $({ countNum: 0 }).animate({
                countNum: countTo
            }, {
                duration: 2500,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }

    // Start hero stats animation after page load
    setTimeout(animateHeroStats, 1500);

    // Check counters on scroll
    $(window).scroll(checkCounters);

    // Back to top button
    var backToTop = $('#backToTop');
    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            backToTop.addClass('show');
        } else {
            backToTop.removeClass('show');
        }
    });

    backToTop.click(function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
        return false;
    });

    // Mobile menu close on link click
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });

    // Form submission
    $('.contact-form').on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        var formData = {
            name: $(this).find('input[type="text"]').val(),
            email: $(this).find('input[type="email"]').val(),
            subject: $(this).find('input[placeholder="Subject"]').val(),
            message: $(this).find('textarea').val()
        };

        // Validate form
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Show loading state
        var submitBtn = $(this).find('button[type="submit"]');
        var originalText = submitBtn.text();
        submitBtn.text('Sending...').prop('disabled', true);

        // Simulate form submission (replace with actual form handling)
        setTimeout(function() {
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            $('.contact-form')[0].reset();
            submitBtn.text(originalText).prop('disabled', false);
        }, 2000);
    });

    // Notification system
    function showNotification(message, type) {
        var notification = $('<div class="notification notification-' + type + '">' + message + '</div>');
        
        $('body').append(notification);
        
        setTimeout(function() {
            notification.addClass('show');
        }, 100);

        setTimeout(function() {
            notification.removeClass('show');
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 4000);
    }

    // Parallax effect for hero section
    $(window).scroll(function() {
        var scrolled = $(this).scrollTop();
        var parallax = $('.hero-background');
        var speed = scrolled * 0.5;
        
        parallax.css('transform', 'translateY(' + speed + 'px)');
    });

    // Image hover effects
    $('.team-card, .about-image-container').hover(
        function() {
            $(this).addClass('hovered');
        },
        function() {
            $(this).removeClass('hovered');
        }
    );

    // Play button click effect
    $('.play-button').click(function() {
        $(this).addClass('clicked');
        setTimeout(() => {
            $(this).removeClass('clicked');
        }, 300);
        
        // Here you would typically open a video modal or start video playback
        showNotification('Video feature coming soon!', 'info');
    });

    // Floating elements animation
    function createFloatingElements() {
        $('.floating-elements').each(function() {
            var container = $(this);
            
            for (let i = 0; i < 5; i++) {
                var element = $('<div class="floating-particle"></div>');
                element.css({
                    left: Math.random() * 100 + '%',
                    top: Math.random() * 100 + '%',
                    animationDelay: Math.random() * 5 + 's',
                    animationDuration: (Math.random() * 10 + 10) + 's'
                });
                container.append(element);
            }
        });
    }

    // Initialize floating elements
    createFloatingElements();

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Preloader
    $(window).on('load', function() {
        $('.loading').addClass('fade-out');
        setTimeout(function() {
            $('.loading').remove();
        }, 500);
    });

    // Custom cursor effect (optional enhancement)
    if (window.innerWidth > 768) {
        var cursor = $('<div class="custom-cursor"></div>');
        $('body').append(cursor);

        $(document).mousemove(function(e) {
            cursor.css({
                left: e.clientX,
                top: e.clientY
            });
        });

        $('a, button, .btn').hover(
            function() {
                cursor.addClass('cursor-hover');
            },
            function() {
                cursor.removeClass('cursor-hover');
            }
        );
    }

    // Navbar active link highlighting
    $(window).scroll(function() {
        var scrollPos = $(document).scrollTop();
        
        $('.navbar-nav .nav-link').each(function() {
            var currLink = $(this);
            var refElement = $(currLink.attr('href'));
            
            if (refElement.length && refElement.position().top - 100 <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
                $('.navbar-nav .nav-link').removeClass('active');
                currLink.addClass('active');
            }
        });
    });

    // Smooth reveal animations for sections
    function revealOnScroll() {
        var reveals = document.querySelectorAll('.reveal');
        
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = window.innerHeight;
            var elementTop = reveals[i].getBoundingClientRect().top;
            var elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', revealOnScroll);

    // Initialize tooltips (if using Bootstrap tooltips)
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Performance optimization: Throttle scroll events
    function throttle(func, wait, immediate) {
        var timeout;
        return function() {
            var context = this, args = arguments;
            var later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            var callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    // Apply throttling to scroll events
    $(window).scroll(throttle(function() {
        // Scroll-dependent functions here
    }, 16)); // ~60fps

    // Easter egg: Konami code
    var konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    var konamiIndex = 0;

    $(document).keydown(function(e) {
        if (e.keyCode === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Easter egg activated
                $('body').addClass('party-mode');
                showNotification('🎉 Party mode activated! Welcome to the elite club!', 'success');
                konamiIndex = 0;
                
                setTimeout(function() {
                    $('body').removeClass('party-mode');
                }, 5000);
            }
        } else {
            konamiIndex = 0;
        }
    });

    console.log('🏋️‍♂️ MoGym Elite Experience Loaded Successfully! 💪');
});

// Additional CSS for notifications and effects
$('<style>')
    .prop('type', 'text/css')
    .html(`
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 10px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-success {
            background: linear-gradient(135deg, #28a745, #20c997);
        }
        
        .notification-error {
            background: linear-gradient(135deg, #dc3545, #fd7e14);
        }
        
        .notification-info {
            background: linear-gradient(135deg, #17a2b8, #6f42c1);
        }
        
        .custom-cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            background: rgba(255, 107, 53, 0.8);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
            transform: translate(-50%, -50%);
        }
        
        .custom-cursor.cursor-hover {
            transform: translate(-50%, -50%) scale(1.5);
            background: rgba(255, 107, 53, 1);
        }
        
        .floating-particle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 107, 53, 0.3);
            border-radius: 50%;
            animation: floatParticle 15s linear infinite;
        }
        
        @keyframes floatParticle {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
        
        .party-mode {
            animation: partyColors 0.5s ease-in-out infinite alternate;
        }
        
        @keyframes partyColors {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
        
        .reveal {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.6s ease;
        }
        
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
        
        .play-button.clicked {
            transform: scale(0.9);
        }
    `)
    .appendTo('head');