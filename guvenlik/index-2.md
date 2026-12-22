# Güvenlik: scripte açık ve kapalı olanlar

[← Master](../wiki.md)

Parça 2/3 · [önceki](index.md) · [sonraki](index-3.md)

## Kod taraması

Mappet scripti kaydederken ve çalıştırırken metnini de tarar. `java.io.FileOutputStream`, `java.io.FileWriter`, `java.net.URL` ya da süreç başlatan bir ifade geçiyorsa script ne kaydedilir ne çalışır; ifadenin yorumda ya da hiç çağrılmayan bir fonksiyonda durması sonucu değiştirmez. Günlükte `[Mappet-Guard]` satırı hangi ifadeye takıldığını yazar. O bölümü sil.

## Komutlar

Scriptin çalıştırdığı şu komutlar engellenir, `execute` içine sarılsa da:

- Yetki: `op`, `deop`
- Erişim: `whitelist`, `ban`, `ban-ip`, `pardon`, `pardon-ip`
- Sunucu: `stop`, `restart`, `reload`, `save-off`

Engellenen komut çalışmaz, `executeCommand` 0 döner ve günlüğe `[Mappet-CommandGuard] ENGELLENDI` satırı düşer. `tp`, `give`, `effect`, `title`, `playsound`, `summon`, `kick` gibi komutlar serbesttir.

## Dosyalar ve süreçler

Script yalnızca dünyanın `mappet` klasörüne yazabilir; süreç başlatamaz ve sunucuyu kapatamaz. Veri saklamak için dosya yerine [state](../rehberler/veri-saklama/state-temelleri.md) ya da [script deposu](../yenilikler/script/depolama.md) kullan. Ayrıntı: [dosya kuralları](../yenilikler/script/sandbox-7.md).

Kotlin (`.kts`) ve Python (`.py`) scriptleri çalışmaz; o motorlar kapalıdır.
