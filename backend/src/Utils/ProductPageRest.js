// rest/ProductosPageREST.js
export default function ProductosPageREST(pageInstance) {
  return {
    items: pageInstance.items,
    total: pageInstance.total,
    page: pageInstance.page,
    size: pageInstance.size,
    pages: pageInstance.pages
  };
}
