import Datatable2 from '@/components/datatablev2/table';
import { no } from '@blocknote/core/locales';

interface Cities {
    value: {
        id: number;
        province: string;
        type: string;
        city_name: string;
        postal_code: number;
    };
}

interface PagePagination {
    current_page: number;
    last_page: number;
    from: number;
    total: number;
    next_page: string;
    before_page: string;
}

interface GetAll {
    cities: Cities[];
    pagination: PagePagination;
}

export default function Index({ cities, pagination }: GetAll) {
    let header = [
        { key: 'no', value: 'No' },
        {
            key: 'city_name',
            value: 'Nama Kota',
            render: (row: Record<string, any>) => (
                <span className="bg-primary text-white">{row.city_name}</span>
            ),
        },
        { key: 'province', value: 'Nama Provinsi' },
        { key: 'type', value: 'Tipe' },
        { key: 'id', value: 'Action' },
    ];

    let searchCol = [
        {
            col: 'name',
            label: 'Cari Nama',
            type: 'text',
            styling: 'col-md-4',
        },
        {
            col: 'province',
            label: 'Cari Provinsi',
            type: 'text',
            styling: 'col-md-3',
        },
        {
            col: 'type',
            label: 'Cari Tipe',
            type: 'select',
            data: {
                Kabupaten: 'Kabupaten',
                Kota: 'Kota',
            },
            styling: 'col-md-3',
        },
    ];

    let options = [
        {
            bulkDelete: true,
            excelExport: false,
            excelImport: false,
            inputRanged: true,
            formModal: false,
        },
    ];

    return (
        <Datatable2
            link={{ rname: 'dummy' }}
            heading={{ head: 'Blog' }}
            theadcol={header}
            tbodycol={cities}
            footer={{
                current_page: pagination.current_page,
                last_page: pagination.last_page,
                from: pagination.from,
                total: pagination.total,
                next_page: pagination.next_page,
                before_page: pagination.before_page,
            }}
            search={searchCol}
            options={options}
            // formModal={<DummyForm />}
        />
    );
}
