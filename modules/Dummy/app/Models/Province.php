<?php

namespace Modules\Dummy\App\Models;

use Illuminate\Database\Eloquent\Model;

class Province extends Model
{
    public $table = "location_province";

    public $timestamps = false;
    protected $guarded = [];

    public function city(){
        return $this->hasMany(City::class);
    }
}