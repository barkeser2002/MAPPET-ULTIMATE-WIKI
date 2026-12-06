# Çalışma B3: Aç/kapa bayrağı: gece görüşü

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ac-kapa-bayragi.md)

Bu çözümün eksiği: etki 10 dakika sonra biter ama bayrak 1 kalır. Oyuncu ölünce de etki silinir. Kalıcı açık tutmanın yolu, bayrak 1 olduğu sürece etkiyi tazeleyen bir döngüdür; onu [çalışma B5](geri-sayim.md)'ten sonra yazabilirsin.

## Kendini sına

1. Etkiyi her 5 saniyede tazeleyen döngüyü ekle. Döngü bayrak 0 olunca dursun. Hazır kalıp: [iksir etkileri](../../rehberler/efektler/iksir-etkileri.md).
2. Oyuncu hızlıca kapatıp açarsa iki döngü birden çalışır mı? Neden? Yanıtı [hata avı H5](../hata-avi/cift-dongu.md)'te.
3. Aynı scripti hız etkisi (`speed`) için uyarla; seviye scriptin başındaki bir ayardan gelsin.
