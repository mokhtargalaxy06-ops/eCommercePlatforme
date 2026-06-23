<?php

namespace App\Services\Payments;

use App\Models\Order;

interface PaymentGateway
{
    public function createCheckout(Order $order): array;

    public function confirm(Order $order, array $payload): array;
}
