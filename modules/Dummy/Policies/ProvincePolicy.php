<?php

namespace Modules\Dummy\Policies;

use App\Models\User;
use Modules\Dummy\App\Models\Province;

class ProvincePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermission('province', 'read');
    }

    public function view(User $user, Province $province): bool
    {
        return $user->hasPermission('province', 'read');
    }

    public function create(User $user): bool
    {
        return $user->hasPermission('province', 'create');
    }

    public function update(User $user, Province $province): bool
    {
        return $user->hasPermission('province', 'update');
    }

    public function delete(User $user, Province $province): bool
    {
        return $user->hasPermission('province', 'delete');
    }
}