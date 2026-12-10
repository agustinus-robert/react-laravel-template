<?php

use Illuminate\Support\Facades\Route;
use Modules\Dummy\App\Http\Controllers\Api\DummyApi;

Route::prefix('api')
    ->middleware(['api', 'auth:api'])
    ->group(function () {
        Route::resource('dummy', DummyApi::class);
    });