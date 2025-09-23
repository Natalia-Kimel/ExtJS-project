Ext.define("ExtJS-project.view.product.ProductList", {
  extend: "Ext.Panel",
  xtype: "productlist",

  requires: [
    "ExtJS-project.view.product.ProductListController",
    "ExtJS-project.store.Products",
  ],

  controller: "productlist",

  layout: "fit",

  items: [
    {
      xtype: "panel",
      layout: "border",
      items: [
        {
          xtype: "panel",
          region: "north",
          height: 80,
          layout: {
            type: "hbox",
            align: "middle",
          },
          bodyPadding: 10,
          items: [
            {
              xtype: "textfield",
              fieldLabel: "ID товара",
              reference: "idFilter",
              width: 200,
              margin: "0 10 0 0",
              listeners: {
                specialkey: "onFilterSpecialKey",
              },
            },
            {
              xtype: "textfield",
              fieldLabel: "Описание",
              reference: "descriptionFilter",
              width: 300,
              listeners: {
                specialkey: "onFilterSpecialKey",
              },
            },
          ],
        },
        {
          xtype: "grid",
          reference: "productGrid",
          region: "center",
          store: {
            type: "products",
          },
          columns: [
            {
              text: "ID",
              dataIndex: "id",
              width: 80,
            },
            {
              text: "Имя",
              dataIndex: "name",
              flex: 1,
              renderer: function (value, metaData, record) {
                metaData.style =
                  "cursor: pointer; color: #007bff; text-decoration: underline;";
                return value;
              },
            },
            {
              text: "Описание",
              dataIndex: "description",
              flex: 2,
            },
            {
              text: "Цена",
              dataIndex: "price",
              width: 120,
              renderer: function (value) {
                return Ext.util.Format.number(value, "0,000.00") + " ₽";
              },
            },
            {
              text: "Кол-во",
              dataIndex: "quantity",
              width: 100,
              renderer: function (value, metaData) {
                if (value === 0) {
                  metaData.style = "background-color: #ffcccc;";
                }
                return value;
              },
            },
          ],
        },
      ],
    },
  ],
});
