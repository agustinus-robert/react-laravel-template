<?php

namespace Modules\Dummy\App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\Dummy\App\Models\Dummy;
use Modules\Dummy\App\Http\Resources\DummyResource;

class DummyApi extends Controller
{
    public function index()
    {
        $dummies = Dummy::latest()->paginate(10);

        return DummyResource::collection($dummies);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'province' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'city_name' => 'required|string|max:255',
            'postal_code' => 'nullable|string|max:10',
        ]);

        $dummy = Dummy::create($validated);

        return (new DummyResource($dummy))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Dummy $dummy)
    {
        return new DummyResource($dummy);
    }

    public function update(Request $request, Dummy $dummy)
    {
        $validated = $request->validate([
            'province' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|string|max:255',
            'city_name' => 'sometimes|required|string|max:255',
            'postal_code' => 'sometimes|nullable|string|max:10',
        ]);

        $dummy->update($validated);

        return new DummyResource($dummy);
    }

    public function destroy(Dummy $dummy)
    {
        $dummy->delete();

        return response()->noContent();
    }
}