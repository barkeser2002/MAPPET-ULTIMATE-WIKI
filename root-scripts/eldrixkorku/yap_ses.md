# eldrixkorku.js — yap_ses() (satır 1235)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yap_ses-2.md)

```javascript
// ---------------------------------------------------
//  EFEKT: SES
// ---------------------------------------------------
function yap_ses(c, h, p)
{
    var ad = String(h.getName());
    var ozel = kirp(p.ozel);
    var id = ozel !== "" ? ozel : tabloBul(SESLER, p.ses)[1];
    var kalp = (id === "@kalp");
    var tekrar = sinirla(Math.round(say(p.tekrar, 1)), 1, 60);
    var aralik = Math.max(1, Math.round(say(p.aralik, 0.5) * 20));
    var yon = Math.round(say(p.yon, Y_ARKA));
    var hareket = Math.round(say(p.hareket, HR_SABIT));
    var mesafe = kalp ? 0 : say(p.mesafe, 8);
    var seviye = sinirla(say(p.seviye, 1), 0.1, 4);
    var perde = sinirla(say(p.perde, 1), 0.5, 2);
    var n0 = noktaBul(h, yon, mesafe, 0, 0, 1);
    var pos = h.getPosition();
    var dx = n0.x - Number(pos.x), dz = n0.z - Number(pos.z);
    var aci0 = Math.atan2(dz, dx);
    var mes0 = Math.sqrt(dx * dx + dz * dz);
    var dy = n0.y - Number(pos.y);
    var yEk = n0.yer ? 0.2 : 0.6;

    dongu(c, ad, aralik, tekrar, function (i, e, hh)
    {
        var t = tekrar > 1 ? i / (tekrar - 1) : 0;
        var pp = hh.getPosition();

        if (kalp)
        {
            hh.playSound("block.note.basedrum", Number(pp.x), Number(pp.y) + 1, Number(pp.z), seviye, sinirla(0.6 * perde, 0.5, 2));

            sonra(e, 5, function (e2)
            {
                var h2 = oyuncuBul(e2, ad);

                if (h2 === null) return;

                var p2 = h2.getPosition();

                h2.playSound("block.note.basedrum", Number(p2.x), Number(p2.y) + 1, Number(p2.z), seviye * 0.8, sinirla(0.5 * perde, 0.5, 2));
            });

            return true;
        }
```
