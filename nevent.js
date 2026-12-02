import { TlDate } from "./tldate.js";

export class NEvent {

    constructor(name, fn, fn_args, begin_year, begin_month, end_year, end_month) {
        this.name = name;

        this.fn = fn;
        this.fn_args = fn_args;

        this.begin_year = begin_year;
        this.begin_month = begin_month;

        this.end_year = end_year;
        this.end_month = end_month;
    }

    apply(node_state) {
        this.fn(node_state, this.fn_args);
    }

    is_within(year, month) {
        const position = new TlDate(year, month).to_months();
        const begin = new TlDate(this.begin_year, this.begin_month).to_months();
        const end = new TlDate(this.end_year, this.end_month).to_months();

        return position >= begin && position <= end;
    }

    toString() {        
        return `name: ${this.name}, begin: ${this.begin_year}-${String(this.begin_month).padStart(2, "0")}, end: ${this.end_year}-${String(this.end_month).padStart(2, "0")}`;
    }
}
