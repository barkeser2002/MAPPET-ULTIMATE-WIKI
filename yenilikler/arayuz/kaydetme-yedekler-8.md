# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 8/8 · [önceki](kaydetme-yedekler-7.md)

## Sınırlar ve dikkat edilecekler

- "Kaydedildi" rozeti sunucu yanıtından önce yerelde görünür. Gerçek sonuç için bildirime (Kaydedildi / Kaydedilemedi) bakın.
- Hata bildirimi 8 sn görünür; sohbet mesajı da yazılır, çünkü panel kapalıyken ya da başka panelde iken de kayıt yapılmış olabilir.
- Sunucu `DENIED`, `LOCKED` ya da `FAILED` döndürürse değişiklik sunucuya yazılmamıştır; panel yalnız içerik listesini (`requestDataNames`) sunucuyla yeniden eşitler, içeriği otomatik geri yüklemez.
- Günlük zip alınmaması (disk dolu, `backups.keep` = 0, `mappet` klasörü yok) yalnız log satırıyla anlaşılır; oyun içinde uyarı yoktur.
- `.bak` yalnız bir önceki kaydı tutar. Aynı dosya iki kez kaydedilirse ondan önceki hal kaybolur; uzun süreli geri dönüş için günlük zip kullanılmalıdır.

- `.bak`, `.corrupt-` ve `.tmp` dosyaları günlük zip'e girmez; sunucu klasöründe el ile saklanmaları gerekir.
