# dashh.js — hucumDongu() (satır 68)

[← dashh.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// ANA DONGU (aktif oldugu surece calisir, kapatilinca kendini durdurur)
// Onemli: oyuncu referansi HER TICK'te taze (c.getSubject()) cekilir, eski/
// closure'dan gelen referansa guvenilmez. Uzun sureli acik kalan dongularda
// eski referans "bayatlayip" motor tarafindan bulunamayabilir
// ("Entity ... cannot be found" hatasi tam olarak buradan kaynaklanir).
// ============================================================================
function hucumDongu(c, states, tick) {
    var oyuncu = c.getSubject();

    // Oyuncu artik gecerli degilse (cikti, oldu, taze bulunamiyor vs.)
    // dongu guvenli sekilde durur ve state'i temizler.
    if (!oyuncu || !oyuncu.isPlayer()) {
        try { stateSil(states, "ss_hucum_active"); } catch (e0) {}
        return;
    }

    // Kapatildiysa dongu burada biter (bir daha zamanlanmiyor)
    if (!stateVarMi(states, "ss_hucum_active")) return;

    if (tick % HUCUM.TARAMA_ARALIK_TICK === 0) {
        vurVeFirlat(oyuncu);
    }

    c.scheduleScript(1, function (ctx) {
        hucumDongu(ctx, states, tick + 1);
    });
}
```
