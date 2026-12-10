<?php

namespace Modules\Dummy\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCityRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'province' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'city_name' => 'required|string|max:255',
            'postal_code' => 'nullable|string|max:10',
        ];
    }

    public function messages(): array
    {
        return [
            'province.required' => 'Provinsi wajib diisi.',
            'province.string' => 'Provinsi harus berupa teks.',
            'province.max' => 'Provinsi maksimal 255 karakter.',

            'type.required' => 'Jenis wilayah wajib diisi.',
            'type.string' => 'Jenis wilayah harus berupa teks.',
            'type.max' => 'Jenis wilayah maksimal 255 karakter.',

            'city_name.required' => 'Nama kota wajib diisi.',
            'city_name.string' => 'Nama kota harus berupa teks.',
            'city_name.max' => 'Nama kota maksimal 255 karakter.',

            'postal_code.string' => 'Kode pos harus berupa teks.',
            'postal_code.max' => 'Kode pos maksimal 10 karakter.',
        ];
    }

    public function attributes(): array
    {
        return [
            'province' => 'provinsi',
            'type' => 'jenis wilayah',
            'city_name' => 'nama kota',
            'postal_code' => 'kode pos',
        ];
    }
}