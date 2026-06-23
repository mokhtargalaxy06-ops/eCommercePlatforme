<?php

namespace App\Services\Payments;

use InvalidArgumentException;

class PaymentManager
{
    public function for(string $provider): PaymentGateway
    {
        return match ($provider) {
            'stripe' => app(StripeGateway::class),
            'paypal' => app(PayPalGateway::class),
            default => throw new InvalidArgumentException("Unsupported payment provider [$provider]."),
        };
    }
}
