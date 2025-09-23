Ext.define("ExtJS-project.view.window.MainWindowController", {
  extend: "Ext.app.ViewController",
  alias: "controller.mainwindow",

  onProductsClick: function () {
    const tabPanel = this.lookupReference("mainTabs");
    const tabCount = tabPanel.items.length + 1;

    const newTab = tabPanel.add({
      title: `Товары ${tabCount}`,
      closable: true,
      xtype: "productlist",
    });

    tabPanel.setActiveTab(newTab);
  },

  onLogout: function () {
    const tabPanel = this.lookupReference("mainTabs");
    tabPanel.removeAll();

    this.getView().up("mainview").getController().onLogout();
  },
});
