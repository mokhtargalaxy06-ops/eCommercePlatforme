<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::findOrCreate('admin');
        $customerRole = Role::findOrCreate('customer');

        $admin = User::query()->firstOrCreate([
            'email' => 'admin@example.com',
        ], [
            'name' => 'Admin User',
            'password' => Hash::make('password'),
        ]);
        $admin->assignRole($adminRole);

        $customer = User::query()->firstOrCreate([
            'email' => 'test@example.com',
        ], [
            'name' => 'Test Customer',
            'password' => Hash::make('password'),
        ]);
        $customer->assignRole($customerRole);

        $this->call(ProductSeeder::class);
    }
}
