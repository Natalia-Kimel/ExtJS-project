Ext.define("ExtJS-project.Application", {
  extend: "Ext.app.Application",
  name: "ExtJS-project",
  requires: ["ExtJS-project.*"],

  launch: function () {
    Ext.ariaWarn = Ext.emptyFn;
    Ext.getBody().removeCls("launching");
    var elem = document.getElementById("splash");
    elem.parentNode.removeChild(elem);

    Ext.Msg.buttonText = {
      yes: "Да",
      no: "Нет",
      ok: "Ок",
      cancel: "Отмена",
    };

    var whichView = "mainview";
    if (Ext.isClassic == true) {
      Ext.create({ xtype: whichView, plugins: "viewport" });
    } else {
      Ext.Viewport.add([{ xtype: whichView }]);
    }
  },
});
