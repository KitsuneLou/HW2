function showProductOverlay(product) {
    // Crea backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'overlay-backdrop';
    document.body.appendChild(backdrop);

    // Clona e mostra il template
    const template = document.querySelector('#product-overlay-template');
    if (!template) return;
    const fragment = template.content.cloneNode(true);
    document.body.appendChild(fragment);
    const overlay = document.body.querySelector('.overlay-content:last-of-type');

    // INSERIMENTO DATI PRODOTTO
    if (overlay) {
        const img = overlay.querySelector('img');
        if (img) {
            img.src = product.image;
            img.alt = product.name;
        }

        const nameElement = overlay.querySelector('h2');
        if (nameElement) nameElement.textContent = product.name;

        const descriptionElement = overlay.querySelector('.product-description');
        if (descriptionElement) descriptionElement.textContent = product.description;

        const priceElement = overlay.querySelector('.product-price');
        if (priceElement) priceElement.textContent = product.price;

        const specsContainer = overlay.querySelector('.specs-container');
        if (specsContainer && product.specs) {
            specsContainer.innerHTML = '';
            
            for (const specName in product.specs) {
                const row = document.createElement('div');
                row.className = 'specs-row';

                const label = document.createElement('div');
                label.className = 'spec-label';
                label.textContent = specName;

                const value = document.createElement('div');
                value.className = 'spec-value';
                value.textContent = product.specs[specName];
                
                row.appendChild(label);
                row.appendChild(value);
                specsContainer.appendChild(row);
            }
        }
        // Chiudi overlay
        const close = function() { backdrop.remove(); overlay.remove(); };
        overlay.querySelector('.close-overlay').addEventListener('click', close);
        backdrop.addEventListener('click', close);
        overlay.addEventListener('click', function(e) { e.stopPropagation(); });
    }
}

// Esponi globalmente
window.showProductOverlay = showProductOverlay;
