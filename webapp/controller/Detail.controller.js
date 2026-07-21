sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, History, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("com.demo.odataconsumption.controller.Detail", {

        onInit: function () {

            this.getOwnerComponent()
                .getRouter()
                .getRoute("RouteDetail")
                .attachPatternMatched(this._onObjectMatched, this);

        },

        _onObjectMatched: function (oEvent) {

            var sCategoryId = oEvent.getParameter("arguments").categoryId;

            var oTable = this.byId("productTable");
            var oBinding = oTable.getBinding("items");

            var oFilter = new Filter(
                "CategoryID",
                FilterOperator.EQ,
                parseInt(sCategoryId, 10)
            );

            oBinding.filter([oFilter]);

        },

        onNavBack: function () {

            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent()
                    .getRouter()
                    .navTo("RouteView1", {}, true);
            }

        }

    });

});