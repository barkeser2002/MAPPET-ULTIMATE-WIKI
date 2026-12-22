# Örnek: Element asası

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](element-asasi-6.md) · [sonraki](element-asasi-8.md)

```javascript
function kabuk(c, ad, el, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= 120) return;

    var pos = p.getPosition();

    for (var i = 0; i < 3; i++)
    {
        halka(p.getWorld(), el.renk, { x: pos.x, y: pos.y + 0.4 + i * 0.6, z: pos.z }, 1 + (i === 1 ? 0.2 : 0), 7, tick * 0.08 * (i % 2 ? -1 : 1));
    }

    c.scheduleScript(3, function (ctx) { kabuk(ctx, ad, el, tick + 4); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `savur`, `doluMu`, `zeminBul`, `engel`, `fx`, `toz`, `nokta`, `cizgi`, `halka`, `ses`, `cubuk`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Mana için hiçbir döngü çalışmaz. Son değer ve yazıldığı an saklanır, okunduğunda aradan geçen süre kadar dolmuş sayılır. Oyuncu çıkıp girse de doğru hesaplanır.
- Dört büyü birbirini tanımaz; hepsi `yap(c, p, el)` biçiminde aynı üç değeri alır. Beşinci element için tabloya bir satır ve bir işlev eklemek yeter.
- `elde` işlevindeki etki 2 saniye verilip yarım saniyede bir tazelenir; asa elden çıkınca kendiliğinden biter.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Element tepkimeleri: buzla yavaşlamış hedefe şimşek 1.5 kat vursun (`hasPotion` ile bak).
- Sağ el ve sol el için ayrı element: `c.getValue("hand")` değerine göre iki state anahtarı kullan.
- Büyüleri seviyeyle aç: [gelişen silah](gelisen-silah.md) örneğindeki gibi seviyeyi asanın NBT'sinde tut.
