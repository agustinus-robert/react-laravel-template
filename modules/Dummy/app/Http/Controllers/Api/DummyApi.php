<?php

namespace Modules\Dummy\App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\Dummy\App\Http\Requests\StoreCityRequest;
use Modules\Dummy\App\Models\City;
use Modules\Dummy\App\Http\Resources\CityResource;

class DummyApi extends Controller
{
    public function index()
    {
        $dummies = City::with('provinceData')->paginate(10);

        return CityResource::collection($dummies)->additional([
            'success' => true,
            'code' => 200,
            'message' => 'Data retrieved successfully',
        ]);
    }

    public function store(StoreCityRequest $request)
    {
        $dummy = City::create($request->validated());

        return (new CityResource($dummy))
            ->additional([
                'success' => true,
                'code' => 201,
                'message' => 'Data created successfully',
            ])
            ->response()
            ->setStatusCode(201);
    }

    public function show(City $dummy)
    {
        return (new CityResource($dummy))->additional([
            'success' => true,
            'code' => 200,
            'message' => 'Data retrieved successfully',
        ]);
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

        return (new CityResource($dummy))->additional([
            'success' => true,
            'code' => 200,
            'message' => 'Data updated successfully',
        ]);
    }

    public function destroy(City $dummy)
    {
        $dummy->delete();

        return response()->json([
            'success' => true,
            'code' => 200,
            'message' => 'Data deleted successfully',
            'data' => null,
        ]);
    }
}
