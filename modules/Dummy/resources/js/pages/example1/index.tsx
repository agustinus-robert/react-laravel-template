import Datatable2 from '@/components/datatablev2/table';

export default function Index() {
    return (
        <Datatable2
            link={{ rname: 'dummy.index', param: 1 }}
            heading={{ head: 'Blog' }}
            theadcol={[]}
            tbodycol={[]}
            footer={{
                current_page: 1,
                last_page: 1,
                from: 0,
                total: 0,
            }}
        />
    );
}
