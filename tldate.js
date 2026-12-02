export class TlDate {
    
    constructor(year, month) {
        validate();

        this.year = year;
        this.month = month;

        function validate() {
            if (!Number.isInteger(year)) {
                throw new RangeError(`Invalid year: ${year}`);
            }

            if (!Number.isInteger(month) || month < 1 || month > 12) {
                throw new RangeError(`Invalid month: ${month}`);
            }
        }
    }

    to_months() {
        return this.year * 12 + this.month;
    }

    copy() {
        return new TlDate(this.year, this.month);
    }

    toString() {
        return `${this.year}-${String(this.month).padStart(2, "0")}`;
    }
}
