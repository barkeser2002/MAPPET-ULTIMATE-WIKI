# Örnek: Yapılacaklar listesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](yapilacaklar-2.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    // Sağ tık menüsü getContext ile, düğme getLast ile gelir
    var is = String(ctx.getContext() || ctx.getLast() || "");
    var data = ctx.getData();
    var liste = oku(p);
    var i = data.getInt("liste.index");

    if (is === "ekle")
    {
        var yazi = String(data.getString("yeni")).replace(/§/g, "").trim();

        if (yazi === "" || liste.length >= EN_COK) { p.send("§cBoş not eklenmez, en çok " + EN_COK + " not olur."); return; }

        liste.push({ yazi: yazi, bitti: false });
        i = liste.length - 1;
        ctx.get("yeni").label("");           // yazı kutusunu temizle
        data.setString("yeni", "");
    }
    else if (!liste[i]) return;              // seçim yok ya da liste boş
    else if (is === "bitti") liste[i].bitti = !liste[i].bitti;
    else if (is === "sil") { liste.splice(i, 1); i = Math.max(0, i - 1); }
    else if (is === "yukari" && i > 0) { liste.splice(i - 1, 0, liste.splice(i, 1)[0]); i--; }
    else return;

    yaz(p, liste);
    ctx.get("liste").setValues(satirlar(liste)).selected(i);
    data.setInt("liste.index", i);           // sunucudaki kopya da yeni seçimi bilsin
}
```

## Geliştirme fikirleri

- Notlara öncelik rengi eklemek.
- Aynı listeyi sunucu durumuna taşıyıp ekipçe kullanmak.

## İlgili sayfalar

- [Rehber: JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Rehber: liste ve geçmiş tutma](../../rehberler/veri-saklama/liste-ve-gecmis.md)
- [Rehber: bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
