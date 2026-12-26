/*
 * 示例 2：擦除文字但保留穿过/紧贴文字的线条。
 * 思路：先选整个文字外接矩形，再减去线条轮廓多边形（逐行记录线条左右边缘，形成阶梯多边形），
 *       最后把剩余选区填白。线条像素保持原样不动。
 * 使用前：替换 DIR、fillRect 范围，并按实际图像测量生成 L / R 数组（每行一个像素索引，顶行对应 y0）。
 * 路径含中文时可用 \uXXXX 转义。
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
        // 示例数据：L / R 为线条在每一行的左右边缘像素索引，y0 为起始行
        var y0 = 100;
        var L = [50, 50, 50, 50];
        var R = [61, 61, 61, 61];
        // 1) 选中需要清除的整个区域
        doc.selection.select([[10, 90], [120, 90], [120, 120], [10, 120]], SelectionType.REPLACE, 0, false);
        // 2) 减去线条轮廓（像素索引 L..R 对应选区边界 [L, R+1]）
        var n = L.length, pts = [];
        pts.push([L[0], y0]);
        for (var i = 0; i < n; i++) {
            pts.push([R[i] + 1, y0 + i]);
            pts.push([R[i] + 1, y0 + i + 1]);
        }
        pts.push([L[n - 1], y0 + n]);
        for (var j = n - 1; j >= 0; j--) {
            pts.push([L[j], y0 + j]);
        }
        doc.selection.select(pts, SelectionType.DIMINISH, 0, false);
        // 3) 填白后取消选区
        doc.selection.fill(paper);
        doc.selection.deselect();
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
