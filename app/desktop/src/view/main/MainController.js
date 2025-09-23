Ext.define("ExtJS-project.view.main.MainController", {
  extend: "Ext.app.ViewController",
  alias: "controller.main",

  onLoginSuccess: function () {
    const view = this.getView();

    view.removeAll();
    view.add({
      xtype: "mainwindow",
    });
  },

  onLogout: function () {
    const view = this.getView();

    view.removeAll();
    view.add({
      xtype: "login",
    });
  },
});
