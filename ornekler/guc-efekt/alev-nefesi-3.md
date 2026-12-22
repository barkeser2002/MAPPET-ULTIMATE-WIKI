# Örnek: Alev nefesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](alev-nefesi-2.md)

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `doluMu`, `engel`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- `spawnParticles` çağrısında adet 0 olunca parçacık yayılmaz, verilen yöne **uçar**. Nefesin akıyormuş gibi görünmesi bundandır; aynı görüntü nokta dizerek elde edilmez.
- Görüntü 2 tick'te bir, hasar 10 tick'te bir çalışır. Canlılar hasardan sonra yarım saniye korunduğu için daha sık hasar vermek boşa gider.
- Açı karşılaştırması `acos` almadan kosinüsle yapılır: açı küçüldükçe kosinüs büyür.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Süreyi basılı tutmaya bağla: yalnızca `isSneaking()` doğruyken püskürt, bırakınca bitir.
- Yolda yanabilir bloklara ateş koy (blok değiştirdiği için bunu bir ayara bağla).
- Nefes sırasında baş dönüşünü yavaşlat: her tick yaw farkını sınırlayıp `setRotations` ile yaz.

## İlgili sayfalar

- [Bakış konisi](../../rehberler/hedefleme/bakis-konisi.md)
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Hasar verme](../../rehberler/hasar/hasar-verme.md)
