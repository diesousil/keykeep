<?php

namespace Database\Factories;

use App\Models\Credential\Credential;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Credential>
 */
class CredentialFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Generate a random encryption key for the credential
        $ckey = Str::random(32);

        return [
            'user_id' => User::factory(), // Create associated user
            'title' => fake()->sentence(3),
            'description' => fake()->sentence(),
            'url' => fake()->url(),
            'username' => fake()->userName(),
            'password' => fake()->password(), // This will be encrypted by the service layer
            'ckey' => $ckey,
            'observations' => fake()->sentence(),
        ];
    }
}
