Ext.define("ExtJS-project.store.Products", {
  extend: "Ext.data.Store",

  alias: "store.products",
  model: "ExtJS-project.model.ProductItem",

  data: [
    {
      id: 1,
      name: "Laptop HP",
      description: "Высокопроизводительный ноутбук для работы",
      price: 75000.5,
      quantity: 5,
    },
    {
      id: 2,
      name: "Клавиатура",
      description: "Механическая клавиатура для программистов",
      price: 8500.0,
      quantity: 0,
    },
    {
      id: 3,
      name: "Мышь",
      description: "Беспроводная оптическая мышь",
      price: 2500.75,
      quantity: 12,
    },
    {
      id: 4,
      name: "Монитор",
      description: "24-дюймовый LED монитор",
      price: 18000.0,
      quantity: 3,
    },
    {
      id: 5,
      name: "Наушники",
      description: "Профессиональные наушники с шумоподавлением",
      price: 15000.25,
      quantity: 0,
    },
    {
      id: 6,
      name: "Веб-камера",
      description: "HD веб-камера для видеоконференций",
      price: 4500.0,
      quantity: 8,
    },
    {
      id: 7,
      name: "Принтер",
      description: "Лазерный черно-белый принтер",
      price: 12000.0,
      quantity: 2,
    },
    {
      id: 8,
      name: "Флешка",
      description: "USB накопитель 64GB",
      price: 1200.5,
      quantity: 25,
    },
  ],

  proxy: {
    type: "memory",
    reader: {
      type: "json",
    },
  },
});
