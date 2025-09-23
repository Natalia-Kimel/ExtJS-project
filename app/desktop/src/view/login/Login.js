Ext.define("ExtJS-project.view.login.Login", {
  extend: "Ext.Panel",
  xtype: "login",

  requires: ["ExtJS-project.view.login.LoginController"],

  controller: "login",

  layout: {
    type: "vbox",
    align: "center",
    pack: "center",
  },

  cls: "login-panel",

  items: [
    {
      xtype: "panel",
      title: "Вход в систему",
      bodyPadding: 20,
      width: 400,
      layout: "vbox",
      defaults: {
        width: "100%",
        margin: "10 0",
      },
      items: [
        {
          xtype: "textfield",
          name: "username",
          fieldLabel: "Логин",
          allowBlank: false,
          reference: "usernameField",
          listeners: {
            specialkey: "onEnter",
          },
        },
        {
          xtype: "textfield",
          name: "password",
          fieldLabel: "Пароль",
          inputType: "password",
          allowBlank: false,
          reference: "passwordField",
          listeners: {
            specialkey: "onEnter",
          },
        },
        {
          xtype: "button",
          text: "Вход",
          handler: "onLogin",
          type: "button",
          style: {
            background: "#fff",
          },
        },
      ],
    },
  ],
});
