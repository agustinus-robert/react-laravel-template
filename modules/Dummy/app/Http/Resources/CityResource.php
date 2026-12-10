<?php

namespace Modules\Dummy\App\Http\Resources;

use Illuminate\Http\Request;
use Modules\Dummy\App\Http\Resources\ProvinceResource;
use Illuminate\Http\Resources\Json\JsonResource;

class CityResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'province' => ProvinceResource::make($this->whenLoaded('provinceData')),
            'type' => $this->type,
            'city_name' => $this->city_name,
            'postal_code' => $this->postal_code
        ];
    }
}