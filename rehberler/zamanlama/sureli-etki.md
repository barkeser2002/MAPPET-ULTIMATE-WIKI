# Rehber: Süreli etki ve geri alma

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sureli-etki-2.md)

Süreli güçlerde kalıp üç adımdır: etkiyi uygula, etkilenenleri işaretle, bitişi zamanla.

```javascript
var YARICAP = 20, SURE_SN = 10;

function main(c)
{
    var kullanan = c.getSubject();

    if (!kullanan || !kullanan.isPlayer()) return;

    var cp = kullanan.getPosition();
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var o = hepsi.get(i);

        if (o.isSame(kullanan)) continue;

        var op = o.getPosition();
        var dx = op.x - cp.x, dy = op.y - cp.y, dz = op.z - cp.z;

        if (dx * dx + dy * dy + dz * dz > YARICAP * YARICAP) continue;

        o.lockPosition(op.x, op.y, op.z);
        o.lockRotation(o.getYaw(), o.getPitch(), o.getYawHead());
        o.getStates().setNumber("alan_freeze", 1);      // işaret
    }

    c.scheduleScript(SURE_SN * 20, function (ctx) { coz(ctx); });
}

function coz(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var o = hepsi.get(i);

        if (o.getStates().getNumber("alan_freeze") !== 1) continue;

        o.unlockPosition();
        o.unlockRotation();
        o.getStates().setNumber("alan_freeze", 0);
    }
}
```

İşaret neden gerekli: bitişte "o an yakında olanları" çözmek yanlış olur; etkilenen uzaklaşmış, etkilenmeyen yaklaşmış olabilir. State işareti kimin geri alınacağını kesin söyler.

Geri alınacak şey bir değerse eskisini sakla:

```javascript
st.setNumber("gm_onceki", o.getGameMode());
o.setGameMode(3);

// bitişte
o.setGameMode(Math.floor(st.getNumber("gm_onceki")));
```

`lsloospine.js` ve [`spectator-auto20s.js`](../../scripts/spectator-auto20s/index.md) hedefi süreyle izleyici moduna alıp eski moduna döndürür.
