# sonsuzlukeldiveni.js — provaOzet() (satır 717)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function provaOzet(owner, seq)
{
    if (owner === null) return;

    var adlar = [];

    for (var i = 0; i < seq.kur.length; i++) adlar.push(seq.kur[i].n);

    try
    {
        owner.send(SS + "b[PROVA] " + SS + "7Ger\u00e7ek \u015faklatmada toz olacaklar\u0131n bir \u00f6rne\u011fi: " + SS + "f" + (adlar.length ? adlar.join(", ") : "(kimse yok)"));
        owner.sendTitleDurations(10, 80, 30);
        owner.sendTitle(SS + "b" + SS + "lPROVA B\u0130TT\u0130");
        owner.sendSubtitle(SS + "7Kimse etkilenmedi");
    }
    catch (err) { }
}
```
