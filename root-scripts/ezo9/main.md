# ezo9.js — main() (satır 837)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ANA FONKSİYON
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;

    var st = p.getStates();
    if (Number(st.getNumber("doom_iskelet_aktif")) === 1 && nowMs() - Number(st.getNumber("doom_iskelet_hb")) < 9000) {
        return;
    }

    var w = c.getWorld();
    var h = hedefBul(w, p, CONFIG.menzil);
    if (!h) {
        hata(p, "Hedef bulunamadı! Bir oyuncuya bakarak çalıştır.");
        return;
    }

    st.setNumber("doom_iskelet_aktif", 1);
    st.setNumber("doom_iskelet_hb", nowMs());
    iskeletCikarSahnesi(c, p, h);
}
```
