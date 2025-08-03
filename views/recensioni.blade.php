@extends('layouts.app')

@push('styles')
<link rel="stylesheet" href="{{ asset('css/hw1.css') }}">
<link rel="stylesheet" href="{{ asset('css/reviews.css') }}">
@endpush

@section('title', 'Web.Programming.HW1')

@section('content')
<section id="recensioni-container" class="dynamic-products recensioni-bg-section">
    <div class="recensioni-flex-row">
        <div class="recensioni-info-col">
            <h2 class="main-title">What Our Users Think</h2>
            <p class="subtitle">Read reviews on our most loved products</p>
        </div>
        <div class="recensioni-form-col">
            @if(auth()->check())
                <form method="POST" action="{{ route('recensioni.store') }}" class="recensioni-form recensioni-form-horizontal">
                    @csrf
                    <div class="form-row-group">
                        <div class="form-row">
                            <label for="product_id">Product:</label>
                            <select name="product_id" id="product_id" required>

                                <!-- SCELTA PRODOTTO RECENSIONE -->
                                @foreach(\App\Models\Product::all() as $product)
                                    <option value="{{ $product->id }}">{{ $product->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="form-row">
                            <label for="rating">Rating:</label>
                            <input type="number" name="rating" id="rating" min="1" max="5" required placeholder="1/5" >
                        </div>
                    </div>
                    <div class="form-row form-row-comment">
                        <label for="comment">Comment:</label>
                        <textarea name="comment" id="comment" required placeholder="Write your review..."></textarea>
                    </div>
                    <div class="form-row form-row-submit">
                        <button type="submit">Add review</button>
                    </div>
                </form>
            @endif
        </div>
    </div>
    <!-- CREAZIONE COLONNE RECENSIONI -->
    <div class="recensioni-reviews-list reviews-columns">
    @forelse ($reviews->chunk(ceil($reviews->count()/2)) as $col)
        <div class="reviews-col">
        @foreach ($col as $review)
            <div class="review" data-review-id="{{ $review->review_id }}">
                <div class="review-img-col">
                    <img src="{{ asset($review->product_image) }}" alt="{{ $review->product_name }}">
                </div>
                <div class="review-info-col">
                    <div class="review-info">
                        <h3>{{ $review->product_name }}</h3>
                        <div class="review-rating">Rating: {{ $review->rating }}<span class="star">&#9733;</span>/5</div>
                        <p><strong>{{ $review->username }}:</strong> {{ $review->comment }}</p>
                    </div>
                    @if(auth()->check() && $review->username == auth()->user()->username)
                    <form method="POST" action="{{ route('recensioni.destroy', ['id' => $review->review_id]) }}" class="delete-review-form" data-review-id="{{ $review->review_id }}">
                        @csrf
                        <button type="submit" class="delete-review-btn">Delete</button>
                    </form>
                    @endif
                </div>
            </div>
        @endforeach
        </div>
    @empty
        <p>No reviews available.</p>
    @endforelse
    </div>
</section>
@endsection

@push('scripts')
<script src="{{ asset('js/hw1.js') }}"></script>
<script src="{{ asset('js/navbar.js') }}"></script>
<script src="{{ asset('js/reviews.js') }}"></script>
@endpush