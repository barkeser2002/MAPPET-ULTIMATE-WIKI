# codemanbilgisayar.js — postaSifirla() (satır 4606)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// /mp script exec <oyuncu> bilgisayar postaSifirla {hedef:"OyuncuAdi"}
function postaSifirla(c) {
    try {
        basla(c);
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        var hedef = arg(c, "hedef", "");
        if (!hedef) { if (p) p.send("§cKullanim: postaSifirla {hedef:\"OyuncuAdi\"}"); return; }
        sil("pc_mail_" + lk(hedef));
        if (p) p.send("§a[AthenaOS] " + hedef + " posta kutusu sifirlandi.");
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] postaSifirla: " + e); } catch (e3) {}
    }
}
```
