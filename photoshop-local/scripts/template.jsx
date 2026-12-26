/*
 * 通用修图模板 —— 每次任务复制到任务目录后，按本次需求改 SRC / OUT 和 PROCESS 段。
 * 约定：路径用正斜杠；含中文等非 ASCII 字符的路径建议写成 \uXXXX 转义，避免编码问题；
 *       只在副本上操作；异常时也要恢复首选项/前景色/活动文档；不退出 PS、不动用户已打开的文档。
 * 注意：下面的路径是占位示例，使用前必须替换为实际任务目录的绝对路径。
 */
(function () {
    var oldDialogs = app.displayDialogs;
    var oldFG = app.foregroundColor;
    var previous = app.documents.length ? app.activeDocument : null;
    var doc = null;
    var SRC = "C:/work/ps-task/source.png";   // 改成 <任务目录>/source.<扩展名>
    var OUT = "C:/work/ps-task/output.png";   // 改成 <任务目录>/output.<格式>
    var px = function (n) { return UnitValue(n, "px"); };
    try {
        app.displayDialogs = DialogModes.NO;
        doc = app.open(new File(SRC));

        // ===== PROCESS START：本次处理逻辑写在这里 =====
        // 示例（矩形区域填白，适合纯白底上的文字/水印，坐标来自实际测量）：
        //   doc.selection.select([[px(100), px(100)], [px(300), px(100)],
        //                         [px(300), px(200)], [px(100), px(200)]], SelectionType.REPLACE, 0, false);
        //   var paper = new SolidColor();
        //   paper.rgb.red = 255; paper.rgb.green = 255; paper.rgb.blue = 255;
        //   doc.selection.fill(paper);
        //   doc.selection.deselect();
        // 注意：PNG 打开后若是背景图层，填充前需先 layer.isBackgroundLayer = false; layer.allLocked = false;
        // ===== PROCESS END =====

        var opts = new PNGSaveOptions();
        doc.saveAs(new File(OUT), opts, true, Extension.LOWERCASE);
        var saved = new File(OUT);
        if (!saved.exists || saved.length < 1) throw Error("Save failed");
        return "OK " + saved.fsName + " bytes=" + saved.length;
    } finally {
        try {
            if (doc) doc.close(SaveOptions.DONOTSAVECHANGES);
        } finally {
            app.foregroundColor = oldFG;
            app.displayDialogs = oldDialogs;
            if (previous) app.activeDocument = previous;
        }
    }
}());
