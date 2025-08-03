<header>
  <nav class="navbar">
    <img id="icona_apple" src="{{ asset('ImmHOME2/icona_apple.png') }}" alt="Apple Logo">
    <div class="nav-container">
      <ul class="nav-links">
        <li class="nav-item" data-dropdown="store"><a href="#">Store</a></li>
        <li class="nav-item" data-dropdown="mac"><a href="#">Mac</a></li>
        <li class="nav-item" data-dropdown="ipad"><a href="#">iPad</a></li>
        <li class="nav-item" data-dropdown="iphone"><a href="#">iPhone</a></li>
        <li class="nav-item" data-dropdown="watch"><a href="#">Watch</a></li>
        <li class="nav-item" data-dropdown="vision"><a href="#">Vision</a></li>
        <li class="nav-item" data-dropdown="airpods"><a href="#">AirPods</a></li>
        <li class="nav-item" data-dropdown="tv"><a href="#">TV & Home</a></li>
        <li class="nav-item" data-dropdown="entertainment"><a href="#">Entertainment</a></li>
        <li class="nav-item" data-dropdown="accessories"><a href="#">Accessories</a></li>
        <li class="nav-item" data-dropdown="support"><a href="#">Support</a></li>
      </ul>

      <div class="nav-icons">
        <div id="icona_ricerca" class="nav-item" data-dropdown="search">
          <img src="{{ asset('ImmHOME2/icona_ricerca.png') }}" alt="Search Icon">
        </div>
        <a href="/hw2/public/cart" class="nav-icon" id="icona_bag">
          <img src="{{ asset('ImmHOME2/icona_bag.png') }}" alt="Bag">
          <span id="cart-badge"></span>
        </a>
      </div>
    </div>

    <div class="auth-links">
      @auth
        <span class="welcome">Hi, {{ Auth::user()->username }}!</span>
        <form method="POST" action="{{ route('logout') }}">
          @csrf
          <button type="submit" class="auth-button">Logout</button>
        </form>
      @else
        <a href="{{ route('login') }}" class="auth-button">Login</a>
        <a href="{{ route('register') }}" class="auth-button">Register</a>
      @endauth
    </div>

    <div class="mobile-header-controls">
      <a href="/hw2/public/cart" class="mobile-cart-icon">
        <img src="{{ asset('ImmHOME2/icona_bag.png') }}" alt="Cart">
        <span id="mobile-cart-badge"></span>
      </a>
      <button class="hamburger-menu">
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>

  <!-- MOBILE NAVBAR -->
  <div class="mobile-menu">
    <div class="mobile-menu-header">
      <img id="mobile-logo" src="{{ asset('ImmHOME2/icona_apple.png') }}" alt="Apple Logo">
      <button class="close-menu">×</button>
    </div>
    <ul class="mobile-nav-links"></ul>
    
    <div class="mobile-auth-links">
      @auth
        <span class="mobile-welcome">Hi, {{ Auth::user()->username }}!</span>
        <form method="POST" action="{{ route('logout') }}">
          @csrf
          <button type="submit" class="mobile-auth-button">Logout</button>
        </form>
      @else
        <a href="{{ route('login') }}" class="mobile-auth-button">Login</a>
        <a href="{{ route('register') }}" class="mobile-auth-button">Register</a>
      @endauth
    </div>
  </div>
  
    <div class="dropdown-container"></div>
    <div class="mobile-dropdown-container"></div>

    <!-- Template per mobile dropdown header -->
    <template id="mobile-dropdown-template">
      <div class="mobile-dropdown-header" onclick="goBack()">
        〈
      </div>
      <div class="mobile-dropdown-content">
      </div>
    </template>

</header>
