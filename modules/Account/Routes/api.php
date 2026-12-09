<?php

use Illuminate\Support\Facades\Route;
use Modules\Account\Controllers\Api\AccountController;
use Modules\Account\Controllers\Api\AuthController;


Route::post('/login', [AuthController::class, 'login']);
Route::prefix('account')
    ->middleware('auth:api')
    ->group(function () {
        Route::get('/account-api', [AccountController::class, 'index']);
    });