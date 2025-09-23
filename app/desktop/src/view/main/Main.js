Ext.define("ExtJS-project.view.main.Main", {
  extend: "Ext.Container",
  xtype: "mainview",

  requires: [
    "ExtJS-project.view.main.MainController",
    "ExtJS-project.view.login.Login",
  ],

  controller: "main",

  layout: "card",

  items: [
    {
      xtype: "login",
    },
  ],
});
