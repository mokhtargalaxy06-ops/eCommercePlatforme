<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $brands = [
            'northline' => Brand::query()->firstOrCreate(['slug' => 'northline'], ['name' => 'Northline']),
            'atlas' => Brand::query()->firstOrCreate(['slug' => 'atlas'], ['name' => 'Atlas Supply']),
            'luma' => Brand::query()->firstOrCreate(['slug' => 'luma'], ['name' => 'Luma Studio']),
        ];

        $categories = [
            'apparel' => Category::query()->firstOrCreate(['slug' => 'apparel'], ['name' => 'Apparel', 'position' => 1]),
            'sneakers' => Category::query()->firstOrCreate(['slug' => 'sneakers'], ['name' => 'Sneakers', 'position' => 2]),
            'accessories' => Category::query()->firstOrCreate(['slug' => 'accessories'], ['name' => 'Accessories', 'position' => 3]),
        ];

        $products = [
            [
                'brand' => 'northline',
                'categories' => ['apparel', 'sneakers'],
                'name' => 'Everyday Runner',
                'slug' => 'everyday-runner',
                'description' => 'A light, breathable sneaker for daily movement.',
                'price_cents' => 12900,
                'compare_at_price_cents' => 15900,
                'rating' => 4.7,
                'review_count' => 128,
                'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'EVR-RED-42', 'size' => '42', 'color' => 'Red', 'stock' => 24],
                    ['sku' => 'EVR-RED-43', 'size' => '43', 'color' => 'Red', 'stock' => 18],
                ],
            ],
            [
                'brand' => 'atlas',
                'categories' => ['apparel'],
                'name' => 'Field Jacket',
                'slug' => 'field-jacket',
                'description' => 'A durable cotton jacket with clean utility pockets.',
                'price_cents' => 18900,
                'compare_at_price_cents' => null,
                'rating' => 4.5,
                'review_count' => 64,
                'image' => 'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'FLD-OLV-M', 'size' => 'M', 'color' => 'Olive', 'stock' => 12],
                    ['sku' => 'FLD-OLV-L', 'size' => 'L', 'color' => 'Olive', 'stock' => 9],
                ],
            ],
            [
                'brand' => 'luma',
                'categories' => ['accessories'],
                'name' => 'Canvas Tote',
                'slug' => 'canvas-tote',
                'description' => 'A structured everyday tote with reinforced handles.',
                'price_cents' => 4900,
                'compare_at_price_cents' => 6900,
                'rating' => 4.8,
                'review_count' => 92,
                'image' => 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'TOT-NAT-OS', 'size' => 'One size', 'color' => 'Natural', 'stock' => 35],
                ],
            ],
            [
                'brand' => 'northline',
                'categories' => ['apparel'],
                'name' => 'Merino Crew Sweater',
                'slug' => 'merino-crew-sweater',
                'description' => 'A soft merino-blend sweater with a clean everyday fit.',
                'price_cents' => 9900,
                'compare_at_price_cents' => 12900,
                'rating' => 4.6,
                'review_count' => 77,
                'image' => 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'MER-GRY-M', 'size' => 'M', 'color' => 'Grey', 'stock' => 20],
                    ['sku' => 'MER-GRY-L', 'size' => 'L', 'color' => 'Grey', 'stock' => 16],
                ],
            ],
            [
                'brand' => 'atlas',
                'categories' => ['accessories'],
                'name' => 'Trail Backpack',
                'slug' => 'trail-backpack',
                'description' => 'A weather-resistant backpack with laptop storage and bottle pockets.',
                'price_cents' => 11900,
                'compare_at_price_cents' => null,
                'rating' => 4.9,
                'review_count' => 141,
                'image' => 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'BPK-BLK-OS', 'size' => 'One size', 'color' => 'Black', 'stock' => 28],
                ],
            ],
            [
                'brand' => 'luma',
                'categories' => ['apparel'],
                'name' => 'Ribbed Knit Dress',
                'slug' => 'ribbed-knit-dress',
                'description' => 'A fitted ribbed knit dress with stretch and a polished silhouette.',
                'price_cents' => 13900,
                'compare_at_price_cents' => 16900,
                'rating' => 4.4,
                'review_count' => 58,
                'image' => 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'DRS-BLK-S', 'size' => 'S', 'color' => 'Black', 'stock' => 11],
                    ['sku' => 'DRS-BLK-M', 'size' => 'M', 'color' => 'Black', 'stock' => 14],
                ],
            ],
            [
                'brand' => 'northline',
                'categories' => ['sneakers'],
                'name' => 'Court Low Sneaker',
                'slug' => 'court-low-sneaker',
                'description' => 'A minimalist leather low-top sneaker for everyday wear.',
                'price_cents' => 14900,
                'compare_at_price_cents' => null,
                'rating' => 4.7,
                'review_count' => 102,
                'image' => 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'CRT-WHT-41', 'size' => '41', 'color' => 'White', 'stock' => 18],
                    ['sku' => 'CRT-WHT-42', 'size' => '42', 'color' => 'White', 'stock' => 22],
                ],
            ],
            [
                'brand' => 'atlas',
                'categories' => ['apparel'],
                'name' => 'Utility Chino',
                'slug' => 'utility-chino',
                'description' => 'A tapered chino with stretch twill and reinforced pockets.',
                'price_cents' => 8900,
                'compare_at_price_cents' => 10900,
                'rating' => 4.3,
                'review_count' => 46,
                'image' => 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'CHN-KHK-32', 'size' => '32', 'color' => 'Khaki', 'stock' => 15],
                    ['sku' => 'CHN-KHK-34', 'size' => '34', 'color' => 'Khaki', 'stock' => 13],
                ],
            ],
            [
                'brand' => 'luma',
                'categories' => ['accessories'],
                'name' => 'Leather Card Holder',
                'slug' => 'leather-card-holder',
                'description' => 'A slim card holder made from grained leather.',
                'price_cents' => 3900,
                'compare_at_price_cents' => null,
                'rating' => 4.5,
                'review_count' => 83,
                'image' => 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'CRD-TAN-OS', 'size' => 'One size', 'color' => 'Tan', 'stock' => 40],
                ],
            ],
            [
                'brand' => 'northline',
                'categories' => ['apparel'],
                'name' => 'Oxford Shirt',
                'slug' => 'oxford-shirt',
                'description' => 'A crisp button-down shirt cut from breathable cotton oxford.',
                'price_cents' => 7900,
                'compare_at_price_cents' => 9900,
                'rating' => 4.6,
                'review_count' => 115,
                'image' => 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'OXF-BLU-M', 'size' => 'M', 'color' => 'Blue', 'stock' => 21],
                    ['sku' => 'OXF-BLU-L', 'size' => 'L', 'color' => 'Blue', 'stock' => 19],
                ],
            ],
            [
                'brand' => 'atlas',
                'categories' => ['sneakers'],
                'name' => 'Hiker Mid Boot',
                'slug' => 'hiker-mid-boot',
                'description' => 'A cushioned mid boot built for wet streets and weekend trails.',
                'price_cents' => 17900,
                'compare_at_price_cents' => 21900,
                'rating' => 4.8,
                'review_count' => 88,
                'image' => 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'HIK-BRN-42', 'size' => '42', 'color' => 'Brown', 'stock' => 10],
                    ['sku' => 'HIK-BRN-43', 'size' => '43', 'color' => 'Brown', 'stock' => 8],
                ],
            ],
            [
                'brand' => 'luma',
                'categories' => ['apparel'],
                'name' => 'Linen Wide Pant',
                'slug' => 'linen-wide-pant',
                'description' => 'A relaxed linen pant with a breathable drape.',
                'price_cents' => 9500,
                'compare_at_price_cents' => null,
                'rating' => 4.4,
                'review_count' => 39,
                'image' => 'https://images.unsplash.com/photo-1506629905607-d9f297d2312d?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'LIN-NAT-S', 'size' => 'S', 'color' => 'Natural', 'stock' => 12],
                    ['sku' => 'LIN-NAT-M', 'size' => 'M', 'color' => 'Natural', 'stock' => 17],
                ],
            ],
            [
                'brand' => 'northline',
                'categories' => ['accessories'],
                'name' => 'Wool Beanie',
                'slug' => 'wool-beanie',
                'description' => 'A warm ribbed beanie made for cold commutes.',
                'price_cents' => 2900,
                'compare_at_price_cents' => 3900,
                'rating' => 4.5,
                'review_count' => 73,
                'image' => 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'BEN-GRN-OS', 'size' => 'One size', 'color' => 'Green', 'stock' => 44],
                ],
            ],
            [
                'brand' => 'atlas',
                'categories' => ['apparel'],
                'name' => 'Heavyweight Hoodie',
                'slug' => 'heavyweight-hoodie',
                'description' => 'A brushed fleece hoodie with a structured heavyweight feel.',
                'price_cents' => 8500,
                'compare_at_price_cents' => 10500,
                'rating' => 4.7,
                'review_count' => 121,
                'image' => 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'HDY-NVY-M', 'size' => 'M', 'color' => 'Navy', 'stock' => 19],
                    ['sku' => 'HDY-NVY-L', 'size' => 'L', 'color' => 'Navy', 'stock' => 16],
                ],
            ],
            [
                'brand' => 'luma',
                'categories' => ['accessories'],
                'name' => 'Silk Scarf',
                'slug' => 'silk-scarf',
                'description' => 'A lightweight silk scarf with a soft geometric print.',
                'price_cents' => 5900,
                'compare_at_price_cents' => null,
                'rating' => 4.6,
                'review_count' => 54,
                'image' => 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'SCF-PRT-OS', 'size' => 'One size', 'color' => 'Print', 'stock' => 26],
                ],
            ],
            [
                'brand' => 'northline',
                'categories' => ['apparel'],
                'name' => 'Denim Overshirt',
                'slug' => 'denim-overshirt',
                'description' => 'A midweight denim overshirt designed for layering.',
                'price_cents' => 10900,
                'compare_at_price_cents' => 13900,
                'rating' => 4.4,
                'review_count' => 49,
                'image' => 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'DNS-IND-M', 'size' => 'M', 'color' => 'Indigo', 'stock' => 14],
                    ['sku' => 'DNS-IND-L', 'size' => 'L', 'color' => 'Indigo', 'stock' => 12],
                ],
            ],
            [
                'brand' => 'atlas',
                'categories' => ['accessories'],
                'name' => 'Commuter Cap',
                'slug' => 'commuter-cap',
                'description' => 'A low-profile cap with moisture-wicking lining.',
                'price_cents' => 3500,
                'compare_at_price_cents' => null,
                'rating' => 4.2,
                'review_count' => 37,
                'image' => 'https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'CAP-BLK-OS', 'size' => 'One size', 'color' => 'Black', 'stock' => 32],
                ],
            ],
            [
                'brand' => 'luma',
                'categories' => ['sneakers'],
                'name' => 'Platform Slip-On',
                'slug' => 'platform-slip-on',
                'description' => 'A comfortable slip-on sneaker with a subtle platform sole.',
                'price_cents' => 9900,
                'compare_at_price_cents' => 11900,
                'rating' => 4.5,
                'review_count' => 68,
                'image' => 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'PLT-BGE-39', 'size' => '39', 'color' => 'Beige', 'stock' => 13],
                    ['sku' => 'PLT-BGE-40', 'size' => '40', 'color' => 'Beige', 'stock' => 15],
                ],
            ],
            [
                'brand' => 'northline',
                'categories' => ['apparel'],
                'name' => 'Pique Polo',
                'slug' => 'pique-polo',
                'description' => 'A breathable cotton pique polo with a tailored collar.',
                'price_cents' => 5900,
                'compare_at_price_cents' => 7900,
                'rating' => 4.3,
                'review_count' => 81,
                'image' => 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'POL-WHT-M', 'size' => 'M', 'color' => 'White', 'stock' => 25],
                    ['sku' => 'POL-WHT-L', 'size' => 'L', 'color' => 'White', 'stock' => 21],
                ],
            ],
            [
                'brand' => 'atlas',
                'categories' => ['accessories'],
                'name' => 'Weekender Duffel',
                'slug' => 'weekender-duffel',
                'description' => 'A roomy canvas duffel with leather trim for short trips.',
                'price_cents' => 13900,
                'compare_at_price_cents' => 16900,
                'rating' => 4.8,
                'review_count' => 97,
                'image' => 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
                'variants' => [
                    ['sku' => 'DUF-KHK-OS', 'size' => 'One size', 'color' => 'Khaki', 'stock' => 18],
                ],
            ],
        ];

        foreach ($products as $productData) {
            $product = Product::query()->updateOrCreate([
                'slug' => $productData['slug'],
            ], [
                'brand_id' => $brands[$productData['brand']]->id,
                'name' => $productData['name'],
                'description' => $productData['description'],
                'price_cents' => $productData['price_cents'],
                'compare_at_price_cents' => $productData['compare_at_price_cents'],
                'currency' => 'USD',
                'rating' => $productData['rating'],
                'review_count' => $productData['review_count'],
                'is_active' => true,
                'is_featured' => true,
            ]);

            $product->categories()->sync(collect($productData['categories'])->map(fn (string $slug) => $categories[$slug]->id));
            $product->images()->updateOrCreate([
                'path' => $productData['image'],
            ], [
                'alt_text' => $productData['name'],
                'is_primary' => true,
                'position' => 0,
            ]);

            foreach ($productData['variants'] as $variant) {
                $product->variants()->updateOrCreate(['sku' => $variant['sku']], $variant + ['is_active' => true]);
            }
        }
    }
}
