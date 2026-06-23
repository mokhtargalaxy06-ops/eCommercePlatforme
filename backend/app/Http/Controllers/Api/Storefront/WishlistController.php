<?php

namespace App\Http\Controllers\Api\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Models\WishlistItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::query()
            ->whereIn('id', $request->user()->wishlistItems()->pluck('product_id'))
            ->with(['brand', 'images', 'variants'])
            ->paginate(16);

        return ProductResource::collection($products);
    }

    public function store(Request $request, Product $product): JsonResponse
    {
        WishlistItem::query()->firstOrCreate(['user_id' => $request->user()->id, 'product_id' => $product->id]);

        return response()->json(['message' => 'Added to wishlist.'], 201);
    }

    public function destroy(Request $request, Product $product): JsonResponse
    {
        WishlistItem::query()->where(['user_id' => $request->user()->id, 'product_id' => $product->id])->delete();

        return response()->json(['message' => 'Removed from wishlist.']);
    }
}
