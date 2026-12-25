# Özel alan: Olaylar, tuşlar ve zamanlayıcı

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 4/5 · [önceki](olaylar-ve-tuslar-3.md) · [sonraki](olaylar-ve-tuslar-5.md)

## Tuşlar

Soldaki **Tuşlar** bölümü bütün scriptlerini tek listede gösterir. Sağdaki kutuya basıp tuşu ver, yanındaki **Fonksiyon** kutusuna istersen fonksiyon adını yaz.

- Tuş, açık bir ekran yokken çalışır; sohbet ya da envanter açıkken çalışmaz.
- Oyun aynı tuşu kullanıyorsa satırda **Bu tuşu oyun da kullanıyor** yazar. Bu yalnız bir uyarıdır: basınca ikisi de çalışır.
- Kabul ettiğin paylaşılan scriptler de listededir. Onlara kendi tuşunu verirsin; tuşun işlemesi için **Paylaşılanlar** bölümünde **Olaylarını aç** düğmesine de basmış olmalısın.

Tuşla başlayan scriptte iki değer daha vardır: `key` tuşun kodudur, `down` ise 1'dir.

```javascript
function main(c)
{
    var s = c.getSubject();

    if (c.getValue("key"))
    {
        s.send("Tuşla başladı, kod: " + c.getValue("key"));
    }
    else
    {
        s.send("Başka bir yoldan başladı");
    }
}
```

Script yalnız tuşa basılınca çalışır, bırakılınca çalışmaz. Bu yüzden `down` hiçbir zaman 0 olmaz. Bırakmayı da yakalayan tuşlar için sunucu ayarındaki [kısayol tuşlarına](../yenilikler/script/kisayol-tuslari.md) bak.
