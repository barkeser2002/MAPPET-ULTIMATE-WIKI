# ezo6.js — main() (satır 638)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ANA FONKSİYON
// =====================================================================
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (String(p.getName()) !== CONFIG.sahip) return;

    // Hasar yemeyi engelle
    try { c.cancel(); } catch (e) {}
    try { if (c.setDamage) c.setDamage(0); } catch (eD) {}

    var w = c.getWorld();
    var saldiran = saldirganBul(c);
    var yon = vurusYonuBul(p, saldiran);

    // Arkadan vurulursa: animasyonsuz normal geriye püskürtme
    if (yon === "arka") {
        var pp = p.getPosition();
        snd(w, SES.puskurt, Number(pp.x), Number(pp.y) + 1.0, Number(pp.z), 1.3, 1.05);
        yesil(w, Number(pp.x), Number(pp.y) + 1.0, Number(pp.z), 45, 0.9);
        if (saldiran) {
            geriyeIt(p, saldiran, CONFIG.arkaItmeGucu, CONFIG.arkaItmeYuk);
            try {
                var sp = saldiran.getPosition();
                yesil(w, Number(sp.x), Number(sp.y) + 1.0, Number(sp.z), 50, 1.0);
                yesilHalka(w, Number(sp.x), Number(sp.y) + 0.2, Number(sp.z), 1.2, 20, 0.12);
            } catch (eA) {}
        }
        return;
    }

    // Sağ / Sol / Ön vuruşlarda 1 blok yakınına çekip kilitle, eli havada tut ve geriye fırlat
    var st = p.getStates();
    if (Number(st.getNumber(K_KOL_AKTIF)) === 1) return;

    yakalaVeFirlat(c, p, saldiran, yon);
}
```
