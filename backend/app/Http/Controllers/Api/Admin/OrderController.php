<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class OrderController extends Controller
{
    public function index()
    {
        return OrderResource::collection(Order::query()->with('items')->latest()->paginate(20));
    }

    public function updateStatus(Request $request, Order $order): OrderResource
    {
        $validated = $request->validate(['status' => ['required', Rule::enum(OrderStatus::class)]]);
        $order->update([
            'status' => $validated['status'],
            'shipped_at' => $validated['status'] === OrderStatus::Shipped->value ? now() : $order->shipped_at,
            'delivered_at' => $validated['status'] === OrderStatus::Delivered->value ? now() : $order->delivered_at,
        ]);

        return new OrderResource($order->load('items'));
    }
}
