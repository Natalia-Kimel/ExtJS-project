Ext.define("ExtJS-project.view.product.ProductCard", {
  extend: "Ext.window.Window",
  xtype: "productcard",

  requires: ["ExtJS-project.view.product.ProductCardController"],

  controller: "productcard",

  title: "Карточка товара",
  modal: true,
  width: 400,
  height: 300,
  layout: "fit",
  resizable: false,

  config: {
    record: null,
  },

  items: [
    {
      xtype: "form",
      reference: "productForm",
      bodyPadding: 10,
      scrollable: true,
      layout: "anchor",
      defaults: {
        anchor: "100%",
        margin: "5 0",
      },
      items: [
        {
          xtype: "displayfield",
          name: "id",
          fieldLabel: "ID",
        },
        {
          xtype: "displayfield",
          name: "name",
          fieldLabel: "Имя",
        },
        {
          xtype: "displayfield",
          name: "description",
          fieldLabel: "Описание",
        },
        {
          xtype: "numberfield",
          name: "price",
          fieldLabel: "Цена",
          minValue: 0,
          allowDecimals: true,
          decimalPrecision: 2,
          allowBlank: false,
          step: 0.01,
          reference: "priceField",
          listeners: {
            change: "onFieldChange",
          },
        },
        {
          xtype: "numberfield",
          name: "quantity",
          fieldLabel: "Кол-во",
          minValue: 0,
          allowDecimals: false,
          allowBlank: false,
          step: 1,
          reference: "quantityField",
          listeners: {
            change: "onFieldChange",
          },
        },
      ],
    },
  ],

  buttons: [
    {
      text: "Отмена",
      handler: "onCancel",
    },
    {
      text: "Сохранить",
      handler: "onSave",
      reference: "saveButton",
    },
  ],

  initComponent: function () {
    this.callParent();

    if (this.record) {
      this.loadRecord();
    }
  },

  loadRecord: function () {
    const form = this.down("form");
    form.loadRecord(this.record);

    this.originalPrice = this.record.get("price");
    this.originalQuantity = this.record.get("quantity");

    this.lookupReference("saveButton").setDisabled(true);
  },
});
