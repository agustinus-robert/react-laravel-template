<?php

namespace Modules\Dummy\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ProvinceEvent implements ShouldBroadcast
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public string $action,
        public array $dummy
    ) {}

    public function broadcastOn(): array
    {
        return [
            new Channel('dummy'),
        ];
    }

    public function broadcastAs(): string
    {
        return 'dummy.' . $this->action;
    }
}