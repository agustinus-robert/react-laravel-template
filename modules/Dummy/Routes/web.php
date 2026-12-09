<?php

use Illuminate\Support\Facades\Route;
use Modules\Dummy\App\Http\Controllers\DummyController;

Route::middleware('web')
    ->group(function () {
        Route::resource('dummy', DummyController::class);
        Route::delete('buld-destroy', [DummyController::class, 'bulkDestroy'])->name('dummy.bulk-destroy');
    });