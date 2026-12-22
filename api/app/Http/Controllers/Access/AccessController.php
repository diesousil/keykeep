<?php

namespace App\Http\Controllers\Access;

use App\Http\Controllers\Controller;
use App\Http\Requests\Access\LoginRequest;
use App\Services\Access\UserService;
use App\Support\Helper;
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
            'user' => $result['user'] ?? null, // opcional: retornar dados do usuário
            'message' => 'Logged in successfully'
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

        if (!$user) {
            return response()->json(['message' => 'User not authenticated'], 401);
        }

        return response()->json(['user' => $user]);
    }
}
