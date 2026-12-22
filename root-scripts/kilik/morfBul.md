# kilik.js — morfBul() (satır 376)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
// Isimden morf bulur: oyuncu cevrimiciyse AKTIF morfu, degilse son kaydedilen morfu dondurur. Yoksa "".
function morfBul(c, ad)
{
    var sv = c.getServer().getStates();
    var temiz = String(ad).trim();

    if (temiz === "") return "";

    // 1) Oyuncu cevrimiciyse: su anki (aktif) morfu al
    try
    {
        var canli = c.getServer().getPlayer(temiz);

        if (canli)
        {
            var cm = canli.getMorph();

            return cm ? String(mappet.toNBT(cm).stringify()) : "__yok__";
        }
    }
    catch (e0) {}

    // 2) Cevrimdisiyse: son kaydedilen morf
    var m = durumOku(sv, "son_" + temiz);

    if (m !== "") return m;

    var liste = kisileriOku(c);

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i].ad.toLowerCase() === temiz.toLowerCase()) return liste[i].morf;
    }

    return "";
}
```
