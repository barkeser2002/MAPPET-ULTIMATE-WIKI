# trol.js — trolUygula() (satır 633)

[← trol.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](trolUygula-2.md)

```javascript
function trolUygula(c, p, ctx, k)
{
    var q = hedefAl(c, p, ctx);

    if (!q) return;

    var ad = String(q.getName());
    var pAd = String(p.getName());

    // ----- SES -----
    if (SESLER[k] !== undefined)
    {
        sesCal(c, q, ad, SESLER[k]);
    }
    else
    {
        switch (k)
        {
            // ----- HAREKET -----
            case "firlat":
                q.addMotion((Math.random() - 0.5) * 0.6, 1.5, (Math.random() - 0.5) * 0.6);
                dusmeKorumasi(c, ad, 10);
                break;

            case "levit":
                efekt(c, ad, "levitation", 5, 2);
                dusmeKorumasi(c, ad, 12);
                break;

            case "asili":
                efekt(c, ad, "levitation", 8, 255);   // 255 = havada asılı kalır
                dusmeKorumasi(c, ad, 12);
                break;

            case "yavas":
                efekt(c, ad, "slowness", 10, 3);
                break;

            case "dondur":
                efekt(c, ad, "slowness", 5, 6);
                efekt(c, ad, "jump_boost", 5, 128);   // 128 = zıplayamaz
                break;

            case "zipla":
                efekt(c, ad, "jump_boost", 10, 8);
                dusmeKorumasi(c, ad, 14);
                break;

            case "hizli":
                efekt(c, ad, "speed", 10, 6);
                break;

            case "geriit":
                var pp = p.getPosition();
                var qp = q.getPosition();
                var dx = qp.x - pp.x;
                var dz = qp.z - pp.z;
                var m = Math.sqrt(dx * dx + dz * dz);

                if (m < 0.05) { dx = 1; dz = 0; m = 1; }
```
