<?php

use Illuminate\Support\Facades\Route;
use Modules\Dummy\Controllers\DummyController;

Route::middleware('web')
    ->group(function () {
        Route::resource('dummy', DummyController::class);
    });