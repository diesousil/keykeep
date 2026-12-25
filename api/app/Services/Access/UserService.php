<?php

namespace App\Services\Access;

use App\Models\Access\User;
use App\Repositories\Access\UserRepository;
use App\Services\Service;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;

class UserService extends Service
{
    public function __construct(
        UserRepository $repository
    ) {
        parent::__construct($repository);
    }

    private function generateExpiration()
    {
        return ceil(config('jwt.ttl') / 60);
    }

    public function logout(): void
    {
        auth('api')->logout();
    }

    public function getCurrentUser()
    {
        return auth('api')->user();
    }

    public function login(array $data): array
    {
        $this->validator->validateLogin($data);

        $token = auth('api')->claims([])->attempt(
            [
                'email' => $data['email'],
                'password' => $data['password'],
            ]
        );

        if (! $token) {
            throw new AuthenticationException('Invalid username and/or password.');
        }

        return [
            'access_token' => $token,
            'user' => auth('api')->user(),
            'expires_in' => $this->generateExpiration() * 60,
        ];
    }

    public function register(array $data): array
    {
        $this->validator->validateRegister($data);

        $user = User::create([
            'name'     => $data['name'],
            'lastname' => $data['lastname'],
            'email'    => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        $token = auth('api')->claims([])->login($user);

        return [
            'access_token' => $token,
            'user'         => $user,
            'expires_in'   => $this->generateExpiration() * 60,
        ];
    }

    public function forgotPassword(array $data): void
    {
        $this->validator->validateForgotPassword($data);

        $status = Password::sendResetLink($data);

        if ($status !== Password::RESET_LINK_SENT) {
            throw new AuthenticationException(__($status));
        }
    }

    public function resetPassword(array $data): void
    {
        $this->validator->validateResetPassword($data);

        $status = Password::reset($data, function (User $user, string $password) {
            $user->forceFill([
                'password' => Hash::make($password),
            ])->save();
        });

        if ($status !== Password::PASSWORD_RESET) {
            throw new AuthenticationException(__($status));
        }
    }
}
