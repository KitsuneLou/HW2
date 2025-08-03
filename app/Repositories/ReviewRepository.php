<?php
namespace App\Repositories;

use Illuminate\Support\Facades\DB;

class ReviewRepository
{
    public function getAllWithUserAndProduct()
    {
        return DB::table('reviews')
            ->join('users', 'reviews.user_id', '=', 'users.id')
            ->join('products', 'reviews.product_id', '=', 'products.id')
            ->orderBy('reviews.created_at', 'desc')
            ->select(
                'reviews.id as review_id',
                'products.name as product_name',
                'products.image as product_image',
                'users.username',
                'reviews.comment',
                'reviews.rating',
                'reviews.user_id'
            )
            ->get();
    }

    public function create($data)
    {
        return DB::table('reviews')->insert($data);
    }

    public function find($id)
    {
        return DB::table('reviews')->where('id', $id)->first();
    }

    public function delete($id)
    {
        return DB::table('reviews')->where('id', $id)->delete();
    }
}
