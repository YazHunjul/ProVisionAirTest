document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in class when page loads
    document.body.classList.add('fade-in');

    // Intercept link clicks
    const links = document.querySelectorAll('a');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Only intercept internal links that are not anchors on the same page
            if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:') && link.target !== '_blank') {
                e.preventDefault();

                // Add fade-out class
                document.body.classList.remove('fade-in');
                document.body.classList.add('fade-out');

                // Wait for animation to finish before navigating
                setTimeout(() => {
                    window.location.href = href;
                }, 500); // Match this with CSS transition duration
            }
        });
    });
});
