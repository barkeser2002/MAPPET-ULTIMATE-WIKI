# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 10/26 · [önceki](_ust-seviye-9.md) · [sonraki](_ust-seviye-11.md)

```javascript
    F1: 59, F2: 60, F3: 61, F4: 62, F5: 63, F6: 64, F7: 65, F8: 66, F9: 67, F10: 68, F11: 87, F12: 88
};
// tus kodu -> etiket (HUD ve mesajlar icin)
var TUS_AD = {};
(function ()
{
    for (var k in TUS_KOD)
    {
        if (TUS_KOD.hasOwnProperty(k)) TUS_AD[TUS_KOD[k]] = k;
    }
    // YET'te elle yazilmis tus etiketi otomatik kurulumda ezilmesin
    for (var i = 0; i < YET.length; i++) YET[i].harfElle = !!YET[i].harf;
})();
// tus kodu -> fonksiyon adi (CFG.tuslar'dan kurulur)
var TUS_FN = {};
(function ()
{
    for (var fn in CFG.tuslar)
    {
        if (!CFG.tuslar.hasOwnProperty(fn)) continue;
        var t = CFG.tuslar[fn];
        var kod = typeof t === "number" ? t : TUS_KOD[String(t).toUpperCase()];
        if (kod === undefined) continue;
        TUS_FN[kod] = fn;
        // HUD ve panelde gorunecek tus etiketi (YET'te elle yazilmissa o kalir)
        for (var i = 0; i < YET.length; i++)
        {
            if (YET[i].fn === fn && !YET[i].harf) YET[i].harf = typeof t === "number" ? "#" + t : String(t).toUpperCase();
        }
    }
    // Yetenek cubugu varken tus kurulmuyorsa HUD'da tus harfi gosterilmez
    if (CFG.cubuk && !CFG.otoTus)
    {
        for (var j = 0; j < YET.length; j++) if (!YET[j].harfElle) YET[j].harf = "";
    }
})();
// Renkler (reddust icin 0-1; kirmizi asla tam 0 olmaz)
var RENK = {
    yesil:   [0.05, 1.0, 0.45],
    acik:    [0.55, 1.0, 0.8],
    turkuaz: [0.01, 0.9, 0.85],
    mavi:    [0.15, 0.6, 1.0],
    beyaz:   [1.0, 1.0, 1.0],
    koyu:    [0.02, 0.4, 0.2],
    gri:     [0.55, 0.6, 0.6]
};
// Anlik durum: uuid -> nesne. Sunucu kapaninca silinir (enerji dolu baslar).
var RT = {};
var PT = {};
// ============================================================================
//  KUCUK YARDIMCILAR
```
