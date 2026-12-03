import { useEffect } from 'react';
import echo from '@/echo';

interface ProvinceEvent {
    dummy: {
        key: string;
    };
}

export default function DummyEvent() {
    useEffect(() => {
        echo.channel('dummy').listen('.dummy.created', (e: ProvinceEvent) => {
            console.log('Data baru:', e.dummy);
        });

        return () => {
            echo.leave('dummy');
        };
    }, []);

    return null;
}
