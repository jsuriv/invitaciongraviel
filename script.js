document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 3D Tilt Card Effect for Hero
    const card = document.getElementById("invite-card");
    if (card && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 45;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 45;
            
            // Only apply effect if we are near the top of the page
            if (window.scrollY < window.innerHeight) {
                card.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            }
        });

        document.addEventListener("mouseleave", () => {
            card.style.transition = "transform 0.5s ease";
            card.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
        });

        document.addEventListener("mouseenter", () => {
            card.style.transition = "none";
        });
    }

    // Smooth Scrolling for RSVP button
    const rsvpScrollBtn = document.getElementById('scroll-rsvp-btn');
    if (rsvpScrollBtn) {
        rsvpScrollBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById('rsvp');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Intersection Observer for fade-in animations
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Gallery horizontal mamalón 3D scroll effect
    const galleryTrack = document.querySelector('.gallery-track');
    const galleryHint = document.querySelector('.gallery-hint');
    const cards = document.querySelectorAll('.gallery-card');
    
    if (galleryTrack && cards.length > 0) {
        if (galleryHint) {
            galleryTrack.addEventListener('scroll', () => {
                if (galleryTrack.scrollLeft > 20) {
                    galleryHint.style.opacity = '0';
                    galleryHint.style.transition = 'opacity 0.3s ease';
                }
            });
        }

        // Auto Scroll logic
        let scrollSpeed = 1.2; // px per frame
        let isHovered = false;
        let isDragging = false;
        let startX, scrollLeftPos;
        
        // Mouse drag logic
        galleryTrack.addEventListener('mousedown', (e) => {
            isHovered = true;
            isDragging = true;
            startX = e.pageX - galleryTrack.offsetLeft;
            scrollLeftPos = galleryTrack.scrollLeft;
        });
        galleryTrack.addEventListener('mouseleave', () => {
            isHovered = false;
            isDragging = false;
        });
        galleryTrack.addEventListener('mouseup', () => {
            isDragging = false;
        });
        galleryTrack.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - galleryTrack.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast
            galleryTrack.scrollLeft = scrollLeftPos - walk;
        });

        galleryTrack.addEventListener('mouseenter', () => isHovered = true);
        galleryTrack.addEventListener('touchstart', () => isHovered = true);
        galleryTrack.addEventListener('touchend', () => {
            setTimeout(() => isHovered = false, 1500);
        });

        function animateGallery() {
            // Apply 3D cover flow transformation
            const trackCenter = window.innerWidth / 2;

            cards.forEach(card => {
                const box = card.getBoundingClientRect();
                const cardCenter = box.left + box.width / 2;
                let distance = cardCenter - trackCenter;
                
                // Max limits for neatness
                const maxDistance = 600;
                if (distance > maxDistance) distance = maxDistance;
                if (distance < -maxDistance) distance = -maxDistance;

                const rotateY = distance * -0.05; // 3D rotation based on distance
                const scale = 1 - Math.abs(distance) * 0.0004; // Scale down distant cards
                const zIndex = Math.round(100 - Math.abs(distance)); // Bring center card forward

                card.style.transform = `perspective(1000px) rotateY(${rotateY}deg) scale(${scale})`;
                card.style.zIndex = zIndex;
            });

            // Auto advance
            if (!isHovered && !isDragging) {
                galleryTrack.scrollLeft += scrollSpeed;
                // Loop back to start smoothly inside the track
                if (galleryTrack.scrollLeft >= (galleryTrack.scrollWidth - window.innerWidth)) {
                    // Instantly snap to beginning to keep illusion if we had infinite cards.
                    // For now just loop visually
                    galleryTrack.scrollLeft = 0;
                }
            }
            requestAnimationFrame(animateGallery);
        }
        
        // Initial setup and start animation loop
        setTimeout(() => {
            requestAnimationFrame(animateGallery);
            // Auto scroll initially centers the first element slightly
            galleryTrack.scrollLeft = window.innerWidth / 4;
        }, 300);
    }
});
