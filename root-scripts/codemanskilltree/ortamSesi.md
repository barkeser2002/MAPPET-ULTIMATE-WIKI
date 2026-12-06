# codemanskilltree.js — ortamSesi() (satır 309)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Menu acikken ortam sesi (sadece o oyuncu duyar). acik: menu acik mi
function ortamSesi(p, acik) {
    if (!CFG.sesler || !CFG.ortamSes) return;
    var ck = onbellekOku(p), t = simdi();
    if (!acik) {
        if (!ck.os) return;
        ck.os = 0;
        onbellekYaz(p, ck);
        try { p.stopSound(CFG.ortamSes, CFG.sesKategori); } catch (e) {}
        if (CFG.fisilti) { try { p.stopSound(CFG.fisilti, CFG.sesKategori); } catch (e1) {} }
        return;
    }
    if (!ck.os || t >= ck.os) {
        try { p.playStaticSound(CFG.ortamSes, CFG.sesKategori, CFG.ortamSeviye, CFG.ortamPitch); } catch (e2) {}
        ck.os = t + CFG.ortamAralik;
        onbellekYaz(p, ck);
    } else if (CFG.fisilti && Math.random() < CFG.fisiltiSans) {
        try { p.playStaticSound(CFG.fisilti, CFG.sesKategori, 0.3, 0.55 + Math.random() * 0.25); } catch (e3) {}
    }
}
```
