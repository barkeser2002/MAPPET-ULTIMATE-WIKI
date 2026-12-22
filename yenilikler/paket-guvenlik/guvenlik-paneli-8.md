# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](guvenlik-paneli-7.md) · [sonraki](guvenlik-paneli-9.md)

- `SessionTrustGate.tick`: kayıtlıyken ve kip `enforce` iken periyodik çalışır. Onayı düşen oyuncunun açık panelini kapatır, onayı gelene güncel yetkilerini gönderir.

## Oyuncu denetim kaydı (PlayerAuditLog)

- `MappetSecurity.audit(actor, action)` kayıt ekler. Bellekte en çok 256 kayıt tutulur.
- Dosyaya yazım `<sunucu>/logs/mappet-security/<oyuncu>/<yyyy-MM-dd>.log` yoluna yapılır (`Mappet.java`: `setAuditLogFolder`).
- Klasör adı: harf, rakam, `_` ve `-` dışındaki karakterler `_` olur; en çok 40 karakter; boş ise `_isimsiz`; Windows aygıt adları `_` ile başlar.
- Satır: `[yyyy-MM-dd HH:mm:ss] [aktör] işlem`. Metin tek satıra indirilir, kontrol karakterleri boşluk olur, en çok 512 karakter.
- Günlük dosya sınırı: 8 MB. Dolunca o günün kalan kayıtları yazılmaz; konsola bir kez uyarı yazılır.
- Yazım ayrı bir tek iş parçacığında yapılır. Sunucu kapanırken `flushAuditLog()` bekler (3 sn).
- Aynı aktörün aynı işlemi art arda tekrarlaması bir kez kaydedilir; tekrarlar belleğe de dosyaya da yazılmaz.

## OpNotifier

- `OpNotifier.notifyOps(MinecraftServer, ITextComponent)` çevrimiçi op'lara sohbet mesajı gönderir. Sunucu iş parçacığında (`addScheduledTask`) çalışır.
- Kullanıldığı yerler:
  - `Mappet.java`: veri kurtarıldı bildirimi (`mappet.info.data.recovered`)
  - `ScriptManager.java`: script hatası (`mappet.info.scripts.error_notice`) ve script devre dışı (`mappet.info.scripts.disabled_notice`) bildirimleri
