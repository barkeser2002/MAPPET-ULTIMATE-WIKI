# Özel alan: İşlem limiti, sınırlar ve konsol

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](sinirlar-2.md)

## Öteki sınırlar

Herkes için aynıdır. Kurucular [değiştirebilir ya da kaldırabilir](kurucular.md); yeniden başlatma gerekmez.

| Sınır | Varsayılan |
| --- | --- |
| Bütün dosyalar | 512 KB |
| Bir dosya | 512 KB |
| Script, HUD, arayüz sayısı | 100, 10, 10 |
| Aynı anda açık HUD | 3 |
| En kısa zamanlayıcı | 50 ms |
| Depo | 200 göz, 8 MB, eşya başına 256 KB |
| Morph yedeği | 50 tane, her biri 64 KB |

Sınıra takılınca çıkan yazılar:

| Yazı | Ne yapmalı |
| --- | --- |
| Alanın doldu: sınır ... KB. | Büyük dosyaları küçült ya da kurucudan sınırı yükseltmesini iste |
| Bu dosya ... KB. Bir dosya en çok ... KB olabilir. | Dosyayı küçült ya da kurucudan sınırı yükseltmesini iste |
| Bundan en çok ... tane olabilir. | Eskilerden birini sil |
| Ekranda en çok ... HUD açık olabilir. | Bir HUD'u kapat |

Alandaki **Yer** göstergesi dosyaların ne kadar yer tuttuğunu gösterir.

## Scripti hafifletme

- Zamanlayıcıyı saniyede bire çek; gösterge için bu çoğunlukla yeter.
- Büyük taramayı [`scheduleScript`](../rehberler/zamanlama/gecikmeli-calistirma.md) ile parçalara böl.
- `while (true)` yazma. Bekleme için döngü değil zamanlama kullan.

Genel öneriler: [performans ve takılma](../sss/performans.md).
