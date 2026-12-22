# Örnek: İşaret ve dönüş

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](isaret-ve-donus-2.md)

## Nasıl çalışıyor

- Yer, state'te tek bir JSON dizgisi olarak durur; oyuncu çıkıp girse de kalır.
- Hazırlık döngüsü başlangıç konumunu ve önceki turdaki canı kapanışla taşır, her turda karşılaştırır. "Kıpırdama" şartının tamamı bu iki satırdır.
- Bekleme süresi dönüş başlarken yazılır, dönüş bozulursa silinir.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Tek yer yerine üç yer sakla, eğilerek tıkladıkça sırayla seç.
- İşareti dünyada göster: işaret yerinde yalnızca sana görünen bir parçacık döngüsü çalıştır ([tuzak rünü](tuzak-runesi.md) bunu yapar).
- İşaretin süresi dolsun: JSON'a `Date.now()` ekle, 10 dakikadan eskiyse sil.

## İlgili sayfalar

- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)
- [Çalışma O4: Ev noktası](../../calismalar/orta/ev-komutu.md)
