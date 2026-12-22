# Örnek: Bölge karşılama yazısı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](bolge-karsilama.md) · [sonraki](bolge-karsilama-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), anahtar = "karsilama." + p.getUniqueId();
        var eski = String(mappet.get(anahtar) || ""), b = bul(p), yeni = b ? b.ad : "";

        if (eski === yeni) continue;                               // yer değişmedi

        mappet.set(anahtar, yeni);

        if (b)
        {
            p.sendTitleDurations(8, 30, 12);
            p.sendSubtitle(b.alt);                                  // alt başlık başlıktan önce
            p.sendTitle(b.ad);
        }
        else p.sendActionBar(eski + " §7bölgesinden çıktın.");
    }
}
```

## Ayarlar

- `ad`, `alt`: başlık ve altındaki not. Renk kodu kullanabilirsin. Her bölgenin adı farklı olsun.
- `boyut`: 0 ana dünya, -1 Nether, 1 End.
- `x1`, `z1`, `x2`, `z2`: iki köşe, sınır blokları dahil. `x1` ve `z1` küçük olan değerdir; eksi koordinatta -200, -50'den küçüktür.

## Nasıl çalışır

- İç içe bölgelerde listenin üstündeki kazanır, bu yüzden küçük bölgeyi üste yaz. Belediyeden çıkıp şehrin içinde kalan oyuncuya şehrin adı yeniden gösterilir.
- Sınırda `pos.x < b.x2 + 1` denetimi yapılır. 60 numaralı bloğun üstünde duran oyuncunun konumu 60.99 olabilir, `<= 60` onu dışarıda sayardı.
- Oyuncunun son bölgesi bellekte tutulur ve yazı yalnız bölge değişince yollanır.
- Alt başlık başlıktan önce yollanır, çünkü oyun ikisini `sendTitle` gelince gösterir.

## Geliştirme fikirleri

- Bölgeye `ses` alanı ekle ve girişte `playStaticSound` ile çal.
- `y1` ve `y2` ekleyip metro ya da çatı katı gibi yüksekliği olan bölgeler yap.
