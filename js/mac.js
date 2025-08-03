function mac() {
  const row1 = document.querySelector('#mac-products-row-1');
  const row2 = document.querySelector('#mac-products-row-2');
  const cardTemplate = document.querySelector('#mac-product-card-template');

  function fetchMacProducts() {
    fetch('/hw2/public/api/products/mac')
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
      clone.querySelector('.product-title-mac').textContent = product.name;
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

  fetchMacProducts();

  // SPECIFICHE PRODOTTI
  function getProductSpecs(productName) {
    const specsMap = {
      'MacBook Air': {
        Chip: 'M2',
        Display: '13.6-inch',
        Memory: '8GB - 24GB',
        Storage: '256GB - 2TB'
      },
      'MacBook Pro': {
        Chip: 'M2 Pro/Max',
        Display: '14-inch or 16-inch',
        Memory: '16GB - 96GB',
        Storage: '512GB - 8TB'
      },
      'iMac': {
        Chip: 'M3',
        Display: '24-inch 4.5K Retina',
        Memory: '8GB - 24GB',
        Storage: '256GB - 2TB'
      },
      'Mac Mini': {
        Chip: 'M2 or M2 Pro',
        Display: 'Supports up to 2 displays',
        Memory: '8GB - 32GB',
        Storage: '256GB - 8TB'
      },
      'Mac Studio': {
        Chip: 'M2 Max or M2 Ultra',
        Display: 'Supports up to 8 displays',
        Memory: '32GB - 192GB',
        Storage: '512GB - 8TB'
      },
      'Mac Pro': {
        Chip: 'Apple M2 Ultra',
        Display: 'Supports up to 8 displays',
        Memory: '64GB - 192GB',
        Storage: '1TB - 8TB'
      },
      'Pro Display XDR': {
        Display: '32-inch Retina 6K',
        Brightness: '1000 nits sustained, 1600 nits peak',
        Contrast: '1,000,000:1',
        Resolution: '6016 x 3384',
        Color: 'P3 wide color, 10-bit'
      },
      'Studio Display': {
        Display: '27-inch 5K Retina',
        Brightness: '600 nits',
        Resolution: '5120 x 2880',
        Color: 'P3 wide color, 10-bit'
      }
    };
    return specsMap[productName];
  }
}

document.addEventListener('DOMContentLoaded', mac);
