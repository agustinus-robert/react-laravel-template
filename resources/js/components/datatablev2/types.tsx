export interface Tlink {
    rname: string;
    param: number;
}

export interface Heading {
    head: string;
}

export interface TheadCol {
    key: string | number;
    value: any;
}

export interface TbodyCol {
    value: Record<string, string | number | boolean | null>;
}

export interface FooterTab {
    current_page: number;
    last_page: number;
    from: number | null;
    total: number;
    next_page: string;
    before_page: string;
}

export interface ExcelExtra {
    import: boolean;
    export: boolean;
}

export interface SearchCol {
    col: string;
    label: string;
    type: string;
    data?: Record<string, string | number>;
    styling: string;
}

export interface Datatable {
    link: Tlink;
    heading: Heading;
    theadcol: TheadCol[];
    tbodycol: TbodyCol[];
    footer: FooterTab;
    excelExtra?: ExcelExtra[];
    search?: SearchCol[];
}
