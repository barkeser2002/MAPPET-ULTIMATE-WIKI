# Çalışma B4: Bekleme süreli şifa

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bekleme-sureli-sifa.md)

## Neden böyle

- Denetimlerin sırası önemli: önce bekleme, sonra "can tam mı", en son harcama. Zamanı state'e yazan satır bütün denetimlerden sonra gelir; böylece işe yaramayan basış süreyi harcamaz.
- `Math.ceil` kalan süreyi yukarı yuvarlar. 0.4 saniye kalmışken "0 sn" yerine "1 sn" yazar.
- `Math.min(p.getMaxHp(), ...)` canı sınırlar. En yüksek can 20 olmayabilir; morph ya da eşya değiştirmiş olabilir, bu yüzden sabit sayı yerine `getMaxHp()`.
- `Date.now()` gerçek saattir, sunucu kapalıyken de ilerler. Oyun içi süre gerekiyorsa `p.getWorld().getTotalTime()` tick sayar.

## Kendini sına

1. Şifa verildiğinde oyuncunun çevresinde kalp parçacığı çıkar (`heart` türü), bkz. [parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md).
2. Eşyaya bağlandığında eşya ikonunda gri bekleme örtüsü görünsün: `p.setCooldown(p.getMainItem(), 200)`.
3. Bekleme süresini oyuncuya özel yap: state'te `sifa_bekleme` varsa onu, yoksa 10 saniyeyi kullan.

Bu scripti bir eşyaya bağlamak için: [scripti eşyaya bağlama](../../rehberler/esya-tetikleyici/scripti-baglama.md).
