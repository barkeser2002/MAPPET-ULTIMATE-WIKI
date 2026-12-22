# NPCPolat.js — sohbetCevap() (satır 1433)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sohbetCevap(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var metin = c.getValue("sohbetMetin");
    var no = c.getValue("sohbetNo");

    if (metin === null || metin === undefined) return;

    var satir = "§f<§aBotV" + no + "§f> §e" + metin;
    var alicilar = yakinOyuncular(c, player, SOHBET_MESAFE);

    for (var a = 0; a < alicilar.length; a++)
    {
        alicilar[a].send(satir);
    }
}
```
