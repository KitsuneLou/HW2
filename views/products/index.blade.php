    @extends('layouts.app')

    @push('styles')

    @endpush

    @section('title', 'Web.Programming.HW1')

    @section('content')

    <div class="section" id="iphone16pro" 
        style="background-image: url('{{ asset('ImmHOME2/iphone16pro.jpg') }}'); background-size: cover; background-position: center; min-height: 400px; margin-bottom: 0; padding-bottom: 0;">
        <div>
            <h1 id="titolo_16pro">IPhone 16 Pro</h1>
            <h2 id="sec_titolo_16pro">Hello, Apple Intelligence.</h2>
            <a href="/hw2/public/iphone" class="button" data-tooltip="Discover the new features">Learn more</a>
            <a href="#" class="button" data-tooltip="Buy now with fast shipping" onclick="addToCartByName('iPhone 16 Pro & Pro Max'); return false;">Buy</a>
        </div>
    </div>

    <div class="section" id="iphone16" 
        style="background-image: url('{{ asset('ImmHOME2/Iphone16.png') }}'); background-size: cover; background-position: center; min-height: 400px;">
        <div>
            <h1 id="titolo_16">Iphone 16</h1>
            <h2 id="sec_titolo_16">Hello, Apple Intelligence.</h2>
            <a href="/hw2/public/iphone" class="button" data-tooltip="Discover the new features">Learn more</a>
            <a href="#" class="button" data-tooltip="Buy now with fast shipping"  onclick="addToCartByName('iPhone 16 & 16 Plus'); return false;">Buy</a>
        </div>
    </div>

    <div class="section" id="airpods" 
        style="background-image: url('{{ asset('ImmHOME2/AirPods4.jpg') }}'); background-size: cover; background-position: center; min-height: 400px;">
        <div>
            <h1 id="titolo_airpods">AirPods 4</h1>
            <h2 id="sec_titolo_airpods">Available with Active Noise Cancellation.</h2>
            <a href="#" class="button" data-tooltip="Discover the new features">Learn more</a>
            <a href="#" class="button" data-tooltip="Buy now with fast shipping" onclick="addToCartByName('AirPods4'); return false;">Buy</a>
        </div>
    </div>


    <section class="products-section">
        <div class="product-card" id="MacBookAir" data-product-id="1">
            <img src="{{ asset('ImmHOME2/MacBookAir.png') }}" alt="MacBook Air">
            <h1 id="titolo_macbookair">MacBook Air</h1>
            <p id="sec_titolo_macbookair">Sky blue color.<br> Sky high performance with M4.</p>
            <div class="button-container">
                <div class="button1"><a href="/hw2/public/mac">Learn more</a></div>
                <button class="button2"  onclick="addToCartByName('MacBook Air'); return false;">Buy</button>
            </div>
        </div>
        <div class="product-card" id="IpadAir" data-product-id="2">
            <img src="{{ asset('ImmHOME2/IpadAir.png') }}" alt="iPad Air">
            <h1 id="titolo_ipadair">iPad</h1>
            <p id="sec_titolo_ipadair">Now supercharged by the M3 chip.</p>
            <div class="button-container">
                <div class="button1"><a href="/hw2/public/ipad">Learn more</a></div>
                <button class="button2"  onclick="addToCartByName('iPad Air'); return false;">Buy</button>
            </div>
        </div>
    </section>
    <div class="scroller-container">
        <div class="scroller-track">
            <img src="{{ asset('ImmHOME2/scroll1.png') }}" alt="Image 1">
            <img src="{{ asset('ImmHOME2/scroll2.png') }}" alt="Image 2">
            <img src="{{ asset('ImmHOME2/scroll3.png') }}" alt="Image 3">
            <img src="{{ asset('ImmHOME2/scroll4.png') }}" alt="Image 4">
            <img src="{{ asset('ImmHOME2/scroll5.png') }}" alt="Image 5">
            <img src="{{ asset('ImmHOME2/scroll6.png') }}" alt="Image 6">
        </div>
    </div>
    @endsection

    @push('scripts')

    @endpush
