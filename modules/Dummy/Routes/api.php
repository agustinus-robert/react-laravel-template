<?php

use Illuminate\Support\Facades\Route;
use Modules\Dummy\App\Http\Controllers\Api\DummyApi;

Route::middleware('api')
    ->group(function () {
        Route::resource('dummy-api', DummyApi::class);
    });