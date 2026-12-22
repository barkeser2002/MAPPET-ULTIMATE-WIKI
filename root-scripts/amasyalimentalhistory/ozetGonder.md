# amasyalimentalhistory.js — ozetGonder() (satır 2612)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozetGonder(c, p, sn)
{
    var l = ozetSatirlari(c, sn);

    p.send("§8§m-----------§r §5HAFIZA DOSYASI: §d" + sn.ad + " §8§m-----------");

    for (var i = 0; i < l.length; i++) p.send(l[i]);
}
```
