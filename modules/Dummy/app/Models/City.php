<?php

namespace Modules\Dummy\App\Models;

use Illuminate\Database\Eloquent\Model;

class City extends Model
{
    public $table = "location_city";
    
    public $timestamps = false;
    protected $guarded = [];

    public function provinceData(){
        return $this->belongsTo(Province::class, 'province_id');
    }
}