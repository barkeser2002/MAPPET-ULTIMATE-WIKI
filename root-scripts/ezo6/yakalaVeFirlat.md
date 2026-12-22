# ezo6.js — yakalaVeFirlat() (satır 508)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](yakalaVeFirlat-2.md)

```javascript
// =====================================================================
//  ANA SAHNE: 1 BLOK YAKINA KİLİT -> ORTA HIZDA TUTMA -> HIZLI FIRLATMA
// =====================================================================
function yakalaVeFirlat(c, p, saldiran, yon) {
    var w = c.getWorld();
    var ad = String(p.getName());
    var kolTarafi = (yon === "sol") ? "sol" : "sag"; // sağ/ön -> sağ kol, sol -> sol kol

    var pp = p.getPosition();
    yesil(w, Number(pp.x), Number(pp.y) + 1.0, Number(pp.z), 45, 0.9);
    yesilHalka(w, Number(pp.x), Number(pp.y) + 0.2, Number(pp.z), 1.1, 20, 0.1);

    if (!saldiran) return;

    // Saldırganı vurduğu yöne göre OyuncuAdi'in 1 blok yakınına getirip kilitle
    var kilit = yakinKilitNoktasi(w, p, yon);
    try {
        saldiran.setPosition(kilit.x, kilit.y, kilit.z);
        saldiran.setMotion(0, 0, 0);
        saldiran.setFallDistance(0);
        try { saldiran.setRotation(kilit.yaw, 0); } catch (eRot) {}
        iksir(saldiran, "slowness", CONFIG.tutmaSure + CONFIG.firlatmaSure + 10, 250);
    } catch (e0) {}

    var saldiranBase = morphMetni(saldiran);
    var saldiranBaz = saldiranBase ? tabanHazirla(saldiranBase) : null;

    var oyuncuBase = morphMetni(p);
    var oyuncuBaz = oyuncuBase ? tabanHazirla(oyuncuBase) : null;

    snd(w, SES.yakala, kilit.x, kilit.y + 1.1, kilit.z, 1.5, 1.0);
    yesil(w, kilit.x, kilit.y + 1.1, kilit.z, 55, 1.0);
    yesilHalka(w, kilit.x, kilit.y + 0.2, kilit.z, 1.0, 22, 0.08);

    var st = p.getStates();
    st.setNumber(K_KOL_AKTIF, 1);
    st.add(K_KOL_LOOP, 1);
    var loop = Number(st.getNumber(K_KOL_LOOP));
```
