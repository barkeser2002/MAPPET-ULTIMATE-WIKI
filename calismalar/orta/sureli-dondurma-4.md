# Çalışma O2: Bakılan oyuncuyu süreli dondurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](sureli-dondurma-3.md)

## Bağlama

- `main`: eşyanın üç sağ tık tetikleyicisine. Tetikleyicinin object değeri yalnızca birkaç blok içindeki varlığı verdiği için hedef ışınla aranıyor, bkz. [sağ tıkın üç tetikleyicisi](../../rehberler/esya-tetikleyici/sag-tik.md).
- `giris`: sunucu ayarlarındaki `player_login` tetikleyicisine, fonksiyon adı `giris`.

## Kendini sına

1. Hedef eğilerek (`isSneaking()`) kurtulabilsin: 5 saniye boyunca her 5 tick'te bir bakan bir döngü ekle.
2. Sunucu kuralı sersemletmeyi ilk vuruşta yasaklıyor. Yeteneği vuruş sayacına bağla: [vuruş tetikleyicisi](../../rehberler/esya-tetikleyici/vurus.md).
3. Hedefe göre süre değişsin: bazı gruplar hiç donmasın, bazıları daha kısa donsun. Bunun tablosu [çalışma İ2](../ileri/bagisiklik-tablosu.md)'de.

Kaynak scriptler: [`DeicideFreeze.js`](../../scripts/DeicideFreeze/index.md), [`DeicideUnFreeze.js`](../../scripts/DeicideUnFreeze/index.md), `sylox.js`, `GravitonCrush.js`
