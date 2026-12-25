<?php

namespace App\Services\Access;

use App\Repositories\Access\UserRepository;
use App\Services\ServiceValidator;
use Illuminate\Support\Facades\Password;

class UserServiceValidator extends ServiceValidator
{
    public function __construct(
        UserRepository $repository
    ) {
        parent::__construct($repository);
    }

    public function validateLogin(array $data): void
    {
        $errorMessages = [];
        $user = $this->repository->getByEmail($data['email']);

        if (! $user) {
            $errorMessages[] = ['verification' => 'User not found'];
        } elseif (! $user->email_verified_at) {
            $errorMessages[] = ['verification' => 'User not verified'];
        }

        $this->throwErrors($errorMessages);
    }

    public function validateCreate(array $data): void
    {
        // Validation is handled by RegisterRequest
    }

    public function validateRegister(array $data): void
    {
        // Validation is handled by RegisterRequest
    }

    public function validateForgotPassword(array $data): void
    {
        // Validation is handled by ForgotPasswordRequest
    }

    public function validateResetPassword(array $data): void
    {
        $errorMessages = [];

        // Check if the token is valid for the given email
        $status = Password::validate($data);
        if ($status !== Password::TOKEN_VALID) {
            $errorMessages[] = ['token' => 'This password reset token is invalid or has expired.'];
        }

        $this->throwErrors($errorMessages);
    }

    public function validateEdit(array $data, int|string $id): void {}

    public function validateDelete(int|string $id): void {}
}
