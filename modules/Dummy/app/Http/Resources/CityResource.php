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
            'province' => new ProvinceResource($this->whenLoaded('province')),
            'type' => $this->type,
            'city_name' => $this->city_name,
            'postal_code' => $this->postal_code,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}