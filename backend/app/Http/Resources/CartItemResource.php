<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CartItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $unitPrice = $this->variant?->price_cents ?? $this->product->price_cents;

        return [
            'id' => $this->id,
            'quantity' => $this->quantity,
            'unit_price_cents' => $unitPrice,
            'line_total_cents' => $unitPrice * $this->quantity,
            'product' => new ProductResource($this->whenLoaded('product')),
            'variant' => new ProductVariantResource($this->whenLoaded('variant')),
        ];
    }
}
