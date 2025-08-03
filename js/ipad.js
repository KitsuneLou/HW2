function ipad() {
  const row1 = document.querySelector('#ipad-products-row-1');
  const row2 = document.querySelector('#ipad-products-row-2');
  const cardTemplate = document.querySelector('#ipad-product-card-template');

  function fetchIpadProducts() {
    fetch('/hw2/public/api/products/ipad')
      .then(onResponse)
      .then(onJson);
  }

  function onResponse(response) {
    return response.json();
  }

  function onJson(response) {
    if (response.status !== 'success') return;
    const products = response.data;

    function createCard(product) {
      const clone = cardTemplate.content.firstElementChild.cloneNode(true);
      clone.setAttribute('data-product-id', product.id);
      clone.querySelector('.product-image').style.backgroundImage = `url('${product.image_url}')`;
      clone.querySelector('.product-title-ipad').textContent = product.name;
      clone.querySelector('.product-price').textContent = `From $${product.price}`;
      const buyBtn = clone.querySelector('.buy-button');

      function addToCartHandler(event) {
        event.stopPropagation();
        setCartItem(product.id, 1);
      }
      buyBtn.onclick = addToCartHandler;

      function showOverlay(event) {
        if (event.target.classList.contains('buy-button')) return;
        window.showProductOverlay({
          name: product.name,
          image: product.image_url,
          description: 'Powerful and versatile',
          price: `From $${product.price}`,
          specs: getProductSpecs(product.name)
        });
      }
      clone.addEventListener('click', showOverlay);
      return clone;
    }

    // PRIMA RIGA
    row1.innerHTML = '';
    for (let i = 0; i < 4 && i < products.length; i++) {
      row1.appendChild(createCard(products[i]));
    }
    // SECONDA RIGA
    row2.innerHTML = '';
    for (let i = 4; i < products.length; i++) {
      row2.appendChild(createCard(products[i]));
    }
  }

  fetchIpadProducts();

    // SPECIFICHE PRODOTTI
  function getProductSpecs(productName) {
    const specsMap = {
      'iPad Pro': {
        Chip: 'M2',
        Display: '12.9" or 11" Liquid Retina XDR',
        Memory: '8GB - 16GB',
        Storage: '128GB - 2TB'
      },
      'iPad Air': {
        Chip: 'M1',
        Display: '10.9" Liquid Retina',
        Memory: '8GB',
        Storage: '64GB - 256GB'
      },
      'iPad': {
        Chip: 'A14 Bionic',
        Display: '10.9" Liquid Retina',
        Memory: '4GB',
        Storage: '64GB - 256GB'
      },
      'iPad Mini': {
        Chip: 'A15 Bionic',
        Display: '8.3" Liquid Retina',
        Memory: '4GB',
        Storage: '64GB - 256GB'
      },
      'Apple Pencil Pro': {
        Compatibility: 'iPad Pro, iPad Air',
        Features: 'Hover detection, Wireless charging',
        Battery: 'Up to 12 hours',
        Connection: 'USB-C, Wireless'
      },
      'Apple Pencil (USB-C)': {
        Compatibility: 'All iPad models with USB-C',
        Features: 'Precision tip, Tilt sensitivity',
        Battery: 'Up to 10 hours',
        Connection: 'USB-C'
      },
      'Magic Keyboard': {
        Compatibility: 'iPad Pro, iPad Air',
        Features: 'Backlit keys, Trackpad',
        Connection: 'Smart Connector',
        Design: 'Floating cantilever design'
      },
      'Smart Folio for iPad': {
        Compatibility: 'All iPad models',
        Protection: 'Front and back protection',
        Features: 'Auto wake/sleep',
        Material: 'Polyurethane'
      }
    };
    return specsMap[productName];
  }
}

document.addEventListener('DOMContentLoaded', ipad);