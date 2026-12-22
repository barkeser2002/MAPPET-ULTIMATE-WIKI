# ezo10.js — main() (satır 633)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ANA FONKSİYON
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) return;

    var st = p.getStates();
    if (Number(st.getNumber("yesil_daire_aktif")) === 1 && nowMs() - Number(st.getNumber("yesil_daire_hb")) < 12000) {
        return;
    }

    var w = c.getWorld();
    var hedef = bakilanBloguBul(w, p, CONFIG.bakisMenzili);
    if (!hedef) {
        mesaj(p, "Bir bloğa bakarak çalıştır!");
        return;
    }

    st.setNumber("yesil_daire_aktif", 1);
    st.setNumber("yesil_daire_hb", nowMs());
    devasaTopSahnesi(c, p, hedef);
}
```
