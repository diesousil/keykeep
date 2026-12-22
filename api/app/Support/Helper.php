<?php

namespace App\Support;

class Helper
{
    public static function getCookieName(): string
    {
        return 'KkPtkn14412321_' . config('app.env');
    }
}
