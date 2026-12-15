<?php

namespace Modules\Dummy\App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Modules\Dummy\App\Http\Requests\CityRequest;
use Modules\Dummy\App\Models\City;
use Modules\Dummy\App\Http\Resources\CityResource;
use App\Http\Responses\ApiResponse;

class DummyApi extends Controller
{
    public function index()
    {
        $this->authorize('viewAny', City::class);
        $dummies = City::with('provinceData')->paginate(10);

        return ApiResponse::success(
            'Data berhasil ditemukan.',
            CityResource::collection($dummies)
        );
    }
    
    public function store(CityRequest $request)
    {
        $this->authorize('create', City::class);
        if (City::where('city_name', $request->city_name)->exists()) {
            return ApiResponse::error(
                'Nama kota sudah terdaftar.',
                409,
                [
                    'city_name' => $request->city_name,
                ]
            );
        }

        $dummy = City::create($request->validated());

        return ApiResponse::success(
            'Data berhasil ditambahkan.',
            new CityResource($dummy),
            201
        );
    }

    public function show(City $dummy)
    {
        $this->authorize('view', $dummy);
        return (new CityResource($dummy))->additional([
            'success' => true,
            'code' => 200,
            'message' => 'Data retrieved successfully',
        ]);
    }

    public function update(Request $request, City $dummy)
    {
        $this->authorize('update', $dummy);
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
        $this->authorize('delete', $dummy);
        $dummy->delete();

        return response()->json([
            'success' => true,
            'code' => 200,
            'message' => 'Data deleted successfully',
            'data' => null,
        ]);
    }
}
