<?php

namespace App\Http\Controllers\Api\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Requests\Checkout\CheckoutRequest;
use App\Http\Resources\OrderResource;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\ProductVariant;
use App\Services\Payments\PaymentManager;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CheckoutController extends Controller
{
    public function store(CheckoutRequest $request, PaymentManager $payments): JsonResponse
    {
        $items = CartItem::query()
            ->with(['product', 'variant'])
            ->where('user_id', $request->user()->id)
            ->get();

        abort_if($items->isEmpty(), 422, 'Your cart is empty.');

        $order = DB::transaction(function () use ($request, $items) {
            $subtotal = $items->sum(fn ($item) => ($item->variant?->price_cents ?? $item->product->price_cents) * $item->quantity);

            $order = Order::query()->create([
                'user_id' => $request->user()->id,
                'number' => 'ORD-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                'subtotal_cents' => $subtotal,
                'tax_cents' => 0,
                'shipping_cents' => 0,
                'discount_cents' => 0,
                'total_cents' => $subtotal,
                'currency' => 'USD',
                'shipping_address' => $request->validated('shipping_address'),
                'billing_address' => $request->validated('billing_address'),
                'payment_provider' => $request->validated('provider'),
            ]);

            foreach ($items as $item) {
                $unitPrice = $item->variant?->price_cents ?? $item->product->price_cents;
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'product_variant_id' => $item->product_variant_id,
                    'name' => $item->product->name,
                    'sku' => $item->variant?->sku,
                    'unit_price_cents' => $unitPrice,
                    'quantity' => $item->quantity,
                    'total_cents' => $unitPrice * $item->quantity,
                    'options' => ['size' => $item->variant?->size, 'color' => $item->variant?->color],
                ]);
            }

            return $order->load('items');
        });

        $payment = $payments->for($request->validated('provider'))->createCheckout($order);

        return response()->json([
            'order' => new OrderResource($order->refresh()->load('items')),
            'payment' => $payment,
        ], 201);
    }

    public function confirm(Request $request, Order $order, PaymentManager $payments): JsonResponse
    {
        abort_unless($order->user_id === $request->user()->id, 403);
        abort_if($order->payment_status === 'paid', 422, 'This order is already paid.');

        $payment = $payments->for($order->payment_provider)->confirm($order, $request->all());

        DB::transaction(function () use ($payment, $order) {
            $order->load('items');

            foreach ($order->items as $item) {
                if (! $item->product_variant_id) {
                    continue;
                }

                ProductVariant::query()
                    ->whereKey($item->product_variant_id)
                    ->where('stock', '>=', $item->quantity)
                    ->decrement('stock', $item->quantity);
            }

            $order->update([
                'status' => 'processing',
                'payment_status' => 'paid',
                'payment_reference' => $payment['reference'],
            ]);

            CartItem::query()->where('user_id', $request->user()->id)->delete();
        });

        return response()->json([
            'message' => 'Payment confirmed.',
            'order' => new OrderResource($order->refresh()->load('items')),
        ]);
    }
}
