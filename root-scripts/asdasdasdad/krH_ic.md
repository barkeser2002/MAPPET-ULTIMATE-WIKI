# asdasdasdad.js — krH_ic() (satır 920)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function krH_ic(c) {
    var p = c.getSubject();
    var ctx = p.getUIContext();
    if (ctx === null || ctx === undefined) return;
    if (ctx.isClosed()) return;

    var st = PS(p);
    var son = String(ctx.getLast());
    var data = ctx.getData();
    var ks = [];
    try { ks = Java.from(data.keys()); } catch (err) { ks = []; }

    for (var i = 0; i < ks.length; i++) {
        var k = String(ks[i]);
        if (k.indexOf("q_") === 0) st.setString("krs_" + k, String(data.getString(k)));
    }

    if (!sahipMi(p)) { p.closeUI(); return; }
    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("kat_") === 0) st.setString("kr_kat", son.substring(4));
    else if (son.indexOf("q_") === 0) { /* seçim kaydedildi */ }
    else if (son.indexOf("a_") === 0) {
        var sonuc = "";
        try { sonuc = aksiyon(c, p, son); }
        catch (err2) { sonuc = "§cİşlem hatası: " + kisalt(String(err2 && err2.message ? err2.message : err2), 70); }
        st.setString("kr_msg", sonuc);
    }
    else return;

    arayuzAc(c);
}
```
