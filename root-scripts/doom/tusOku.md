# doom.js — tusOku() (satır 2700)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sunucu ayarlarindaki tus tetikleyicilerini okur.
// bizim: fonksiyon -> tus (tus_* kayitlari), eski: tus -> true (elle kurulmus "tus" kayitlari),
// dolu: tus -> "script (fonksiyon)" (baska bir seyin tusu). Yalnizca bir tusun ilk kaydi calistigi icin o sayilir.
function tusOku(s, id)
{
    var d = { bizim: {}, eski: {}, dolu: {} };
    var L = s.getHotkeys();
    var gorulen = {};

    for (var i = 0; i < L.size(); i++)
    {
        var kod = sayi(L.get(i), -1);

        if (kod < 0 || gorulen[kod]) continue;

        gorulen[kod] = true;

        var sc = String(s.getHotkeyScript(kod) || "");
        var f = String(s.getHotkeyFunction(kod) || "");
        var fn = f.indexOf(TUS_ON) === 0 ? f.substring(TUS_ON.length) : "";

        if (sc === id && fn && TUS_ISLEV.hasOwnProperty(fn))
        {
            if (d.bizim[fn] === undefined) d.bizim[fn] = kod;
            else d.dolu[kod] = sc + " (" + f + ")";
        }
        else if (sc === id && f === "tus") d.eski[kod] = true;
        else d.dolu[kod] = sc ? sc + " (" + f + ")" : "baska bir tetikleyici";
    }

    return d;
}
```
