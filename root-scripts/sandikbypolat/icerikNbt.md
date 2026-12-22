# sandikbypolat.js — icerikNbt() (satır 224)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function icerikNbt()
{
    var slotlar = [];

    for (var i = 0; i < ICERIK.length && i < 27; i++)
    {
        // Hazır tam NBT mi?
        if (String(ICERIK[i][0]).charAt(0) === "{")
        {
            slotlar.push(slotEkle(ICERIK[i][0], i));
            continue;
        }

        var ek = ICERIK[i][2] ? ",tag:" + ICERIK[i][2] : "";

        slotlar.push('{Slot:' + i + 'b,id:"' + ICERIK[i][0] +
            '",Count:' + ICERIK[i][1] + 'b,Damage:0s' + ek + '}');
    }

    return "[" + slotlar.join(",") + "]";
}
```
