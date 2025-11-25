// utils/Page.js
export default class Page {
  constructor({items, total, page = 1, size = 20}) {
    this.items = items;
    this.total = total;
    this.page = page;
    this.size = size;
    this.pages = Math.ceil(total / size);
  }
}
