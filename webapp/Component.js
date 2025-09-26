sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/logaligroup/INVOICES/model/Models",
    "sap/ui/model/resource/ResourceModel"
],
    /**
     * @param {typeof sap.ui.core.UIComponent} UIComponent
     * @param {typeof sap.ui.model.resource.ResourceModel} ResourceModel
     */

    function (UIComponent, Models, ResourceModel) {
        "use strict";

        return UIComponent.extend("com.logaligroup.INVOICES.Component", {

            metadata: {
                manifest: "json"
            },

            init: function () {
                //Call the init function of the parent
                UIComponent.prototype.init.apply(this, arguments);

                //Set data model on the view
                this.setModel(Models.createRecipient());

                //Set i18n model on th view
                var i18nModel = new ResourceModel({ bundleName: "com.logaligroup.INVOICES.i18n.i18n" });
                this.setModel(i18nModel, "i18n");
            }
        });
    }
);
