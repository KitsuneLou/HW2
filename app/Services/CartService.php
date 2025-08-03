<?php
namespace App\Services;

use App\Repositories\CartRepository;
use Illuminate\Support\Facades\Auth;

class CartService {
    protected $cartRepo;

    public function __construct(CartRepository $cartRepo) {
        $this->cartRepo = $cartRepo;
    }

    public function handleAction($user, $data) {
        $azione = $data['azione'] ?? null;
        $prodotto_id = $data['prodotto_id'] ?? null;
        $quantita = $data['quantita'] ?? 1;
        $product_name = $data['product_name'] ?? null;

        switch ($azione) {
            case 'aggiungi':
                $this->addItem($user, $prodotto_id, $quantita);
                break;
            case 'rimuovi':
                $this->removeItem($user, $prodotto_id);
                break;
            case 'svuota':
                $this->emptyCart($user);
                break;
            case 'aggiungi_nome':
                $result = $this->addByProductName($product_name, $quantita);
                if (!$result) {
                    return ['error' => 'Prodotto non trovato', 'success' => false];
                }
                $cart = $this->getCartItemsForUser($user);
                return ['success' => true, 'cart' => $cart];
            default:
                return ['error' => 'Azione non valida', 'success' => false];
        }
        $cart = $this->getCartItemsForUser($user);
        return ['success' => true, 'cart' => $cart];
    }


    public function getCartItemsForUser($user) {
        if (!$user) return [];
        $cart = $this->cartRepo->getUserCartWithItemsAndProducts($user);
        if (!$cart) return [];
        return $this->cartRepo->getCartItems($cart)->map(function($item) {
            $product = $item->product;
            $image_url = $product ? asset(ltrim($product->image, './')) : '';
            return [
                'product_id' => $item->product_id,
                'qty' => $item->qty,
                'product' => [
                    'name' => $product->name ?? '',
                    'price' => $product->price ?? 0,
                    'image_url' => $image_url,
                ]
            ];
        });
    }

    public function addItem($user, $product_id, $qty = 1) {
        $cart = $user->cart()->firstOrCreate(['user_id' => $user->id]);
        $this->cartRepo->addOrUpdateItem($cart, $product_id, $qty);
    }

    public function removeItem($user, $product_id) {
        $cart = $user->cart;
        $this->cartRepo->removeItem($cart, $product_id);
    }

    public function emptyCart($user) {
        $cart = $user->cart;
        $this->cartRepo->emptyCart($cart);
    }

    public function addByProductName($productName, $qty = 1) {
        $product = $this->cartRepo->findProductByName($productName);
        if (!$product) return null;
        $user = Auth::user();
        $cart = $user->cart()->firstOrCreate(['user_id' => $user->id]);
        $item = $cart->items()->where('product_id', $product->id)->first();
        if ($item) {
            $item->qty += $qty;
            $item->save();
        } else {
            $cart->items()->create(['product_id' => $product->id, 'qty' => $qty]);
        }
        return true;
    }
}
