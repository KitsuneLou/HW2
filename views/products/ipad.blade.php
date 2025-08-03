@extends('layouts.app')

@push('styles')
<link rel="stylesheet" href="{{ asset('css/products.css') }}">
@endpush

@section('title', 'Web.Programming.IPAD')

@section('content')
<section class="hero">
    <h1>Shop iPad</h1>
    @include('products')
</section>
<div class="h2-ipad">
    <h2>All models. Take your pick.</h2>
</div>
<div class="products-section-ipad">
    <div class="products-container-ipad">
        <!-- PRIMA RIGA -->
        <div class="product-row-ipad" id="ipad-products-row-1"></div>
        <!-- SECONDA RIGA -->
        <div class="product-row-ipad" id="ipad-products-row-2"></div>
         <!-- TEMPLATE -->
        <template id="ipad-product-card-template">
            <div class="product-card-ipad overlay-trigger" data-product-id="">
                <div class="card-content-ipad">
                    <div class="product-image"></div>
                    <h2 class="product-title-ipad"></h2>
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
<script src="{{ asset('js/ipad.js') }}"></script>
<script src="{{ asset('js/products.js') }}"></script>
@endpush