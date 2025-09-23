Ext.define("ExtJS-project.view.product.ProductCardController", {
  extend: "Ext.app.ViewController",
  alias: "controller.productcard",

  onFieldChange: function () {
    const view = this.getView();
    const currentPrice = this.lookupReference("priceField").getValue();
    const currentQuantity = this.lookupReference("quantityField").getValue();

    const hasChanges =
      currentPrice !== view.originalPrice ||
      currentQuantity !== view.originalQuantity;

    this.lookupReference("saveButton").setDisabled(!hasChanges);
  },

  onCancel: function () {
    this.getView().close();
  },

  onSave: function () {
    const view = this.getView();
    const form = this.lookupReference("productForm");
    const record = view.record;

    if (form.isValid()) {
      const currentPrice = this.lookupReference("priceField").getValue();
      const currentQuantity = this.lookupReference("quantityField").getValue();

      if (currentPrice < 0) {
        Ext.Msg.alert("Ошибка", "Цена не может быть отрицательной");
        return;
      }

      if (currentQuantity < 0) {
        Ext.Msg.alert("Ошибка", "Количество не может быть отрицательным");
        return;
      }

      if (!Number.isInteger(currentQuantity)) {
        Ext.Msg.alert("Ошибка", "Количество должно быть целым числом");
        return;
      }

      const hasChanges =
        currentPrice !== view.originalPrice ||
        currentQuantity !== view.originalQuantity;

      if (hasChanges) {
        Ext.Msg.confirm(
          "Сохранение изменений",
          `Обнаружены изменения в данных товара:<br/>
                     ${
                       currentPrice !== view.originalPrice
                         ? `Цена: ${view.originalPrice} → ${currentPrice}<br/>`
                         : ""
                     }
                     ${
                       currentQuantity !== view.originalQuantity
                         ? `Количество: ${view.originalQuantity} → ${currentQuantity}`
                         : ""
                     }
                     <br/>Сохранить изменения?`,
          function (button) {
            if (button === "yes") {
              record.set("price", currentPrice);
              record.set("quantity", currentQuantity);

              record.commit();

              Ext.Msg.alert("Успех", "Данные товара успешно сохранены");
              view.close();
            }
          }
        );
      } else {
        Ext.Msg.alert("Информация", "Данные не были изменены");
        view.close();
      }
    } else {
      Ext.Msg.alert("Ошибка", "Пожалуйста, исправьте ошибки в форме");
    }
  },
});
