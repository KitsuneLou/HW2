<?php
namespace App\Services;

use App\Repositories\ReviewRepository;
use Illuminate\Http\Request;

class ReviewService
{
    protected $reviewRepository;

    public function __construct(ReviewRepository $reviewRepository)
    {
        $this->reviewRepository = $reviewRepository;
    }

    public function getAllReviews()
    {
        return $this->reviewRepository->getAllWithUserAndProduct();
    }

    public function createReview(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:500',
        ]);
        $validated['user_id'] = auth()->id();
        $validated['created_at'] = now();
        return $this->reviewRepository->create($validated);
    }

    public function findReview($id)
    {
        return $this->reviewRepository->find($id);
    }
    
    public function deleteReview($id, $userId, $request = null)
    {
        $this->reviewRepository->delete($id);
        if ($request && $request->expectsJson()) {
            return response()->json(['success' => true]);
        }
        return redirect()->route('recensioni')->with('success', 'Review deleted!');
    }
}
