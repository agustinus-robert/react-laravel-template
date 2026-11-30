import type { Datatable } from './types';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Pencil, Trash, Download, Upload, Plus } from 'lucide-react';

export default function Datatable2({
    link,
    heading,
    theadcol,
    tbodycol,
    footer,
    excelExtra,
}: Datatable) {
    console.log(excelExtra);
    return (
        <div className="container-fluid py-3">
            <div className="card shadow-sm rounded-3 border-0">
                <div className="card-header bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-semibold">{heading?.head}</h5>

                    <div className="d-flex align-items-center gap-2">
                        {route().has(link.rname + '.export') &&
                            excelExtra?.[0]?.export == true && (
                                <Link
                                    href={route(link.rname + '.export')}
                                    className="btn btn-outline-success btn-sm"
                                >
                                    <Download size={16} className="me-2" />
                                    Export
                                </Link>
                            )}

                        {route().has(link.rname + '.import') &&
                            excelExtra?.[0]?.import == true && (
                                <Link
                                    href={route(link.rname + '.import')}
                                    className="btn btn-outline-secondary btn-sm"
                                >
                                    <Upload size={16} className="me-2" />
                                    Import
                                </Link>
                            )}

                        {((excelExtra?.[0]?.import &&
                            route().has(link.rname + '.import')) ||
                            (excelExtra?.[0]?.export &&
                                route().has(link.rname + '.export'))) && (
                            <div className="vr mx-2"></div>
                        )}

                        <Link
                            href={route(link.rname)}
                            className="btn btn-primary btn-sm"
                        >
                            <Plus size={16} className="me-2" />
                            Tambah
                        </Link>
                    </div>
                </div>

                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table-hover mb-0 table align-middle">
                            <thead className="table-light">
                                <tr>
                                    {theadcol?.map(function (col) {
                                        return (
                                            <th
                                                key={col.key}
                                                className="px-4 py-3 text-secondary small fw-semibold text-nowrap"
                                            >
                                                {col.value}
                                            </th>
                                        );
                                    })}
                                </tr>
                            </thead>

                            <tbody>
                                {tbodycol && tbodycol.length > 0 ? (
                                    tbodycol.map(function (row, index) {
                                        return (
                                            <tr key={row.key}>
                                                {theadcol?.map(function (col) {
                                                    return (
                                                        <td
                                                            key={col.key}
                                                            className="px-4 py-3 text-nowrap"
                                                        >
                                                            {String(col.key) ===
                                                            'id' ? (
                                                                <div className="d-flex gap-2">
                                                                    <Link
                                                                        className="btn btn-outline-warning btn-sm"
                                                                        href={route(
                                                                            link.rname,
                                                                            Number(
                                                                                row
                                                                                    .value
                                                                                    .id,
                                                                            ),
                                                                        )}
                                                                    >
                                                                        <Pencil
                                                                            className="me-2"
                                                                            size={
                                                                                18
                                                                            }
                                                                        />
                                                                        Edit
                                                                    </Link>

                                                                    <Link
                                                                        className="btn btn-outline-danger btn-sm"
                                                                        href={route(
                                                                            link.rname,
                                                                            Number(
                                                                                row
                                                                                    .value
                                                                                    .id,
                                                                            ),
                                                                        )}
                                                                    >
                                                                        <Trash
                                                                            className="me-2"
                                                                            size={
                                                                                18
                                                                            }
                                                                        />
                                                                        Delete
                                                                    </Link>
                                                                </div>
                                                            ) : String(
                                                                  col.key,
                                                              ) !== 'no' ? (
                                                                row.value[
                                                                    col.key
                                                                ]
                                                            ) : (
                                                                index + 1
                                                            )}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={theadcol?.length || 1}
                                            className="py-5 text-center"
                                        >
                                            <div className="text-muted">
                                                <div className="mb-2">
                                                    <i className="bi bi-inbox fs-2"></i>
                                                </div>
                                                <div className="fw-medium">
                                                    Belum ada data
                                                </div>
                                                <small>
                                                    Data belum tersedia untuk
                                                    ditampilkan.
                                                </small>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card-footer bg-white border-top px-4 py-3">
                    <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap">
                        <small className="text-muted">
                            Menampilkan {footer?.from ?? 0} dari{' '}
                            {footer?.total ?? 0} data
                        </small>

                        <div className="d-flex align-items-center gap-2">
                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary rounded-2"
                                disabled={!footer || footer.current_page <= 1}
                            >
                                <i className="bi bi-chevron-left me-1"></i>
                                Previous
                            </button>

                            <span className="small fw-semibold text-secondary px-2">
                                {footer?.current_page ?? 0} /{' '}
                                {footer?.last_page ?? 0}
                            </span>

                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary rounded-2"
                                disabled={
                                    !footer ||
                                    footer.current_page >= footer.last_page
                                }
                            >
                                Next
                                <i className="bi bi-chevron-right ms-1"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
