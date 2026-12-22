# soniclap.js — main() (satır 33)

[← soniclap.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var player = c.getPlayer();

    if (!player)
    {
        return;
    }

    // ---------------- Ayarlanabilir değerler ----------------
    var CLAP_DELAY       = 40;    // 2 saniye = 40 tick (20 tick = 1 sn)
    var RESTORE_AT_TOTAL = 100;   // bloklar scripti çalıştırdıktan TAM 10 sn sonra gelsin
    var RANGE            = 70;    // önündeki blok/mob menzili (blok)
    var DAMAGE           = 150.0; // canlılara verilecek hasar
    var KNOCK_BASE       = 21.4;   // geri itme temel gücü
    var KNOCK_UP         = 0.55;  // geri itmedeki yukarı kaldırma payı

    // ---------------- 2 saniyelik "güç toplama" efekti ----------------
    // Sadece görsel/işitsel - ellerde enerji biriken hissi verir.
    chargeUpPulse(c, player, 0);
    chargeUpPulse(c, player, 12);
    chargeUpPulse(c, player, 24);
    chargeUpPulse(c, player, 34);

    // ---------------- Asıl patlama: tam 2 saniye (40 tick) sonra ----------------
    c.scheduleScript(CLAP_DELAY, function (c2)
    {
        unleashSonicClap(c2, player, RANGE, DAMAGE, KNOCK_BASE, KNOCK_UP, RESTORE_AT_TOTAL - CLAP_DELAY);
    });
}
```
