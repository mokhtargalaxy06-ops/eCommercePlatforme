<?php

namespace App\Services\Payments;

use App\Models\Order;
use GuzzleHttp\Client;
use RuntimeException;

class PayPalGateway implements PaymentGateway
{
    public function __construct(private readonly Client $client)
    {
    }

    public function createCheckout(Order $order): array
    {
        $accessToken = $this->accessToken();
        $response = $this->client->post($this->baseUrl().'/v2/checkout/orders', [
            'headers' => [
                'Authorization' => 'Bearer '.$accessToken,
                'Content-Type' => 'application/json',
            ],
            'json' => [
                'intent' => 'CAPTURE',
                'purchase_units' => [[
                    'reference_id' => $order->number,
                    'custom_id' => (string) $order->id,
                    'amount' => [
                        'currency_code' => strtoupper($order->currency),
                        'value' => number_format($order->total_cents / 100, 2, '.', ''),
                    ],
                ]],
                'application_context' => [
                    'brand_name' => config('app.name'),
                    'user_action' => 'PAY_NOW',
                    'return_url' => rtrim(config('services.frontend_url'), '/').'/checkout/paypal-return?order_id='.$order->id,
                    'cancel_url' => rtrim(config('services.frontend_url'), '/').'/checkout',
                ],
            ],
        ]);

        $paypalOrder = json_decode((string) $response->getBody(), true);
        $approvalUrl = collect($paypalOrder['links'] ?? [])->firstWhere('rel', 'approve')['href'] ?? null;

        if (! isset($paypalOrder['id']) || ! $approvalUrl) {
            throw new RuntimeException('PayPal did not return an approval URL.');
        }

        $order->update(['payment_reference' => $paypalOrder['id']]);

        return [
            'provider' => 'paypal',
            'mode' => config('services.paypal.mode', 'sandbox'),
            'reference' => $paypalOrder['id'],
            'approval_url' => $approvalUrl,
            'amount_cents' => $order->total_cents,
            'message' => 'PayPal order created.',
        ];
    }

    public function confirm(Order $order, array $payload): array
    {
        $paypalOrderId = $payload['paypal_order_id'] ?? $payload['token'] ?? $order->payment_reference;

        if ($paypalOrderId !== $order->payment_reference) {
            throw new RuntimeException('PayPal order reference does not match this order.');
        }

        $response = $this->client->post($this->baseUrl().'/v2/checkout/orders/'.$paypalOrderId.'/capture', [
            'headers' => [
                'Authorization' => 'Bearer '.$this->accessToken(),
                'Content-Type' => 'application/json',
            ],
        ]);

        $capture = json_decode((string) $response->getBody(), true);

        if (($capture['status'] ?? null) !== 'COMPLETED') {
            throw new RuntimeException('PayPal payment was not completed.');
        }

        return [
            'reference' => $paypalOrderId,
            'status' => $capture['status'],
        ];
    }

    private function accessToken(): string
    {
        $clientId = config('services.paypal.client_id');
        $secret = config('services.paypal.secret');

        if (! $clientId || ! $secret) {
            throw new RuntimeException('PayPal is not configured. Set PAYPAL_CLIENT_ID and PAYPAL_SECRET.');
        }

        $response = $this->client->post($this->baseUrl().'/v1/oauth2/token', [
            'auth' => [$clientId, $secret],
            'form_params' => ['grant_type' => 'client_credentials'],
        ]);

        $payload = json_decode((string) $response->getBody(), true);

        return $payload['access_token'] ?? throw new RuntimeException('Unable to authenticate with PayPal.');
    }

    private function baseUrl(): string
    {
        return config('services.paypal.mode', 'sandbox') === 'live'
            ? 'https://api-m.paypal.com'
            : 'https://api-m.sandbox.paypal.com';
    }
}
