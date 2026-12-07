(function () {
  var me = document.currentScript, ROOT = me.src.replace(/egg\.js.*$/, ""), DR = /\/evil\/$/.test(ROOT);
  function show() {
    var s; try { s = JSON.parse(localStorage.getItem("theWorldEgg") || "null"); } catch (e) { s = null; }
    if (!s || document.getElementById("worldegg")) return;
    var d = document.createElement("div"); d.id = "worldegg";
    d.style.cssText = "position:fixed;right:1vw;" + (DR ? "top" : "bottom") + ":1vh;height:72vh;width:54vh;z-index:9999;pointer-events:none;";
    d.innerHTML = '<img src="' + ROOT + 'images/egg.png" style="position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated">' +
      '<img src="' + ROOT + s.img + '" style="position:absolute;left:30%;width:40%;max-height:34%;object-fit:contain;' + (DR ? "top:22%" : "top:42%") + ';border:4px solid #ff0000;image-rendering:pixelated">' +
      '<div style="position:absolute;left:0;width:100%;text-align:center;' + (DR ? "top:6%" : "bottom:6%") + ';font:bold 2.6vh Impact,Arial Black,sans-serif;color:#ff0000">' + (DR ? "˥˥ƎHS ⅄ꓕԀWƎ ƎHꓕ" : "THE WORLD EGG") + '</div>';
    document.body.appendChild(d);
  }
  window.layWorldEgg = function (img, name) {
    try { if (!localStorage.getItem("theWorldEgg")) localStorage.setItem("theWorldEgg", JSON.stringify({img: img, name: name})); } catch (e) {}
    show();
  };
  if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
})();
