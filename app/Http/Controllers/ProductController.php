<?php

namespace App\Http\Controllers;

use App\Services\ProductService;

class ProductController extends Controller
{
    protected $productService;
    public function __construct(ProductService $productService) {
        $this->productService = $productService;
    }
    public function index()
    {
        $products = $this->productService->getAllProducts();
        return view('products.index', compact('products'));
    }

    public function getIpadProducts()
    {
        $products = \App\Models\Product::where('category', 'ipad')->get()->map(function($product) {
            $imagePath = ltrim($product->image, './');
            $product->image_url = asset($imagePath);
            return $product;
        });
        return response()->json([
            'status' => 'success',
            'data' => $products
        ]);
    }

    public function getIphoneProducts()
    {
        $products = \App\Models\Product::where('category', 'iphone')->get()->map(function($product) {
            $imagePath = ltrim($product->image, './');
            $product->image_url = asset($imagePath);
            return $product;
        });
        return response()->json([
            'status' => 'success',
            'data' => $products
        ]);
    }

    public function getMacProducts()
    {
        $products = \App\Models\Product::where('category', 'mac')->get()->map(function($product) {
            $imagePath = ltrim($product->image, './');
            $product->image_url = asset($imagePath);
            return $product;
        });
        return response()->json([
            'status' => 'success',
            'data' => $products
        ]);
    }
}
