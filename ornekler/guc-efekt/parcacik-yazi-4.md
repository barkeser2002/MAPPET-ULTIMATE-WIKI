# Örnek: Parçacık yazısı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](parcacik-yazi-3.md) · [sonraki](parcacik-yazi-5.md)

```javascript
function ciz(c, noktalar, d, tick)
{
    if (tick >= d.boy / 0.9 + AYAR.sure) return;        // yazılma süresi + kalma süresi

    var w = c.getWorld(), acilan = tick * 0.9;          // soldan sağa açılma

    for (var i = 0; i < noktalar.length; i++)
    {
        var n = noktalar[i];

        if (n.s > acilan) continue;

        var u = (n.s - d.boy / 2) * AYAR.aralik, t = n.s / d.boy;

        toz(w, { x: d.x + d.sagX * u, y: d.y + (4 - n.y) * AYAR.aralik, z: d.z + d.sagZ * u }, [
            AYAR.renk1[0] + (AYAR.renk2[0] - AYAR.renk1[0]) * t,
            AYAR.renk1[1] + (AYAR.renk2[1] - AYAR.renk1[1]) * t,
            AYAR.renk1[2] + (AYAR.renk2[2] - AYAR.renk1[2]) * t
        ]);
    }

    c.scheduleScript(3, function (ctx) { ciz(ctx, noktalar, d, tick + 4); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `goz`, `toz`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Her satır beş bitlik bir sayıdır. `harf[y] & (16 >> bit)` o sütunun dolu olup olmadığını sorar. Yeni karakter eklemek için ızgarayı kâğıda çiz, satırları ikilik sayı gibi oku.
- Nokta listesi bir kez hazırlanır, döngü yalnızca çizer.
- On dört harf yaklaşık 170 nokta eder. Uzun yazıyı kalabalık yerde sürekli gösterme; kalıcı yazı için hologram morph daha uygundur.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).
