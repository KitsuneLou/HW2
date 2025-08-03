<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AppleMusicController extends Controller
{
    public function search(Request $request)
    {
        $term = $request->input('term', 'pop');
        $url = 'https://itunes.apple.com/search?term=' . urlencode($term) . '&media=music&entity=album&limit=12';
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 10);
        $result = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($httpCode === 200 && $result) {
            return response($result, 200)->header('Content-Type', 'application/json');
        } else {
            return response()->json(['results' => []], 500);
        }
    }
}
