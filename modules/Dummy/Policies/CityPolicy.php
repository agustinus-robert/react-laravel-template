<?php

namespace Modules\Dummy\Policies;

use App\Models\User;
use Modules\Dummy\App\Models\City;

class CityPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermission('user.view', 'read');
    }

    public function view(User $user, City $city): bool
    {
        return $user->hasPermission('city', 'read');
    }

    public function create(User $user): bool
    {
        return $user->hasPermission('city', 'create');
    }

    public function update(User $user, City $city): bool
    {
        return $user->hasPermission('city', 'update');
    }

    public function delete(User $user, City $city): bool
    {
        return $user->hasPermission('city', 'delete');
    }
}