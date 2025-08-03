@extends('layouts.app')

@push('styles')
<link rel="stylesheet" href="{{ asset('css/products.css') }}">
@endpush

@section('title', 'Web.Programming.IPHONE')

@section('content')
<section class="hero">
    <h1>Shop iPhone</h1>
    @include('products')
</section>
<div class="h2-iphone">
    <h2>All models. Take your pick.</h2>
</div>
<div class="products-section-iphone">
    <div class="products-container-iphone">
        <!-- PRIMA RIGA -->
        <div class="product-row-iphone" id="iphone-products-row-1"></div>
        <!-- SECONDA RIGA -->
        <div class="product-row-iphone" id="iphone-products-row-2"></div>
        <!-- TEMPLATE -->
        <template id="iphone-product-card-template">
            <div class="product-card-iphone overlay-trigger" data-product-id="">
                <div class="card-content-iphone">
                    <div class="product-image"></div>
                    <h2 class="product-title-iphone"></h2>
                    <div class="price-button-container">
                        <p class="product-price"></p>
                        <button class="buy-button">Buy</button>
                    </div>
                </div>
            </div>
        </template>
    </div>
</div>
@endsection

@push('scripts')
<script src="{{ asset('js/navbar.js') }}"></script>
<script src="{{ asset('js/iphone.js') }}"></script>
<script src="{{ asset('js/products.js') }}"></script>
@endpush