# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 8/11 · [önceki](_ust-seviye-7.md) · [sonraki](_ust-seviye-9.md)

```javascript
    { id: "isin",   fn: "isin",       harf: "", ad: "Death Ray",   kisa: "D. Ray",   tur: "TM", bedel: 6,  bekleme: 20, surekli: true,
      bilgi: "Acikken varliklarin icinden gecen, blok parcalayan isin atar." },
    { id: "ulti",   fn: "ulti",       harf: "", ad: "Judgment",    kisa: "Judgment", tur: "TM", bedel: 80, bekleme: 1200,
      bilgi: "Ulti: hedefi zincire vurur, botlar toplanir, hukum iner." }
];
// LWJGL tus kodlari (Mappet tus tetikleyicisi c.getValue("key") ile bunu yollar)
var TUS_KOD = {
    A: 30, B: 48, C: 46, D: 32, E: 18, F: 33, G: 34, H: 35, I: 23, J: 36, K: 37, L: 38, M: 50,
    N: 49, O: 24, P: 25, Q: 16, R: 19, S: 31, T: 20, U: 22, V: 47, W: 17, X: 45, Y: 21, Z: 44,
    "1": 2, "2": 3, "3": 4, "4": 5, "5": 6, "6": 7, "7": 8, "8": 9, "9": 10, "0": 11
};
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
```
