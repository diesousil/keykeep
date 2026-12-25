<?php

namespace App\Http\Controllers\Access;

use App\Http\Controllers\Controller;
use App\Http\Requests\Access\ForgotPasswordRequest;
use App\Http\Requests\Access\LoginRequest;
use App\Http\Requests\Access\RegisterRequest;
use App\Http\Requests\Access\ResetPasswordRequest;
use App\Services\Access\UserService;
use App\Support\Helper;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\JsonResponse;

class AccessController extends Controller
{
    public function login(LoginRequest $request, UserService $service)
    {
        $result = $service->login($request->validated());

        $cookie = $this->setCookie(
            Helper::getCookieName(),
            $result['access_token'],
            $result['expires_in']
        );

        return response()->json([
            'user' => $result['user'] ?? null,
            'message' => 'Logged in successfully',
        ])->withCookie($cookie);
    }

    public function register(RegisterRequest $request, UserService $service)
    {
        $result = $service->register($request->validated());

        $cookie = $this->setCookie(
            Helper::getCookieName(),
            $result['access_token'],
            $result['expires_in']
        );

        return response()->json([
            'user' => $result['user'] ?? null,
            'message' => 'Registered successfully',
        ])->withCookie($cookie);
    }

    public function logout(UserService $service): JsonResponse
    {
        $service->logout();

        $cookie = $this->setCookie(
            Helper::getCookieName(),
            '',
            -1
        );

        return response()->json(['message' => 'Logged out'])->withCookie($cookie);
    }

    public function me(UserService $service): JsonResponse
    {
        $user = $service->getCurrentUser();

        if (! $user) {
            return response()->json(['message' => 'User not authenticated'], 401);
        }

        return response()->json(['user' => $user]);
    }

    public function forgotPassword(ForgotPasswordRequest $request, UserService $service): JsonResponse
    {
        try {
            $service->forgotPassword($request->validated());

            return response()->json([
                'message' => 'Password reset link sent to your email',
            ]);
        } catch (AuthenticationException $e) {
            return response()->json([
                'message' => $e->getMessage(),
            ], 400);
        }
    }

    public function resetPassword(ResetPasswordRequest $request, UserService $service): JsonResponse
    {
        try {
            $service->resetPassword($request->validated());

            return response()->json([
                'message' => 'Password has been reset successfully',
            ]);
        } catch (AuthenticationException $e) {
            return response()->json([
                'message' => $e->getMessage(),
            ], 400);
        }
    }
}
