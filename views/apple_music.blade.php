@extends('layouts.app')

@push('styles')
<link rel="stylesheet" href="{{ asset('css/hw1.css') }}">
<link rel="stylesheet" href="{{ asset('css/apple_music.css') }}">
@endpush

@section('title', 'Apple Music')

@section('content')
<section class="music-header">
    <h1>Apple Music</h1>
    <p>Discover millions of songs and curated playlists</p>
    <div class="search-container">
        <input type="text" id="music-search" placeholder="Search music...">
        <button id="search-button">Search</button>
    </div>
</section>
<section>
    <div id="music-results"></div>
</section>
@endsection

@push('scripts')
<script src="{{ asset('js/navbar.js') }}"></script>
<script src="{{ asset('js/apple_music.js') }}"></script>
<script src="{{ asset('js/hw1.js') }}"></script>
@endpush