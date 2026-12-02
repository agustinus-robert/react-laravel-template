import React, { useState } from 'react';
import type { Datatable } from './types';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import type { ChangeEvent, FormElement } from '@/lib/types/form';
import { getData } from '@/lib/ajax';

import {
    Pencil,
    Trash,
    Download,
    Upload,
    Plus,
    Search,
    RefreshCcw,
} from 'lucide-react';
import { CURRENT_VERSION_ID } from '@blocknote/core';

export default function Datatable2({
    link,
    heading,
    theadcol,
    tbodycol,
    footer,
    excelExtra,
    search,
}: Datatable) {
    const [form, setForm] = useState<Record<string, string>>({});
    const [spinner, setSpinner] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    function handleChange(e: ChangeEvent) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    function select(
        label: string,
        attr: string,
        data: Record<string, string | number> = {},
        col: string = 'col-md-3',
    ) {
        return (
            <div className={col}>
                <label className="form-label small fw-semibold">{label}</label>
                <select
                    name={attr}
                    className="form-select"
                    value={form[attr] ?? ''}
                    onChange={handleChange}
                >
                    <option value="">Pilih {label}</option>

                    {Object.entries(data).map(function ([key, value]) {
                        return (
                            <option key={key} value={key}>
                                {value}
                            </option>
                        );
                    })}
                </select>
            </div>
        );
    }

    function inputer(label: string, attr: string, col?: string) {
        return (
            <div className={col}>
                <label className="form-label small fw-semibold">{label}</label>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Cari nama atau slug..."
                    value={form[attr] ?? ''}
                    onChange={handleChange}
                />
            </div>
        );
    }

    function date(label: string, attr: string, col?: string) {
        return (
            <div className={col}>
                <label className="form-label small fw-semibold">{label}</label>
                <input type="date" value={form[attr]} />
            </div>
        );
    }

    function handleSubmit(e: FormElement) {
        e.preventDefault();
        getData({
            routeName: String(link.rname),
            data: form,
            setSpinner,
            setErrors,
        });
    }

    return (
        <div className="container-fluid py-3">
            <div className="card shadow-sm rounded-3 border-0">
                <div className="card-header bg-dark border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-semibold text-white">
                        {heading?.head}
                    </h5>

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
                    {search && search.length > 0 && (
                        <form onSubmit={handleSubmit}>
                            <div className="bg-light p-3 mb-3 border">
                                <div className="row g-3 align-items-end">
                                    {search?.map(function (value, index) {
                                        return (
                                            <React.Fragment key={index}>
                                                {value?.type == 'text'
                                                    ? inputer(
                                                          value.label,
                                                          value.col,
                                                          value.styling,
                                                      )
                                                    : value?.type == 'select'
                                                      ? select(
                                                            value.label,
                                                            value.col,
                                                            value.data,
                                                            value.styling,
                                                        )
                                                      : date(
                                                            value.label,
                                                            value.col,
                                                            value.styling,
                                                        )}
                                            </React.Fragment>
                                        );
                                    })}

                                    <div className="col-md-2">
                                        <div className="d-flex gap-2">
                                            <button
                                                type="submit"
                                                className="btn btn-primary flex-fill"
                                            >
                                                <Search
                                                    className="me-2"
                                                    size={18}
                                                />
                                                Filter
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setForm({});
                                                    getData({
                                                        routeName: link.rname,
                                                        data: {},
                                                        setSpinner,
                                                        setErrors,
                                                    });
                                                }}
                                                className="btn btn-outline-secondary"
                                            >
                                                <RefreshCcw size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    )}

                    <div className="table-responsive border">
                        <table className="table-hover mb-0 table align-middle">
                            <thead className="table-light">
                                <tr>
                                    {theadcol?.map(function (col, idx) {
                                        return (
                                            <th
                                                key={idx}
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
                                            <tr key={index}>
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
                                                            ) : footer.current_page ===
                                                              1 ? (
                                                                index + 1
                                                            ) : (
                                                                10 *
                                                                    footer.current_page +
                                                                (index - 10) +
                                                                1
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
                            <Link
                                href={footer?.before_page ?? '#'}
                                type="button"
                                className="btn btn-sm btn-outline-secondary rounded-2"
                                disabled={!footer || footer.current_page <= 1}
                            >
                                <i className="bi bi-chevron-left me-1"></i>
                                Previous
                            </Link>

                            <span className="small fw-semibold text-secondary px-2">
                                {footer?.current_page ?? 0} /{' '}
                                {footer?.last_page ?? 0}
                            </span>

                            <Link
                                href={footer?.next_page ?? '#'}
                                type="button"
                                className="btn btn-sm btn-outline-secondary rounded-2"
                                disabled={
                                    !footer ||
                                    footer.current_page >= footer.last_page
                                }
                            >
                                Next
                                <i className="bi bi-chevron-right ms-1"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
