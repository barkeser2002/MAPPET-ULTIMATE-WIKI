# ezo4.js — main() (satır 473)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ANA FONKSİYON
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;

    var s = p.getStates();
    if (Number(s.getNumber("yy_aktif")) === 1 && nowMs() - Number(s.getNumber("yy_hb")) < 2500) return;

    var w = c.getWorld();
    var h = hedefBul(w, p, CONFIG.menzil);
    if (!h) {
        hata(p, "Hedef bulunamadı! Bir oyuncuya bakarak çalıştır.");
        return;
    }

    s.setNumber("yy_aktif", 1);
    s.setNumber("yy_hb", nowMs());
    yumrukVePuskurt(c, p, h);
}
```
