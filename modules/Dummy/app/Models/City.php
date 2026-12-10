<?php

namespace Modules\Dummy\App\Models;

use Illuminate\Database\Eloquent\Model;

class City extends Model
{
    public $table = "location_city";
    protected $guarded = [];

    public function province(){
        return $this->belongsTo(Province::class);
    }
}