<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') ?? false;
    }

    public function rules(): array
    {
        $productId = $this->route('product')?->id;

        return [
            'brand_id' => ['nullable', 'exists:brands,id'],
            'category_ids' => ['array'],
            'category_ids.*' => ['exists:categories,id'],
            'name' => ['required', 'string', 'max:180'],
            'slug' => ['required', 'string', 'max:180', Rule::unique('products', 'slug')->ignore($productId)],
            'description' => ['required', 'string'],
            'price_cents' => ['required', 'integer', 'min:0'],
            'compare_at_price_cents' => ['nullable', 'integer', 'min:0'],
            'currency' => ['required', 'string', 'size:3'],
            'is_active' => ['boolean'],
            'is_featured' => ['boolean'],
            'images' => ['array'],
            'images.*.path' => ['required', 'url', 'max:2048'],
            'images.*.alt_text' => ['nullable', 'string', 'max:180'],
            'images.*.is_primary' => ['boolean'],
            'variants' => ['array'],
            'variants.*.sku' => ['required', 'string', 'max:120'],
            'variants.*.size' => ['nullable', 'string', 'max:60'],
            'variants.*.color' => ['nullable', 'string', 'max:60'],
            'variants.*.price_cents' => ['nullable', 'integer', 'min:0'],
            'variants.*.stock' => ['required', 'integer', 'min:0'],
        ];
    }
}
