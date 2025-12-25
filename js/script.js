document.addEventListener('DOMContentLoaded', () => {
    // Splash Screen
    const splash = document.getElementById('splash-screen');
    setTimeout(() => {
        splash.classList.add('fade-out');
        setTimeout(() => {
            splash.style.display = 'none';
        }, 500);
    }, 2500);

    // Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Hero Text Scroll Effect
    const charuka = document.querySelector('.hero-charuka');
    const weerasinghe = document.querySelector('.hero-weerasinghe');

    window.addEventListener('scroll', () => {
        const scrollValue = window.scrollY;

        // Move Charuka to left
        charuka.style.transform = `translateX(-${scrollValue * 1.5}px)`;

        // Move Weerasinghe to right
        weerasinghe.style.transform = `translateX(${scrollValue * 1.5}px)`;
    });
    // Video Thumbnail Click Handler
    const videoThumbnails = document.querySelectorAll('.video-thumbnail');

    videoThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function () {
            const videoId = this.getAttribute('data-video-id');
            const iframe = document.createElement('iframe');

            iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?autoplay=1`);
            iframe.setAttribute('title', 'YouTube video player');
            iframe.setAttribute('frameborder', '0');
            iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
            iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            iframe.setAttribute('allowfullscreen', '');

            // Remove the play button and image
            this.innerHTML = '';
            this.appendChild(iframe);

            // Allow re-clicking isn't necessary as iframe takes over events, 
            // but we remove the pointer cursor to indicate it's active
            this.style.cursor = 'default';
        });
    });
});
