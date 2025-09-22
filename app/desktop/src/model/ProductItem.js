Ext.define('ExtJS-project.model.ProductItem', {
  extend: 'Ext.data.Model',
  
  fields: [
      {
          name: 'id',
          type: 'int',
          allowNull: false
      },
      {
          name: 'name',
          type: 'string',
          allowNull: false
      },
      {
          name: 'description',
          type: 'string'
      },
      {
          name: 'price',
          type: 'float',
          defaultValue: 0
      },
      {
          name: 'quantity',
          type: 'int',
          defaultValue: 0
      }
  ]
});
