/*
 * 示例 1：纯白底区域擦除（填白）。适用于白底上的水印/文字，且目标区域与保留线稿无交叉。
 * 关键点：坐标经像素扫描确认边界；填充前解除背景图层锁定；输出 PNG 与 PSD 副本。
 * 使用前：替换 DIR 为本次任务目录绝对路径（含中文时可用 \uXXXX 转义）。
 */
(function () {
    var oldDialogs = app.displayDialogs;
    var oldUnits = app.preferences.rulerUnits;
    var previous = app.documents.length ? app.activeDocument : null;
    var doc = null;
    var DIR = "C:/work/ps-task";
    try {
        app.displayDialogs = DialogModes.NO;
        app.preferences.rulerUnits = Units.PIXELS;
        doc = app.open(new File(DIR + "/source.png"));
        var layer = doc.activeLayer;
        if (layer.isBackgroundLayer) layer.isBackgroundLayer = false;
        layer.allLocked = false;
        var paper = new SolidColor();
        paper.rgb.red = 255; paper.rgb.green = 255; paper.rgb.blue = 255;
        // 示例区域，使用前替换为实际测量坐标（选区右下边界为开区间）
        doc.selection.select([[100, 100], [300, 100], [300, 200], [100, 200]], SelectionType.REPLACE, 0, false);
        doc.selection.fill(paper);
        doc.selection.deselect();
        var psdOpts = new PhotoshopSaveOptions();
        psdOpts.layers = true;
        doc.saveAs(new File(DIR + "/output.psd"), psdOpts, true, Extension.LOWERCASE);
        doc.saveAs(new File(DIR + "/output.png"), new PNGSaveOptions(), true, Extension.LOWERCASE);
        if (!(new File(DIR + "/output.png")).exists) throw Error("Output missing");
        return "OK " + DIR;
    } finally {
        try {
            if (doc) doc.close(SaveOptions.DONOTSAVECHANGES);
        } finally {
            app.displayDialogs = oldDialogs;
            app.preferences.rulerUnits = oldUnits;
            if (previous) app.activeDocument = previous;
        }
    }
}());
