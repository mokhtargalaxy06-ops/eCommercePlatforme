<?php

namespace App\Services\Payments;

use App\Models\Order;
use RuntimeException;
use Stripe\PaymentIntent;
use Stripe\Stripe;

class StripeGateway implements PaymentGateway
{
    public function createCheckout(Order $order): array
    {
        $secret = config('services.stripe.secret');

        if (! $secret) {
            throw new RuntimeException('Stripe is not configured. Set STRIPE_SECRET and VITE_STRIPE_PUBLISHABLE_KEY.');
        }

        Stripe::setApiKey($secret);

        $intent = PaymentIntent::create([
            'amount' => $order->total_cents,
            'currency' => strtolower($order->currency),
            'automatic_payment_methods' => ['enabled' => true],
            'metadata' => [
                'order_id' => (string) $order->id,
                'order_number' => $order->number,
            ],
        ]);

        $order->update(['payment_reference' => $intent->id]);

        return [
            'provider' => 'stripe',
            'mode' => config('services.stripe.mode', 'test'),
            'reference' => $intent->id,
            'client_secret' => $intent->client_secret,
            'amount_cents' => $order->total_cents,
            'message' => 'Stripe PaymentIntent created.',
        ];
    }

    public function confirm(Order $order, array $payload): array
    {
        $secret = config('services.stripe.secret');

        if (! $secret) {
            throw new RuntimeException('Stripe is not configured.');
        }

        Stripe::setApiKey($secret);

        $paymentIntentId = $payload['payment_intent_id'] ?? $order->payment_reference;
        $intent = PaymentIntent::retrieve($paymentIntentId);

        if ($intent->id !== $order->payment_reference || $intent->status !== 'succeeded') {
            throw new RuntimeException('Stripe payment has not succeeded.');
        }

        return [
            'reference' => $intent->id,
            'status' => $intent->status,
        ];
    }
}
