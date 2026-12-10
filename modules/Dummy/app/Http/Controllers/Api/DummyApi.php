<?php

namespace Modules\Dummy\App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\Dummy\App\Models\City;
use Modules\Dummy\App\Http\Resources\CityResource;

class DummyApi extends Controller
{
    public function index()
    {
        $dummies = City::with('province')->latest()->paginate(10);

        return CityResource::collection($dummies);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'province' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'city_name' => 'required|string|max:255',
            'postal_code' => 'nullable|string|max:10',
        ]);

        $dummy = City::create($validated);

        return (new CityResource($dummy))
            ->response()
            ->setStatusCode(201);
    }

    public function show(City $dummy)
    {
        return new CityResource($dummy);
    }

    public function update(Request $request, City $dummy)
    {
        $validated = $request->validate([
            'province' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|string|max:255',
            'city_name' => 'sometimes|required|string|max:255',
            'postal_code' => 'sometimes|nullable|string|max:10',
        ]);

        $dummy->update($validated);

        return new CityResource($dummy);
    }

    public function destroy(City $dummy)
    {
        $dummy->delete();

        return response()->noContent();
    }
}