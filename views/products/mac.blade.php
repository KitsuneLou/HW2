@extends('layouts.app')

@push('styles')
<link rel="stylesheet" href="{{ asset('css/products.css') }}">
@endpush

@section('title', 'Web.Programming.MAC')

@section('content')
<section class="hero">
    <h1>Shop Mac</h1>
    @include('products')
</section>
<div class="h2-mac">
    <h2>All models. Take your pick.</h2>
</div>
<div class="products-section-mac">
    <div class="products-container-mac">
        <!-- PRIMA RIGA -->
        <div class="product-row-mac" id="mac-products-row-1"></div>
        <!-- SECONDA RIGA -->
        <div class="product-row-mac" id="mac-products-row-2"></div>
        
        <!-- TEMPLATE -->
        <template id="mac-product-card-template">
            <div class="product-card-mac overlay-trigger" data-product-id="">
                <div class="card-content-mac">
                    <div class="product-image"></div>
                    <h2 class="product-title-mac"></h2>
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
<script src="{{ asset('js/mac.js') }}"></script>
<script src="{{ asset('js/products.js') }}"></script>
@endpush