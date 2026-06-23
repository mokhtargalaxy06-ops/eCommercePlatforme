<?php

namespace App\Http\Controllers\Api\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProductController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Product::query()
            ->visible()
            ->with(['brand', 'categories', 'images', 'variants' => fn ($query) => $query->where('is_active', true)]);

        $query
            ->when($request->filled('q'), fn ($query) => $query->where('name', 'like', '%'.$request->string('q')->toString().'%'))
            ->when($request->filled('category'), fn ($query) => $query->whereHas('categories', fn ($category) => $category->where('slug', $request->string('category'))))
            ->when($request->filled('brand'), fn ($query) => $query->whereHas('brand', fn ($brand) => $brand->where('slug', $request->string('brand'))))
            ->when($request->filled('min_price'), fn ($query) => $query->where('price_cents', '>=', (int) $request->input('min_price')))
            ->when($request->filled('max_price'), fn ($query) => $query->where('price_cents', '<=', (int) $request->input('max_price')))
            ->when($request->filled('rating'), fn ($query) => $query->where('rating', '>=', (float) $request->input('rating')))
            ->when($request->filled('size'), fn ($query) => $query->whereHas('variants', fn ($variant) => $variant->where('size', $request->string('size'))))
            ->when($request->filled('color'), fn ($query) => $query->whereHas('variants', fn ($variant) => $variant->where('color', $request->string('color'))));

        $sort = $request->input('sort', 'latest');
        match ($sort) {
            'price_asc' => $query->orderBy('price_cents'),
            'price_desc' => $query->orderByDesc('price_cents'),
            'rating' => $query->orderByDesc('rating'),
            default => $query->latest(),
        };

        return ProductResource::collection($query->paginate($request->integer('per_page', 16)));
    }

    public function show(Product $product): ProductResource
    {
        abort_unless($product->is_active, 404);

        return new ProductResource($product->load(['brand', 'categories', 'images', 'variants']));
    }
}
