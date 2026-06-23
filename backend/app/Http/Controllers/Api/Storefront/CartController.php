<?php

namespace App\Http\Controllers\Api\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Requests\Cart\StoreCartItemRequest;
use App\Http\Resources\CartItemResource;
use App\Models\CartItem;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class CartController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        return CartItemResource::collection($this->cartQuery($request)->get());
    }

    public function store(StoreCartItemRequest $request): CartItemResource
    {
        $identity = $this->identity($request);
        $item = CartItem::query()->updateOrCreate(
            $identity + $request->safe()->only(['product_id', 'product_variant_id']),
            ['quantity' => $request->integer('quantity')]
        );

        return new CartItemResource($item->load(['product.brand', 'product.images', 'variant']));
    }

    public function destroy(Request $request, CartItem $cartItem): \Illuminate\Http\JsonResponse
    {
        abort_unless($this->cartQuery($request)->whereKey($cartItem)->exists(), 404);
        $cartItem->delete();

        return response()->json(['message' => 'Item removed.']);
    }

    private function cartQuery(Request $request)
    {
        return CartItem::query()
            ->with(['product.brand', 'product.images', 'variant'])
            ->where($this->identity($request));
    }

    private function identity(Request $request): array
    {
        $user = $request->user('sanctum') ?? $request->user();

        if ($user) {
            return ['user_id' => $user->id];
        }

        abort_unless($request->header('X-Cart-Session'), 422, 'Guest carts require an X-Cart-Session header.');

        return ['session_id' => $request->header('X-Cart-Session')];
    }
}
