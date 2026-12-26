(function () {
    var oldDialogs = app.displayDialogs;
    var previous = app.documents.length ? app.activeDocument : null;
    var doc = null, check = null;
    var out = new Folder(Folder.desktop.fsName + "/PS-Test-" + new Date().getTime());
    if (out.exists || !out.create()) throw Error("Cannot create test directory");
    var psd = new File(out.fsName + "/test.psd");
    var png = new File(out.fsName + "/test.png");
    function fill(hex) {
        var color = new SolidColor();
        color.rgb.hexValue = hex;
        doc.selection.fill(color);
        doc.selection.deselect();
    }
    try {
        app.displayDialogs = DialogModes.NO;
        doc = app.documents.add(UnitValue(800,"px"), UnitValue(800,"px"), 72,
            "Local PS Test", NewDocumentMode.RGB, DocumentFill.TRANSPARENT);
        doc.activeLayer.name = "Blue";
        doc.selection.selectAll();
        fill("163656");
        doc.artLayers.add().name = "Gold";
        var px = function (n) { return UnitValue(n,"px"); };
        doc.selection.select([[px(200),px(200)],[px(600),px(200)],
                              [px(600),px(600)],[px(200),px(600)]]);
        fill("F9B943");
        var options = new PhotoshopSaveOptions();
        options.layers = true;
        doc.saveAs(psd, options, true, Extension.LOWERCASE);
        doc.saveAs(png, new PNGSaveOptions(), true, Extension.LOWERCASE);
        doc.close(SaveOptions.DONOTSAVECHANGES);
        doc = null;
        check = app.open(psd);
        if (check.layers.length !== 2 || check.width.as("px") !== 800 ||
            check.height.as("px") !== 800 || !png.exists || png.length < 1)
            throw Error("Output validation failed");
        return "PASS " + out.fsName;
    } finally {
        try {
            if (check) check.close(SaveOptions.DONOTSAVECHANGES);
            if (doc) doc.close(SaveOptions.DONOTSAVECHANGES);
        } finally {
            app.displayDialogs = oldDialogs;
            if (previous) app.activeDocument = previous;
        }
    }
}());
