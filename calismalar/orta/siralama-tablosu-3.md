# Çalışma O8: Sunucu sıralama tablosu

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](siralama-tablosu-2.md) · [sonraki](siralama-tablosu-4.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var tablo = tabloOku(c);
    var ben = String(p.getName());

    p.send("§6§lEn iyi " + EN_COK);

    if (tablo.length === 0) { p.send("§7Henüz kayıt yok."); return; }

    for (var i = 0; i < tablo.length; i++)
    {
        var s = tablo[i];

        p.send((s.ad === ben ? "§a" : "§7") + (i + 1) + ". §f" + s.ad + " §7- §e" + s.skor);
    }
}

// deneme girişi: rastgele bir skor işler
function dene(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var skor = Math.floor(Math.random() * 1000);
    var sira = ekle(c, String(p.getName()), skor);

    p.send("§7Skor §e" + skor + (sira ? "§7, sıran §f" + sira : " §7tabloya giremedi"));
}
```

## Neden böyle

- Tablo nesne değil dizi: sıra bilgisi verinin kendisinde durur ve kırpmak tek satırdır. [Rekor ve sayaç](../../rehberler/veri-saklama/rekor-ve-sayac.md) tarifindeki nesne biçimi bütün oyuncuları tutar ve sonsuza kadar büyür.
- `(b.skor - a.skor) || (a.an - b.an)`: skor farkı sıfır değilse o kullanılır; sıfırsa `||` ikinci ölçüte geçer ve erken yapan öne gelir.
- `an` yalnızca skor iyileşince güncelleniyor. Her denemede güncellenseydi, rekorunu tekrar edemeyen oyuncu eşitlikte geriye düşerdi.
- Anahtarın adında sürüm var (`_v1`). Biçim değişirse yeni anahtara geçilir, eski veri bozulmadan durur, bkz. [çalışma İ6](../ileri/veri-gocu.md).
- Oku, değiştir, yaz üçlüsü tek bir fonksiyon çağrısında bitiyor. Scriptler sunucunun ana iş parçacığında sırayla çalıştığı için iki oyuncunun kaydı birbirini ezmez; araya `scheduleScript` girseydi ezebilirdi.
