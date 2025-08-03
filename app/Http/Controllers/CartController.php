<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Services\CartService;

class CartController extends Controller
{
    protected $cartService;
    public function __construct(CartService $cartService) {
        $this->cartService = $cartService;
    }

    public function action(Request $request) // /cart/action 
    {
        $user = Auth::user();
        $result = $this->cartService->handleAction($user, $request->all());
        return response()->json($result);
    }

    public function show() // /cart
    {
        $user = Auth::user();
        $items = $this->cartService->getCartItemsForUser($user);
        $products = \App\Models\Product::all();
        if (request()->ajax() || request()->wantsJson()) {
            
            return response(json_encode(['items' => $items]), 200)
                ->header('Content-Type', 'application/json');
        }
        return view('cart', compact('products', 'items'));
    }

    public function add(Request $request)
    {
        $user = Auth::user();
        $this->cartService->addItem($user, $request->product_id, $request->qty ?? 1);
        return response()->json(['success' => true]);
    }

    public function remove(Request $request)
    {
        $user = Auth::user();
        $this->cartService->removeItem($user, $request->product_id);
        return response()->json(['success' => true]);
    }

    public function empty()
    {
        $user = Auth::user();
        $this->cartService->emptyCart($user);
        return response()->json(['success' => true]);
    }

    public function addByProductName(Request $request)
    {
        $result = $this->cartService->addByProductName($request->product_name, $request->qty ?? 1);
        if (!$result) {
            return response()->json(['error' => 'Product not found'], 404);
        }
        return response()->json(['success' => true]);
    }
}