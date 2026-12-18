# doom.js — kur() (satır 2950)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tuslari CFG.tuslar'a gore yeniden kurar ve tabloyu yazar.
//   /mp script exec @p doom kur     (oyuncu olarak)      /mp script exec ~ doom kur     (konsoldan)
function kur(c)
{
    var rapor = null;

    try { rapor = tusKur(c, true); } catch (err) { hataYaz("kur", err); }

    TUS_SON.t = Date.now();

    if (rapor)
    {
        tusRapor(c, rapor, true);

        return;
    }

    var m = "Bu Mappet surumu scriptten tus ekleyemiyor. Tuslari doom_tuslar.json ile elle kur (KURULUM.txt).";

    try { c.getSubject().send(CFG.onek + "\u00a7c" + m); } catch (e2) { print("[DOOM] " + m); }
}
```
