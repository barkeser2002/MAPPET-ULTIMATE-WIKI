# codemanbilgisayar.js — hesapla() (satır 3042)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// guvenli ifade hesaplayici (eval yok)
function hesapla(ifade) {
    var s = str(ifade).replace(/x/g, "*").replace(/\s+/g, "");
    var tok = [], i = 0;
    while (i < s.length) {
        var c = s.charAt(i);
        if ((c >= "0" && c <= "9") || c === ".") {
            var j = i; while (j < s.length && ((s.charAt(j) >= "0" && s.charAt(j) <= "9") || s.charAt(j) === ".")) j++;
            var n = parseFloat(s.substring(i, j)); if (isNaN(n)) throw "Hata";
            tok.push(n); i = j; continue;
        }
        if ("+-*/()%".indexOf(c) >= 0) {
            if (c === "-" && (!tok.length || (typeof tok[tok.length - 1] === "string" && tok[tok.length - 1] !== ")" && tok[tok.length - 1] !== "%"))) { tok.push("neg"); i++; continue; }
            tok.push(c); i++; continue;
        }
        throw "Hata";
    }
    var pos = 0;
    function ifadeAl() { var v = terimAl(); while (tok[pos] === "+" || tok[pos] === "-") { var o = tok[pos++]; var r = terimAl(); v = o === "+" ? v + r : v - r; } return v; }
    function terimAl() { var v = carpanAl(); while (tok[pos] === "*" || tok[pos] === "/") { var o = tok[pos++]; var r = carpanAl(); if (o === "/" && r === 0) throw "Sifira bolme"; v = o === "*" ? v * r : v / r; } return v; }
    function carpanAl() {
        var t0 = tok[pos++], v;
        if (t0 === "neg") return -carpanAl();
        if (t0 === "(") { v = ifadeAl(); if (tok[pos] === ")") pos++; }
        else if (typeof t0 === "number") v = t0;
        else throw "Hata";
        while (tok[pos] === "%") { pos++; v = v / 100; }
        return v;
    }
    var sonuc = ifadeAl();
    if (pos < tok.length) throw "Hata";
    if (!isFinite(sonuc)) throw "Hata";
    return Math.round(sonuc * 1e10) / 1e10;
}
```
