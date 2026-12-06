<?php

namespace Modules\Account\Controllers\Api;

use OpenApi\Attributes as OA;

class AccountController
{
    #[OA\Get(
        path: '/api/accounts',
        tags: ['Account'],
        summary: 'Menampilkan daftar account',
        responses: [
            new OA\Response(
                response: 200,
                description: 'Berhasil mengambil data account'
            )
        ]
    )]
    public function index()
    {
        //
    }
}