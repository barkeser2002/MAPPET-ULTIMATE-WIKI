# Örnek: Yer değiştirme

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](yer-degistirme.md) · [sonraki](yer-degistirme-3.md)

```javascript
function tasi(e, yer)
{
    e.setPosition(yer.x, yer.y, yer.z);
    e.setMotion(0, 0, 0);
    e.setFallDistance(0);
}

// İki yer arasında birbirine dolanan iki sarmal
function izCiz(w, a, b)
{
    var uz = Math.max(1, uzaklik(a, b));
    var yanX = -(b.z - a.z) / uz, yanZ = (b.x - a.x) / uz;
    var n = Math.min(60, Math.ceil(uz * 4));

    for (var i = 0; i <= n; i++)
    {
        var t = i / n, d = Math.sin(t * Math.PI * 4) * 0.6, y = Math.cos(t * Math.PI * 4) * 0.6;
        var m = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t + 1, z: a.z + (b.z - a.z) * t };

        toz(w, { x: m.x + yanX * d, y: m.y + y, z: m.z + yanZ * d }, MAVI);
        toz(w, { x: m.x - yanX * d, y: m.y - y, z: m.z - yanZ * d }, TURUNCU);
    }
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `uzaklik`, `hedefMi`, `toz`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- İki konum taşımadan **önce** okunur. `p` taşındıktan sonra `p.getPosition()` sorulsaydı hedefin yeri dönerdi.
- `rayTrace` duvarın arkasını görmez, bu yüzden ayrıca görüş hattı denetimi gerekmez.
- `dismount` binekteki varlığı indirir; binekteyken verilen konum geri alınabilir.

## Genişletme fikirleri

- Hedef yoksa baktığın bloğun üstüne ışınlan; eşya hiçbir tıklamada boşa gitmesin.
- İki aşamalı yap: ilk tıklama hedefi işaretlesin (`getUniqueId()` ile sakla), ikincisi nerede olursa olsun değiştirsin.
- Etkinlik için: çevredeki bütün oyuncuların yerini karıştır (konum listesini karıştırıp dağıt).
