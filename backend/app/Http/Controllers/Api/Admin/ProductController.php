<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    public function index()
    {
        return ProductResource::collection(Product::query()->with(['brand', 'categories', 'images', 'variants'])->latest()->paginate(20));
    }

    public function store(ProductRequest $request): ProductResource
    {
        $product = Product::query()->create($request->safe()->except(['category_ids', 'variants', 'images']));
        $product->categories()->sync($request->input('category_ids', []));
        $product->variants()->createMany($request->input('variants', []));
        $this->syncImages($product, $request->input('images', []));

        return new ProductResource($product->load(['brand', 'categories', 'images', 'variants']));
    }

    public function update(ProductRequest $request, Product $product): ProductResource
    {
        $product->update($request->safe()->except(['category_ids', 'variants', 'images']));
        $product->categories()->sync($request->input('category_ids', []));
        $this->syncImages($product, $request->input('images', []));

        return new ProductResource($product->load(['brand', 'categories', 'images', 'variants']));
    }

    public function destroy(Product $product): JsonResponse
    {
        $product->delete();

        return response()->json(['message' => 'Product deleted.']);
    }

    private function syncImages(Product $product, array $images): void
    {
        $product->images()->delete();

        foreach (array_values($images) as $position => $image) {
            $product->images()->create([
                'path' => $image['path'],
                'alt_text' => $image['alt_text'] ?? $product->name,
                'is_primary' => $image['is_primary'] ?? $position === 0,
                'position' => $position,
            ]);
        }
    }
}
