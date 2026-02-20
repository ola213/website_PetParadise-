document.addEventListener('DOMContentLoaded', function () {
    // Initialize Theme Toggle Logic
    const themeIcons = document.querySelectorAll('.theme');
    themeIcons.forEach(icon => {
        icon.onclick = function () {
            document.body.classList.toggle('dark');

            // Update all theme icons
            document.querySelectorAll('.theme').forEach(i => {
                if (document.body.classList.contains('dark')) {
                    i.classList.remove('fa-moon');
                    i.classList.add('fa-sun');
                } else {
                    i.classList.remove('fa-sun');
                    i.classList.add('fa-moon');
                }
            });
        };
    });

    // Create Mobile Menu
    createMobileMenu();
});

function createMobileMenu() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    // Avoid duplicate creation
    if (nav.querySelector('.mobile-group')) return;

    const mobileGroup = document.createElement('div');
    mobileGroup.className = "mobile-group flex items-center gap-4 lg:hidden";

    const iconBar = document.createElement('div');
    iconBar.className = 'icon-bar flex gap-3';

    // 1. Theme Toggle for Mobile
    const themeIcon = document.querySelector('.theme');
    if (themeIcon) {
        const themeBtn = themeIcon.cloneNode(true);
        themeBtn.onclick = function () {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');

            document.querySelectorAll('.theme').forEach(i => {
                if (isDark) {
                    i.classList.remove('fa-moon');
                    i.classList.add('fa-sun');
                } else {
                    i.classList.remove('fa-sun');
                    i.classList.add('fa-moon');
                }
            });
        }
        iconBar.appendChild(themeBtn);
    }

    // 2. User Icon
    const userIcon = document.querySelector('.user-icon') || document.querySelector('a[href*="login"]');
    if (userIcon) {
        // If it's a link, clone it. If it's an icon inside a link, find the link.
        const userLink = userIcon.closest('a') || userIcon;
        iconBar.appendChild(userLink.cloneNode(true));
    }

    // 3. Heart Icon
    const heartIcon = document.querySelector('.fa-heart');
    if (heartIcon) {
        const heartLink = heartIcon.closest('a');
        if (heartLink) {
            iconBar.appendChild(heartLink.cloneNode(true));
        } else {
            // Create link if not exists
            const link = document.createElement('a');
            link.href = 'favorite.html';
            link.appendChild(heartIcon.cloneNode(true));
            iconBar.appendChild(link);
        }
    }

    // 4. Hamburger Button
    const hamburgerMenu = document.createElement('div');
    hamburgerMenu.className = 'hamburger-menu ml-4';
    hamburgerMenu.innerHTML = `
        <button class="hamburger-btn text-2xl text-stone-800 dark:text-stone-200 focus:outline-none">
            <i class="fa-solid fa-bars"></i>
        </button>
    `;

    mobileGroup.appendChild(iconBar);
    mobileGroup.appendChild(hamburgerMenu);
    nav.appendChild(mobileGroup);

    // Sidebar Logic
    const hamburgerBtn = mobileGroup.querySelector('.hamburger-btn');
    const links = document.querySelector('.links');

    if (hamburgerBtn && links) {
        // Tailwind classes for sidebar
        links.classList.add('fixed', 'top-0', 'right-0', 'h-full', 'w-64', 'bg-white', 'dark:bg-stone-900', 'shadow-2xl', 'z-50', 'transform', 'transition-transform', 'duration-300', 'ease-in-out', 'translate-x-full', 'flex', 'flex-col', 'pt-20', 'pl-6', 'gap-6');

        hamburgerBtn.onclick = function () {
            const isClosed = links.classList.contains('translate-x-full');
            if (isClosed) {
                links.classList.remove('translate-x-full');
                links.classList.add('translate-x-0');
                this.innerHTML = '<i class="fa-solid fa-times"></i>';
            } else {
                links.classList.add('translate-x-full');
                links.classList.remove('translate-x-0');
                this.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
        };

        // Close menu when clicking outside (on a potential overlay) or on links
        // But for now simplest is just the toggle button.
    }
}

// Reset menu on resize
window.addEventListener('resize', function () {
    if (window.innerWidth >= 1024) {
        const links = document.querySelector('.links');
        if (links) {
            // We rely on Tailwind's lg: classes in HTML to override these if needed, 
            // OR we simply reset the classes interfering with desktop view.
            // But since 'fixed' etc are added by JS, they persist.
            // We should remove them on desktop.
            links.classList.remove('fixed', 'top-0', 'right-0', 'h-full', 'w-64', 'bg-white', 'dark:bg-stone-900', 'shadow-2xl', 'z-50', 'transform', 'transition-transform', 'duration-300', 'ease-in-out', 'translate-x-full', 'flex', 'flex-col', 'pt-20', 'pl-6');

            // Add back default desktop classes if they were removed (they weren't, just added to)
            // But 'links' usually needs to be visible.
            // If we remove 'translate-x-full', safe.
            links.classList.remove('translate-x-full');
            links.classList.remove('translate-x-0');

            const btn = document.querySelector('.hamburger-btn');
            if (btn) btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
    } else {
        // Re-add classes if we scaled down? 
        // Better: check if we are mobile and classes are missing.
        const links = document.querySelector('.links');
        if (links && !links.classList.contains('fixed')) {
            links.classList.add('fixed', 'top-0', 'right-0', 'h-full', 'w-64', 'bg-white', 'dark:bg-stone-900', 'shadow-2xl', 'z-50', 'transform', 'transition-transform', 'duration-300', 'ease-in-out', 'translate-x-full', 'flex', 'flex-col', 'pt-20', 'pl-6', 'gap-6');
        }
    }
});
