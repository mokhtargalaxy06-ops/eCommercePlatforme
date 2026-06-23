<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AnalyticsController extends Controller
{
    public function __invoke(): JsonResponse
    {
        return response()->json([
            'revenue_cents' => Order::query()->where('payment_status', 'paid')->sum('total_cents'),
            'orders' => Order::query()->count(),
            'products' => Product::query()->count(),
            'customers' => User::role('customer')->count(),
        ]);
    }
}
