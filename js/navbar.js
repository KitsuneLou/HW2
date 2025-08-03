function Navbar() {
    console.log('navbar.js caricato');

    // LOGO APPLE
    const appleLogo = document.querySelector('#icona_apple');
    if (appleLogo) {
        appleLogo.addEventListener('click', function () {
            window.location.href = '/hw2/public/';
        });
    }

    // NAVBAR
    const navItems = Array.from(document.querySelectorAll('.nav-item'));
    const navIcons = Array.from(document.querySelectorAll('.nav-icons .nav-item, .nav-icons .nav-icon'));
    const dropdownContainer = document.querySelector('.dropdown-container');
    const navbar = document.querySelector('.navbar');

    if (navItems.length && navIcons.length && dropdownContainer && navbar) {



    // FUNZIONI DROPDOWN //
    function createDropdownFunctions() {
        // STORE
        function createStoreDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Shop';

            const ul = document.createElement('ul');
            
            const items = [
                { text: 'Shop the latest', href: '#' },
                { text: 'Mac', href: '/hw2/public/mac' },
                { text: 'iPad', href: '/hw2/public/ipad' },
                { text: 'iPhone', href: '/hw2/public/iphone' },
                { text: 'Apple Watch', href: '#' },
                { text: 'Apple Vision Pro', href: '#' },
                { text: 'Accessories', href: '#' }
            ];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = item.href;
                a.textContent = item.text;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // MAC
        function createMacDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Shop Mac';

            const ul = document.createElement('ul');
            
            const items = ['Explore All Mac', 'MacBook Air', 'MacBook Pro', 'iMac', 'Mac Mini', 'Mac Studio', 'Mac Pro', 'Displays'];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = item;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // IPAD
        function createIpadDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore iPad';

            const ul = document.createElement('ul');
            
            const items = ['Explore All iPad', 'iPad Pro', 'iPad Air', 'iPad', 'iPad Mini', 'Apple Pencil', 'Keyboards'];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = item;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // IPHONE
        function createIphoneDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore iPhone';

            const ul = document.createElement('ul');
            
            const items = ['Explore All iPhone', 'iPhone 16 Pro', 'iPhone 16', 'iPhone 16e', 'iPhone 15'];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = item;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // WATCH
        function createWatchDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore Watch';

            const ul = document.createElement('ul');
            
            const items = ['Explore All Apple Watch', 'Apple Watch Series 10', 'Apple Watch Ultra 2', 'Apple Watch SE', 'Apple Watch Nike', 'Apple Watch Hermès'];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = item;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // VISION
        function createVisionDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore Vision';

            const ul = document.createElement('ul');
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#';
            a.textContent = 'Explore Apple Vision Pro';
            li.appendChild(a);
            ul.appendChild(li);

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // AIRPODS
        function createAirpodsDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore AirPods';

            const ul = document.createElement('ul');
            
            const items = ['Explore All AirPods', 'AirPods 4', 'AirPods Pro 2', 'AirPods Max'];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = item;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // TV
        function createTvDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore TV & Home';

            const ul = document.createElement('ul');
            
            const items = ['Explore All TV & Home', 'Apple TV', 'HomePod', 'Accessories'];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = item;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // ENTERTAINMENT
        function createEntertainmentDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore Entertainment';

            const ul = document.createElement('ul');
            
            const items = [
                { text: 'Apple Music', href: '/hw2/public/apple-music' },
                { text: 'Apple TV+', href: '#' },
                { text: 'Apple Arcade', href: '#' },
                { text: 'Apple Fitness+', href: '#' }
            ];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = item.href;
                a.textContent = item.text;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // ACCESSORIES
        function createAccessoriesDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Shop Accessories';

            const ul = document.createElement('ul');
            
            const items = ['Shop All Accessories', 'Mac', 'iPad', 'iPhone', 'Apple Watch', 'Apple Vision Pro', 'AirPods', 'TV & Home'];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = item;
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        // SUPPORT
        function createSupportDropdown() {
            const dropdownContent = document.createElement('div');
            dropdownContent.className = 'dropdown-content';

            const section = document.createElement('div');
            section.className = 'dropdown-section';

            const h3 = document.createElement('h3');
            h3.textContent = 'Explore Support';

            const ul = document.createElement('ul');
            
            const items = [
                { text: 'iPhone', href: '#' },
                { text: 'Mac', href: '#' },
                { text: 'iPad', href: '#' },
                { text: 'Watch', href: '#' },
                { text: 'Apple Vision Pro', href: '#' },
                { text: 'AirPods', href: '#' },
                { text: 'Music', href: '#' },
                { text: 'TV', href: '#' },
                { text: 'Products Reviews', href: '/hw2/public/recensioni', className: 'button-like' }
            ];

            for (const item of items) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = item.href;
                a.textContent = item.text;
                if (item.className) {
                    a.classList.add(item.className);
                }
                li.appendChild(a);
                ul.appendChild(li);
            }

            section.append(h3, ul);
            dropdownContent.appendChild(section);
            return dropdownContent;
        }

        return {
            store: createStoreDropdown,
            mac: createMacDropdown,
            ipad: createIpadDropdown,
            iphone: createIphoneDropdown,
            watch: createWatchDropdown,
            vision: createVisionDropdown,
            airpods: createAirpodsDropdown,
            tv: createTvDropdown,
            entertainment: createEntertainmentDropdown,
            accessories: createAccessoriesDropdown,
            support: createSupportDropdown,
        };
    }
    const dropdownFunctions = createDropdownFunctions();


    // GESTIONE DEI DROPDOWN 
    let dropdownTimeout;
    let currentDropdownItem = null;


    // SHOW DROPDOWN
    function showDropdown(item) {
        const dropdownType = item.dataset.dropdown;
        
        if (dropdownFunctions[dropdownType]) {
            clearTimeout(dropdownTimeout);
            currentDropdownItem = item;
            dropdownContainer.innerHTML = '';
            const dropdownContent = dropdownFunctions[dropdownType]();
            dropdownContainer.appendChild(dropdownContent);
            dropdownContainer.style.display = 'block';
        }
    }

    // HIDE DROPDOWN
    function hideDropdown() {
        dropdownTimeout = setTimeout(() => {
            if (!dropdownContainer.matches(':hover')) {
                dropdownContainer.style.display = 'none';
                currentDropdownItem = null;
            }
        }, 400);
    }
    // CLEAR DROPDOWN TIMEOUT
    function clearDropdownTimeout() {
        clearTimeout(dropdownTimeout);
    }

    //GESTIONE MOUSE ENTER/LEAVE
    function handleItemMouseEnter(item) {
        return () => {
            item.classList.add('nav-item-highlight');
            showDropdown(item);
        };
    }
    function handleItemMouseLeave(item) {
        return (e) => {
            item.classList.remove('nav-item-highlight');
            
            const relatedTarget = e.relatedTarget;
            if (!relatedTarget || !dropdownContainer.contains(relatedTarget)) {
                hideDropdown();
            }
        };
    }

    function handleDropdownMouseEnter() {
        clearDropdownTimeout();
    }

    function handleDropdownMouseLeave(event) {
        const relatedTarget = event.relatedTarget;
        if (!relatedTarget || !currentDropdownItem.contains(relatedTarget)) {
            hideDropdown();
        }
    }

    function setupDropdownEvents(item) {
        item.addEventListener('mouseenter', handleItemMouseEnter(item));
        item.addEventListener('mouseleave', handleItemMouseLeave(item));
    }

    // Configura eventi per tutti gli elementi
    for (const item of navItems) {
        setupDropdownEvents(item);
    }

    for (const item of navIcons) {
        setupDropdownEvents(item);
    }

    dropdownContainer.addEventListener('mouseenter', handleDropdownMouseEnter);
    dropdownContainer.addEventListener('mouseleave', handleDropdownMouseLeave);


    // MOBILE MENU
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileNavLinks = document.querySelector('.mobile-nav-links');
    const mobileDropdownContainer = document.querySelector('.mobile-dropdown-container');
    const backButton = document.querySelector('.back-button');

    // CREATE MOBILE NAV ITEMS
    function createMobileNavItems() {
        const navItemsHtml = Array.from(document.querySelectorAll('.nav-links .nav-item')).map(item => {
            const link = item.querySelector('a');
            return `<li class="nav-item" data-dropdown="${item.dataset.dropdown}">
                <a href="#">${link.textContent}</a>
            </li>`;
        }).join('');
        mobileNavLinks.innerHTML = navItemsHtml;
    }

    // APRE IL MENU MOBILE
    function openMobileMenu() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // CHIUDE IL MENU MOBILE
    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        mobileDropdownContainer.classList.remove('active');
        document.body.style.overflow = '';
    }

    // MOSTRA IL DROPDOWN MOBILE
    function showMobileDropdown(dropdownContent) {
        if (dropdownContent instanceof Node) {
            dropdownContent.style.backgroundColor = '#ffffff';
        }

        // TEMPLATE HTML
        const template = document.querySelector('#mobile-dropdown-template');
        const templateContent = template.content.cloneNode(true);
        mobileDropdownContainer.innerHTML = '';
        mobileDropdownContainer.appendChild(templateContent);

        const contentContainer = mobileDropdownContainer.querySelector('.mobile-dropdown-content');
        if (dropdownContent instanceof Node) {
            contentContainer.appendChild(dropdownContent);
        } else if (typeof dropdownContent === 'string') {
            contentContainer.innerHTML = dropdownContent;
        }

        mobileDropdownContainer.classList.add('active');
    }

    // GESTIONE CLIC SUI LINK MOBILE
    function handleMobileDropdownClick(event) {
        const navItem = event.target.closest('.nav-item');
        if (!navItem) return;

        const dropdownType = navItem.dataset.dropdown;
        if (!dropdownType || !dropdownFunctions[dropdownType]) return;

        event.preventDefault();
        const dropdownContent = dropdownFunctions[dropdownType]();
        showMobileDropdown(dropdownContent);
    }

    function goBack(event) {
        mobileDropdownContainer.classList.remove('active');
        mobileMenu.classList.add('active');
    }

    // CONFIGURAZIONE MOBILE MENU
    if (hamburgerMenu && mobileMenu && closeMenu && mobileNavLinks && mobileDropdownContainer) {
        createMobileNavItems();

        hamburgerMenu.addEventListener('click', openMobileMenu);
        closeMenu.addEventListener('click', closeMobileMenu);
        mobileNavLinks.addEventListener('click', handleMobileDropdownClick);

        window.goBack = goBack;
    }
    }
}

document.addEventListener('DOMContentLoaded', Navbar);