# Örnek: Karakter sihirbazı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](karakter-sihirbazi-5.md) · [sonraki](karakter-sihirbazi-7.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || p.getStates().getNumber("krk_var") === 1) return;      // karakter bir kez kurulur

    var son = String(ctx.getLast() || ""), s = oku(String(p.getName()));

    if (s.adim === 0)                        // yazılanı her çağrıda taslağa al
    {
        s.ad = temizAd(ctx.getData().getString("ad"));
        s.soyad = temizAd(ctx.getData().getString("soyad"));
        yaz(String(p.getName()), s);
    }

    var sira = Number(son.substring(son.indexOf("_") + 1));

    if (son.indexOf("sinif_") === 0) { s.sinif = sira; s.ek = [0, 0, 0]; }
    else if (son.indexOf("arti_") === 0 && kalanPuan(s) > 0) s.ek[sira]++;
    else if (son.indexOf("eksi_") === 0 && s.ek[sira] > 0) s.ek[sira]--;
    else if (son === "geri" && s.adim > 0) s.adim--;
    else if (son === "ileri")
    {
        if (s.adim === 0 && (s.ad.length < 2 || s.soyad.length < 2)) { ctx.get("hata").label("Ad ve soyad en az 2 harf olmalı."); return; }
        if (s.adim === 2 && kalanPuan(s) > 0) { ctx.get("hata").label("Dağıtılmamış " + kalanPuan(s) + " puanın var."); return; }
        if (s.adim === 3) { bitir(p, s); return; }

        s.adim++;
    }
    else return;                             // yazı kutusu: menüyü yeniden kurma

    ciz(c, p, s);
}
```
