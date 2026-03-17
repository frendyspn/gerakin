<?php

declare(strict_types=1);

if (!function_exists('isAssoc')) {
    /**
     * Determine if an array is associative.
     */
    function isAssoc(array $arr): bool
    {
        if ([] === $arr) return false;
        return array_keys($arr) !== range(0, count($arr) - 1);
    }
}
