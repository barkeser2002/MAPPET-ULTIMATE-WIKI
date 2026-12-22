# RadrasyonPatlamasiPolat.js — dongu() (satır 378)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](dongu-2.md)

```javascript
function dongu(c)
{
    try
    {
        var faz = String(c.getValue("faz"));

        if (faz === "bitti") return;

        var r = Number(c.getValue("r"));
        var cx = Number(c.getValue("cx"));
        var cy = Number(c.getValue("cy"));
        var cz = Number(c.getValue("cz"));
        var t = Number(c.getValue("t"));
        var n = 2 * r + 1;
        var toplam = n * n;
        var w = c.getWorld();

        // MUAF oyuncuların korumasını yenile (direnç + düşme sıfırlama)
        muafKoru(c);

        // ---- 1) Blokları yık (kaydederek) ----
        if (faz === "yik")
        {
            var idx = Number(c.getValue("idx"));
            var xs = c.getValue("xs");
            var ys = c.getValue("ys");
            var zs = c.getValue("zs");
            var ids = c.getValue("ids");
            var metalar = c.getValue("metalar");
            var katmanlar = c.getValue("ls");
            var hava = mappet.createBlockState("minecraft:air", 0);
            var bitis = Math.min(toplam, idx + TARAMA_BUTCESI);

            for (; idx < bitis; idx++)
            {
                var h = hucre(idx, n, r, cx, cz);
                var d2 = h.dx * h.dx + h.dz * h.dz;

                if (d2 > r * r) continue;

                // Rastgele derinlik: kenarlara yaklaştıkça sığlaşır
                var derin = DERINLIK;
                var yuksek = YUKSEK_UST;
                var rv = Math.random();
```
