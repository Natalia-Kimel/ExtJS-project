Ext.define("ExtJS-project.view.product.ProductListController", {
  extend: "Ext.app.ViewController",
  alias: "controller.productlist",

  init: function () {
    const grid = this.lookupReference("productGrid");
    if (grid) {
      grid.on("cellclick", this.onCellClick, this);
    }
  },

  onCellClick: function (view, cell, columnIndex, record, row, rowIndex, e) {
    const grid = this.lookupReference("productGrid");
    const columns = grid.getColumns();
    const column = columns[columnIndex];

    if (column && column.dataIndex === "name") {
      this.showProductCard(record);
    }
  },

  onFilterSpecialKey: function (field, e) {
    if (e.getKey() === e.ENTER) {
      this.applyFilters();
    }
  },

  applyFilters: function () {
    const grid = this.lookupReference("productGrid");
    const store = grid.getStore();
    const idFilter = this.lookupReference("idFilter").getValue();
    const descriptionFilter =
      this.lookupReference("descriptionFilter").getValue();

    store.clearFilter();

    if (idFilter) {
      store.addFilter({
        property: "id",
        value: parseInt(idFilter),
        operator: "=",
      });
    }

    if (descriptionFilter) {
      store.addFilter({
        property: "description",
        value: descriptionFilter,
        operator: "like",
      });
    }
  },

  onNameCellClick: function (
    view,
    cell,
    columnIndex,
    record,
    row,
    rowIndex,
    e
  ) {
    this.showProductCard(record);
  },

  showProductCard: function (record) {
    const card = Ext.create("ExtJS-project.view.product.ProductCard", {
      record: record,
    });

    card.show();
  },
});
