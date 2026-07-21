sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("com.demo.odataconsumption.controller.View1", {

        onSearch: function (oEvent) {

            var sValue = oEvent.getParameter("newValue");
            var oTable = this.byId("categoryTable");
            var oBinding = oTable.getBinding("items");

            if (sValue) {
                var oFilter = new Filter(
                    "CategoryName",
                    FilterOperator.Contains,
                    sValue
                );

                oBinding.filter([oFilter]);
            } else {
                oBinding.filter([]);
            }
        },

        onItemPress: function (oEvent) {

    var oContext = oEvent.getSource().getBindingContext();
    var oData = oContext.getObject();

    this.getOwnerComponent()
        .getRouter()
        .navTo("RouteDetail", {
            categoryId: oData.CategoryID
        });

}

    });

});