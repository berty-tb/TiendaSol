export class Page {
    constructor({ items, total, page, size }) {
        this.items = items;
        this.total = total;
        this.page = page;
        this.size = size;

        const safeSize = size > 0 ? size : 1;
        this.totalPages = Math.max(1, Math.ceil(total / size));
        this.hasNext = page < this.totalPages;
        this.hasPrev = page > 1;
        this.nextPage = this.hasNext ? page + 1 : null;
        this.prevPage = this.hasPrev ? page - 1 : null;
    }
}
