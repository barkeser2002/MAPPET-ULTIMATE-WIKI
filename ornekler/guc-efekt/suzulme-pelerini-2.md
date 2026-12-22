# Örnek: Süzülme pelerini

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](suzulme-pelerini.md) · [sonraki](suzulme-pelerini-3.md)

```javascript
function suzul(w, p, pos)
{
    var yon = p.getLook();
    var yatay = Math.sqrt(yon.x * yon.x + yon.z * yon.z) || 1;
    var hiz = Math.max(0.1, AYAR.hiz - yon.y * AYAR.dalis);     // aşağı bakınca yon.y eksidir
    var dusus = AYAR.dusus + Math.max(0, -yon.y) * 0.5;

    p.setMotion(yon.x / yatay * hiz, -dusus, yon.z / yatay * hiz);
    p.setFallDistance(0);

    // iki omuzdan ince iz
    var sx = -yon.z / yatay * 0.8, sz = yon.x / yatay * 0.8;

    toz(w, { x: pos.x + sx, y: pos.y + 1.3, z: pos.z + sz }, IZ);
    toz(w, { x: pos.x - sx, y: pos.y + 1.3, z: pos.z - sz }, IZ);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acKapa`, `acikOyuncu`, `toz`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Düşüşü `getMotion()` ile değil iki tick arasındaki yükseklik farkıyla anlarız. Oyuncunun hareketini istemci yönetir; sunucudaki hareket vektörü güvenilir değildir.
- `(-yon.z, yon.x)` bakış yönüne dik vektördür; iki omuzun yerini verir.
- Oyuncuya her tick hız paketi gider. Bu yüzden hız yalnızca süzülürken yazılır, açık durumda beklerken yazılmaz.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Süzülme süresini bir enerji havuzuna bağla: her tick 1 azalsın, yerdeyken dolsun.
- Yanan bloğun üstünden geçince yükselt: altındaki bloğu `getBlock` ile okuyup lav ya da ateşse dikey hızı artı yap.
- Süzülürken pelerinli bir morph tak, inince geri al ([dönüşüm sahnesi](donusum-sahnesi.md) bunu gösterir).
