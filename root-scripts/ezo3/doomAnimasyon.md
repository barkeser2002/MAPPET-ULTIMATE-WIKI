# ezo3.js — doomAnimasyon() (satır 1141)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doomAnimasyon-2.md)

```javascript
function doomAnimasyon(c, oyuncuAdi, token, d) {
    var w = c.getWorld();
    var p = oyuncuBul(c, w, oyuncuAdi);

    if (!p || AKTIF_KISILER[oyuncuAdi] !== token) {
        if (p) morphUygula(p, d.original);

        delete AKTIF_KISILER[oyuncuAdi];
        return;
    }

    var t = d.tick;
    var P = bosPoz();

    var kalkisBitis = CONFIG.kalkisTick;
    var sarjBitis = kalkisBitis + CONFIG.sarjTick;
    var atisBitis = sarjBitis + CONFIG.firlatmaTick;
    var bitis = atisBitis + CONFIG.toparlanmaTick;

    // 1. AŞAMA: SAĞ KOLU YUKARI KALDIR

    if (t <= kalkisBitis) {
        P = pozKolKaldir(
            t / kalkisBitis
        );
    }

    // 2. AŞAMA: ENERJİ TOPLA

    else if (t <= sarjBitis) {
        var chargeTick = t - kalkisBitis;

        P = pozSarj(chargeTick);

        enerjiToplamaEfekti(
            w,
            p,
            chargeTick
        );

        if (chargeTick === 1) {
            var hand = elKonumu(p);

            snd(
                w,
                "block.beacon.activate",
                hand.x, hand.y, hand.z,
                0.8, 1.5
            );
        }

        if (chargeTick === 14) {
            var hand2 = elKonumu(p);

            snd(
                w,
                "block.beacon.ambient",
                hand2.x, hand2.y, hand2.z,
                1.1, 1.7
            );
        }
    }

    // 3. AŞAMA: ENERJİ TOPUNU FIRLAT

    else if (t <= atisBitis) {
        var throwTick = t - sarjBitis;

        P = pozFirlat(
            throwTick / CONFIG.firlatmaTick
        );

        if (throwTick === 2) {
            var hand3 = elKonumu(p);
```
