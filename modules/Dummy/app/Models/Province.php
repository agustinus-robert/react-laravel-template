<?php

namespace Modules\Dummy\App\Models;

use Illuminate\Database\Eloquent\Model;

class Province extends Model
{
    public $table = "location_province";
    protected $guarded = [];

    public function city(){
        return $this->hasMany(City::class);
    }
}