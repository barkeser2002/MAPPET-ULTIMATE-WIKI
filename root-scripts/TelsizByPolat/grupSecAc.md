# TelsizByPolat.js — grupSecAc() (satır 484)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function grupSecAc(c, p)
{
    var liste = gruplarim(c, p.getName());
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Grup Seç", -110);

    for (var i = 0; i < liste.length; i++)
    {
        dugme(ui, "Grup " + (i + 1) + " (" + grupUyeleri(c, liste[i]).length + " üye)", "gec_" + liste[i], -80, -85 + i * 22, 160);
    }

    dugme(ui, "Geri", "geri_ana", -80, 105, 160);

    p.openUI(ui);
}
```
