# codemanskilltree.js — eskiSurumGecis() (satır 475)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// v2'den gecis: isimli yedekleri al, morph'a gomulu ek cani geri al.
function eskiSurumGecis(c, p, st, ss) {
    var k = adAl(p).toLowerCase();
    if (!st.has(ST.acik) && ss && k && ss.has("ka_acik_" + k)) {
        st.setString(ST.acik, JSON.stringify(listeCoz(sStr(ss, "ka_acik_" + k, '["kok"]'))));
        st.setNumber(ST.puan, Math.max(0, Math.floor(sNum(ss, "ka_puan_" + k, CFG.baslangicPuan))));
    }

    var ekCan = sNum(st, "st_uygulanan_ek_can", 0);
    var taban = sNum(st, "st_morph_taban_can", 0);
    if (ekCan > 0) {
        var m = null;
        try { m = p.getMorph(); } catch (e0) {}
        var tg = m ? morphEtiket(m) : null;
        var hp = m ? morphHpOku(m, tg) : NaN;
        if (m && tg && taban > 0 && hp === taban + ekCan) morphHpYaz(p, tg, taban);
        else if (!m) { try { p.setMaxHp(20); } catch (e1) {} }
        st.setNumber("st_uygulanan_ek_can", 0);
    }
    st.setNumber("st_tick", 0);
    iksirSil(p, "strength");
    iksirSil(p, "speed");
}
```
