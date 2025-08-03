<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>@yield('title', 'Apple HW2')</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="cart-url" content="{{ url('/cart') }}">
    <meta name="cart-action-url" content="{{ url('/cart/action') }}">

    <link rel="stylesheet" href="{{ asset('css/hw1.css') }}">
    <link rel="stylesheet" href="{{ asset('css/cart.css') }}">
    @stack('styles')
</head>
<body>
    @include('partials.navbar')

    <main>
        @yield('content')
    </main>
    
    @include('partials.footer')

    <script src="{{ asset('js/hw1.js') }}"></script>
    <script src="{{ asset('js/navbar.js') }}"></script>
    <script src="{{ asset('js/cart.js') }}"></script>
    @stack('scripts')
</body>
</html>
