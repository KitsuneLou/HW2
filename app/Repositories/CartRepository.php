<?php
namespace App\Repositories;

use App\Models\Product;
use Illuminate\Support\Facades\Auth;

class CartRepository {
    public function findProductByName($name) {
        return Product::where('name', $name)->first();
    }

    public function getUserCartWithItemsAndProducts($user)
    {
        return $user->cart()->with('items.product')->first();
    }

    public function getCartItems($cart)
    {
        return $cart->items;
    }

    public function addOrUpdateItem($cart, $product_id, $qty)
    {
        $item = $cart->items()->where('product_id', $product_id)->first();
        if ($item) {
            $item->qty += $qty;
            $item->save();
        } else {
            $cart->items()->create([
                'product_id' => $product_id,
                'qty' => $qty,
            ]);
        }
    }

    public function removeItem($cart, $product_id)
    {
        $item = $cart->items()->where('product_id', $product_id)->first();
        if ($item) {
            if ($item->qty > 1) {
                $item->qty -= 1;
                $item->save();
            } else {
                $item->delete();
            }
        }
    }

    public function emptyCart($cart)
    {
        $cart->items()->delete();
    }
}
