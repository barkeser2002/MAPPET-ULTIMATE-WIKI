# Örnek: Yörünge bıçakları

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](yorunge-bicaklari-3.md)

## Nasıl çalışıyor

- Bıçakların yeri hiçbir yerde saklanmaz; tick sayısından hesaplanır. Çizim de temas denetimi de aynı formülü kullandığı için görüntü ile hasar birbirini tutar.
- `bicakVar`, açıyı bıçaklar arası dilime göre kalanına indirger. Bütün bıçakları tek tek gezmek yerine tek bir karşılaştırma yeter.
- `bagisik` tablosu canlı başına 10 tick bekletir. Minecraft'ın kendi koruması da bu kadardır; daha sık vurmak hasarı artırmaz, yalnızca ses ve parçacık yığar.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Kalkan işlevi ver: `entity_attacked` tetikleyicisinde `SETLER[ad]` varsa vuruşu iptal et ve bir bıçak eksilt.
- Eğilerek tıklayınca kalan bütün bıçakları aynı anda fırlat.
- Bıçakları eşya modeliyle göster: `displayMorph` ile 2 tick'lik eşya morph'u çiz.

## İlgili sayfalar

- [Parçacık şekilleri](../../teknikler/parcacik-sekilleri.md)
- [Bumerang balta](bumerang-balta.md)
- [Aura seçici](aura-secici.md)
