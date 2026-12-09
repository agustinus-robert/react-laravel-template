<?php

namespace Modules\Dummy\App\Http\Controllers;

use Illuminate\Routing\Controller;
use Modules\Dummy\Events\ProvinceEvent;
use Modules\Dummy\App\Models\Dummy;
use Inertia\Inertia;

class DummyController extends Controller
{
    public function index(){
        $dummyCity = Dummy::paginate(10);
        
        return Inertia::render('dummy/example1/index', [
            'cities' => $dummyCity->getCollection()->map(function ($city) {
                return [
                    'value' => [
                        'id' => $city->id,
                        'province' => $city->province,
                        'type' => $city->type,
                        'city_name' => $city->city_name,
                        'postal_code' => $city->postal_code,
                    ],
                ];
            })->values(),
            'pagination' => [
                'current_page' => $dummyCity->currentPage(),
                'last_page' => $dummyCity->lastPage(),
                'from' => $dummyCity->firstItem(),
                'total' => $dummyCity->total(),
                'next_page' => $dummyCity->nextPageUrl(),
                'before_page' => $dummyCity->previousPageUrl()
            ],
        ]);
    }

    public function create(){
        return Inertia::render('dummy/example1/from');
    }

    public function store()
    {
        event(new ProvinceEvent(
            'created',
            [
                'key' => 'coba',
            ]
        ));

        return response()->json([
            'success' => true,
        ]);
    }
    public function edit(){

    }

    public function destroy(){
        return redirect()
            ->route('dummy.index')
            ->with('success', 'Data berhasil ditambahkan');
    }

    public function bulkDestory(){
        return redirect()
            ->route('dummy.index')
            ->with('success', 'Data berhasil ditambahkan');
    }
}