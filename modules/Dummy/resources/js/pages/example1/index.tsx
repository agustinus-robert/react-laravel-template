import Datatable2 from '@/components/datatablev2/table';
import { no } from '@blocknote/core/locales';

export default function Index() {
    let header = [
        { key: 'no', value: 'No' },
        { key: 'name', value: 'Nama' },
        { key: 'slug', value: 'Slug' },
        { key: 'id', value: 'Action' },
    ];

    let body = [
        {
            key: 1,
            value: {
                id: 1,
                name: 'Iphone XR',
                slug: 'iphone-xr',
            },
        },
        {
            key: 2,
            value: {
                id: 1,
                name: 'Iphone 11',
                slug: 'iphone-11',
            },
        },
    ];

    let excel = [
        {
            export: true,
            import: true,
        },
    ];

    let searchCol = [
        {
            col: 'name',
            label: 'Cari Nama',
            type: 'text',
            styling: 'col-md-4',
        },
        {
            col: 'slug',
            label: 'Cari Slug',
            type: 'text',
            styling: 'col-md-3',
        },
        {
            col: 'status',
            label: 'Cari Status',
            type: 'select',
            data: {
                1: 'pending',
                2: 'success',
                3: 'fail',
            },
            styling: 'col-md-3',
        },
    ];

    return (
        <Datatable2
            link={{ rname: 'dummy.index', param: 1 }}
            heading={{ head: 'Blog' }}
            theadcol={header}
            tbodycol={body}
            footer={{
                current_page: 1,
                last_page: 1,
                from: 0,
                total: 0,
            }}
            excelExtra={excel}
            search={searchCol}
        />
    );
}
