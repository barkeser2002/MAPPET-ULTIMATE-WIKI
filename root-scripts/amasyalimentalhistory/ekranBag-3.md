# amasyalimentalhistory.js — ekranBag() (satır 1421)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ekranBag-2.md)

```javascript
    // portre
    kart(B, CX + 182, 164, 180, 80, ad !== "" ? "DENEK" : "MAKİNE", ad !== "" ? C_YESIL : C_MOR);

    var m = h !== null ? denekMorph(h) : null;

    if (m !== null)
    {
        try
        {
            var mc = B.ui.morph(m);

            yer(mc, CX + 190, 178, 54, 64);
            mc.position(0, 1.0, 0).rotation(-6, 22).distance(2.0).fov(40).enabled(false);
        }
        catch (e1) {}

        yazi(B, "§f" + ad + "\n§7Can: §c" + sayi(h.getHp(), 0) + "\n§7Kalkan: §d" + kalkanSeviyesi(ad) + "\n§7Anı: §f" + anilar(c, ad).length, CX + 250, 180, 108, 50);
    }
    else
    {
        yazi(B, "§8Makine hazır. Denek bağlanınca portresi burada görünür.", CX + 190, 182, 164, 40);
    }
}
```
