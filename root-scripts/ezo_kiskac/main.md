# ezo_kiskac.js — main() (satır 620)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ANA FONKSİYON
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;
    var s = p.getStates();
    if (Number(s.getNumber("yt_aktif")) === 1 && nowMs() - Number(s.getNumber("yt_hb")) < 3000) {
        p.send("§c[Yeşil Kıskaç] Güç zaten çalışıyor.");
        return;
    }
    var w = c.getWorld(), h = hedefBul(w, p, CONFIG.menzil);
    if (!h) { p.send("§c[Yeşil Kıskaç] Hedef bulunamadı! Bir oyuncuya bakarak çalıştır."); return; }
    baslat(c, p, h);
}
```
