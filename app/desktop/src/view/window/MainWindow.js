Ext.define("ExtJS-project.view.window.MainWindow", {
  extend: "Ext.Panel",
  xtype: "mainwindow",

  requires: [
    "ExtJS-project.view.window.MainWindowController",
    "ExtJS-project.view.product.ProductList",
  ],

  controller: "mainwindow",

  layout: "fit",

  items: [
    {
      xtype: "panel",
      layout: "border",
      items: [
        {
          xtype: "toolbar",
          region: "north",
          height: 50,
          items: [
            {
              text: "Товары",
              handler: "onProductsClick",
              ui: "default-small",
            },
            {
              text: "Выход",
              handler: "onLogout",
              ui: "default-small",
            },
          ],
        },
        {
          xtype: "tabpanel",
          reference: "mainTabs",
          region: "center",
          items: [],
        },
      ],
    },
  ],
});
