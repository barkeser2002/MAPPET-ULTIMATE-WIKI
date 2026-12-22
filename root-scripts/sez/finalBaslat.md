# sez.js — finalBaslat() (satır 712)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](finalBaslat-2.md)

```javascript
function finalBaslat(c, test) {
    var onceki = getStr("final_tok"), ts = Number(getStr("final_ts")) || 0;
    var sub = null;
    try { sub = c.getSubject(); } catch (e0) {}
    if (onceki && onceki !== "0" && (nowMs() - ts) < CONFIG.kilitSureMs) {
        if (sub && (!sub.isPlayer || sub.isPlayer()) && (muafMi(pName(sub)) || test)) mesajGonder(sub, "§c[Sezon Finali] Final zaten çalışıyor. Durdurmak için 'iptal', takılıysa 'sifirla' çalıştır.");
        return;
    }
    var w = c.getWorld();
    var tum = herkesiAl(c, w), hedef = [], i;
    if (test) { if (sub) hedef.push(sub); }
    else for (i = 0; i < tum.length; i++) if (!muafMi(pName(tum[i]))) hedef.push(tum[i]);
    if (hedef.length === 0) {
        if (sub) mesajGonder(sub, "§c[Sezon Finali] Finali izleyecek oyuncu bulunamadı.");
        return;
    }

    // Doom oyuncusu & merkez
    var doomP = null;
    try { doomP = c.getServer().getPlayer(CONFIG.doomOyuncu); } catch (e1) {}
    var cen = CONFIG.merkez;
    if (!cen) { var ref = doomP || sub || hedef[0]; cen = pozAl(ref); }
    var gy = zeminY(w, cen.x, cen.z, cen.y);

    var doomMorph = null;
    try { if (CONFIG.doomMorph) doomMorph = mappet.createMorph(CONFIG.doomMorph); } catch (e2) {}
    if (!doomMorph && doomP) { try { doomMorph = doomP.getMorph(); } catch (e3) {} }
```
