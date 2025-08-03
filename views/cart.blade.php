
@extends('layouts.app')

@push('styles')
    <link rel="stylesheet" href="{{ asset('css/cart.css') }}">
@endpush

@section('content')
    <div>
        @if(isset($items) && count($items))
            <h1 id="cart-title">Review your bag.</h1>
            <h2 id="cart-subtitle">Free delivery and free returns.</h2>
        @else
            <h1 id="cart-title">Your bag is empty.</h1>
            <h2 id="cart-subtitle">Sign in to see if you have any saved items. Or continue shopping.</h2>
        @endif
    </div>
    @if(isset($items) && count($items))
        <div class="cart-items-list">
            @foreach($items as $item)
                <div class="cart-item">
                    <div class="cart-item-img-col">
                        <img class="cart-item-img" src="{{ $item['product']['image_url'] ?? '' }}" alt="{{ $item['product']['name'] }}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-title">{{ $item['product']['name'] }}</div>
                        <div class="cart-item-qty-row">
                            <span>Quantità:</span>
                            <div class="cart-qty-controls">
                                <form method="POST" action="/hw2/public/cart/action">
                                    @csrf
                                    <input type="hidden" name="azione" value="rimuovi">
                                    <input type="hidden" name="prodotto_id" value="{{ $item['product_id'] }}">
                                    <button type="submit" class="cart-minus cart-qty-btn apple-qty-btn">−</button>
                                </form>
                                <span class="cart-qty-value">{{ $item['qty'] }}</span>
                                <form method="POST" action="/hw2/public/cart/action">
                                    @csrf
                                    <input type="hidden" name="azione" value="aggiungi">
                                    <input type="hidden" name="prodotto_id" value="{{ $item['product_id'] }}">
                                    <input type="hidden" name="quantita" value="1">
                                    <button type="submit" class="cart-plus cart-qty-btn apple-qty-btn">+</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
            <div class="cart-total">
                <button id="empty-cart-btn" class="empty-cart-btn">Empty Cart</button>
                <span id="cart-total">Total: $0.00</span>
            </div>
        </div>
    @else
        <div class="cart-empty-section">
            <img id="cart-empty-img" src="{{ asset('ImmHOME2/CartEmpty.png') }}" alt="Apple Bag Empty">
            <div class="cart-total">
            </div>
        </div>
    @endif
@endsection

@push('scripts')
    <script src="{{ asset('js/cart.js') }}"></script>
@endpush