<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;
use App\Support\Helper;

class ReadTokenFromCookie
{
    public function handle(Request $request, Closure $next)
    {
        if ($request->hasCookie(Helper::getCookieName())) {
            $token = $request->cookie(Helper::getCookieName());
            $request->headers->set('Authorization', 'Bearer ' . $token);
        }

        return $next($request);
    }
}
