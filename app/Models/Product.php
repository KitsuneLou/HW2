<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $table = 'products';
    public $timestamps = false; 

    protected $fillable = ['name', 'category', 'price', 'image'];

    protected $appends = ['image_url'];

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function getImageUrlAttribute()
    {
        $imagePath = ltrim($this->image, './');
        return asset($imagePath);
    }
}

