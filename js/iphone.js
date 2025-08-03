function iphone() {
  const row1 = document.querySelector('#iphone-products-row-1');
  const row2 = document.querySelector('#iphone-products-row-2');
  const cardTemplate = document.querySelector('#iphone-product-card-template');

  function fetchIphoneProducts() {
    fetch('/hw2/public/api/products/iphone')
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
      clone.querySelector('.product-title-iphone').textContent = product.name;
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
          description: 'Revolutionary and innovative',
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

  fetchIphoneProducts();

  // SPECIFICHE PRODOTTI
  function getProductSpecs(productName) {
    const specsMap = {
      'iPhone 16 Pro & Pro Max': {
        Chip: 'A17 Pro chip',
        Display: '6.7" or 6.1" Super Retina XDR',
        Camera: '48MP Main | 12MP Ultra Wide | 12MP Telephoto',
        Storage: '256GB - 1TB'
      },
      'iPhone 16 & 16 Plus': {
        Chip: 'A17 Bionic',
        Display: '6.7" or 6.1" Super Retina XDR',
        Camera: '48MP Main | 12MP Ultra Wide',
        Storage: '128GB - 512GB'
      },
      'iPhone 15 & 15 Plus': {
        Chip: 'A16 Bionic',
        Display: '6.7" or 6.1" Super Retina XDR',
        Camera: '48MP Main | 12MP Ultra Wide',
        Storage: '128GB - 512GB'
      },
      'iPhone 16e': {
        Chip: 'A17 Bionic',
        Display: '6.1" Super Retina XDR',
        Camera: '48MP Main | 12MP Ultra Wide',
        Storage: '128GB - 512GB'
      },
      'iPhone Clear Case': {
        Compatibility: 'iPhone specific models',
        Material: 'Clear polycarbonate',
        Features: 'MagSafe compatible',
        Protection: '360-degree protection'
      },
      'iPhone Silicone Case': {
        Compatibility: 'MagSafe iPhones',
        Features: 'Find My enabled',
        Capacity: 'Up to 3 cards'
      },
      'MagSafe Charger': {
        Compatibility: 'All iPhone models with MagSafe',
        Output: '15W wireless charging',
        Connection: 'USB-C',
        Features: 'Magnetic alignment'
      },
      'Power Adapter': {
        Compatibility: 'All iPhone, iPad, and AirPods models',
        Output: '20W USB‑C Power Delivery',
        Features: 'Fast charging, compact design',
        Connection: 'USB-C'
      }
    };
    return specsMap[productName];
  }
}

document.addEventListener('DOMContentLoaded', iphone);
