# zamankontrol.js — ekranAna() (satır 1719)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ekranAna.md)

```javascript
    // --- ileri at ---
    kart(B, 235, 98, 215, 66, "İLERİ AT", C_CYAN);
    kutu(B, "f_imesafe", 245, 118, 70, 8, "10");
    etiket(B, "blok (baktığı yöne)", 321, 120, 125, C_SOLUK);
    dugme(B, "İLERİ AT", "a_ileri_at", 245, 140, 195, 20, 0x1f6f8c, "Yarıçaptaki herkesi baktığı yöne fırlatır");

    // --- zaman hızı ---
    kart(B, 10, 170, 440, 58, "ZAMAN HIZI", C_TURUNCU);

    var sira = [1, 2, 0, 3, 4];

    for (var i = 0; i < sira.length; i++)
    {
        var k = sira[i];
        var secili = kademe === k;
        var renk = k === 0 ? C_MOR : (k < 3 ? C_CYAN : C_TURUNCU);

        dugme(B, (secili ? "» " : "") + HIZ_KADEMELERI[k].ad, "a_hiz_" + k, 18 + i * 84, 190, 80, 30, secili ? renk : C_DUGME, HIZ_KADEMELERI[k].ac);
    }
}
```
