# Çalışma İ7: Büyük işi tick'lere bölme

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](is-kuyrugu-2.md) · [sonraki](is-kuyrugu-4.md)

```javascript
function parcaYap(dunya, is)
{
    var cam = mappet.createBlockState("minecraft:glass", 0);
    var son = Math.min(is.n + TICK_BASI, is.toplam);

    for (; is.n < son; is.n++)
    {
        var x = is.x + is.n % EN;
        var z = is.z + Math.floor(is.n / EN) % EN;
        var y = is.y + Math.floor(is.n / (EN * EN));
        var blok = dunya.getBlock(x, y, z);

        if (!KAYNAK[String(blok.getBlockId())]) continue;

        dunya.setBlock(cam, x, y, z);
        is.degisen++;
    }
}

function haber(c, is, yazi)
{
    var p = c.getServer().getPlayer(is.ad);

    if (p) p.sendActionBar(yazi);
}

function dur(c)
{
    mappet.set("is_etkin", null);
    c.send("§eİş durduruldu.");
}
```

## Neden böyle

- Bütün durum `is` nesnesinde. `parcaYap` nesneyi ilerletir, `adim` ne zaman süreceğine karar verir, `haber` yalnızca yazar. Aynı `adim` başka bir işi de yürütebilir; değişmesi gereken tek yer `parcaYap`'tır.
- `is_etkin` hem "iş var mı" hem "hangisi" sorusunu cevaplar. `dur` çalışınca eski işin sıradaki turu kendi kimliğini bulamaz ve çıkar.
- `try` olmasaydı bir hata döngüyü keser ama `is_etkin` dolu kalırdı; sunucu yeniden başlayana kadar yeni iş başlatılamazdı.
- `getBlock` yüklenmemiş bir yığında hata vermez, hava döndürür. Kimsenin gitmediği yerdeki su bu yüzden sessizce atlanır; büyük alanlarda işi oyuncular oradayken çalıştır.
- `mappet.set` ile tutulan değer sunucu kapanınca silinir. Zamanlanmış çağrılar da silindiği için ikisi hep birlikte sıfırlanır.
