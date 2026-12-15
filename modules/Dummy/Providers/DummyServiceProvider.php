<?php

namespace Modules\Dummy\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Gate;
use Modules\Dummy\App\Models\City;
use Modules\Dummy\App\Models\Province;
use Modules\Dummy\Policies\CityPolicy;
use Modules\Dummy\Policies\ProvincePolicy;

class DummyServiceProvider extends ServiceProvider
{
    protected string $modulePath;

    public function __construct($app)
    {
        parent::__construct($app);

        $this->modulePath = realpath(__DIR__ . '/..');
    }

    public function register(): void
    {
        $config = $this->modulePath . '/config/config.php';

        if (is_file($config)) {
            $this->mergeConfigFrom(
                $config,
                'dummy'
            );
        }
    }

    public function boot(): void
    {
        Gate::policy(City::class, CityPolicy::class);
        Gate::policy(Province::class, ProvincePolicy::class);

        $web = $this->modulePath . '/Routes/web.php';
        $api = $this->modulePath . '/Routes/api.php';

        if (is_file($web)) {
            $this->loadRoutesFrom($web);
        }

        if (is_file($api)) {
            $this->loadRoutesFrom($api);
        }

        $views = $this->modulePath . '/resources/views';

        if (is_dir($views)) {
            $this->loadViewsFrom(
                $views,
                'dummy'
            );
        }

        $migrations = $this->modulePath . '/database/migrations';

        if (is_dir($migrations)) {
            $this->loadMigrationsFrom($migrations);
        }
    }
}