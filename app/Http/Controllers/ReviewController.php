<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ReviewService;

class ReviewController extends Controller
{
    protected $reviewService;

    public function __construct(ReviewService $reviewService)
    {
        $this->reviewService = $reviewService;
    }
    
    public function index()
    {
        $reviews = $this->reviewService->getAllReviews();
        return view('recensioni', compact('reviews'));
    }

    public function store(Request $request)
    {
        $result = $this->reviewService->createReview($request);
        return redirect()->route('recensioni')->with('success', 'Review added!');
    }
    
    public function destroy(Request $request, $id)
    {
        return $this->reviewService->deleteReview($id, auth()->id(), $request);
    }
}