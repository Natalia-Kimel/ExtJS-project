Ext.define("ExtJS-project.view.login.LoginController", {
  extend: "Ext.app.ViewController",
  alias: "controller.login",

  onLogin: function () {
    const form = this.getView();
    const username = this.lookupReference("usernameField").getValue();
    const password = this.lookupReference("passwordField").getValue();

    if (username === "admin" && password === "padmin") {
      this.getView().up("mainview").getController().onLoginSuccess();
    } else {
      Ext.Msg.alert("Ошибка", "Неверный логин или пароль");
    }
  },

  onEnter: function (field, e) {
    if (e.getKey() === e.ENTER) {
      this.onLogin();
    }
  },
});
