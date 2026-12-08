# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](kaydetme-yedekler-4.md) · [sonraki](kaydetme-yedekler-6.md)

**2. Günlük dünya yedeği (`mappet-backups`).**
- Dünya klasöründeki `mappet` klasörü günde bir kez `<dünya>/mappet-backups/mappet-YYYY-MM-DD.zip` olarak sıkıştırılır.
- Dahil edilmeyenler (`ContentBackup.contentFilter`): `audio` klasörü, `.bak`, `.corrupt-` ve `.tmp` dosyaları.
- En yeni `backups.keep` kadar zip tutulur; daha eskiler silinir (`BackupSchedule.toDelete`). Dosya adı tarihinden sıralanır, dosya zamanına bakılmaz. Farklı adlı dosyalara dokunulmaz.
- Sunucu açılınca iş başlar (ilk kontrol 30 sn sonra, sonra saatte bir; `BackupJob.FIRST_DELAY_SECONDS = 30`, `CHECK_EVERY_SECONDS = 3600`). O gün zip zaten varsa yeni zip yapılmaz, yalnız eski zip temizliği yapılır.
- Disk alanı yetmezse (zip boyutu + 256 MB boşluk) o gün zip yapılmaz, log'a yazılır; ertesi gün tekrar denenir. Bir gün başarısız olduğunda o gün bir daha denenmez (saatte bir sel olmasın diye).
- Yazılan zip yarım bırakılmaz; durdurma (`BackupJob.stop`, sunucu kapanırken `Mappet.java` çağırır) sırasında yarım kalan zip atılır.

## Script API

Yok. Bu konu script'lerden çağrılmaz; yedekleme ve kayıt işlemleri yalnız sunucu ve panel tarafındadır.

## Ayarlar ve komutlar

| Ayar (McLib yolu) | Tür | Varsayılan | Aralık | Taraf | Açıklama |
|---|---|---|---|---|---|
| `backups.keep` (Ayarlar > Yedekler > "Saklanacak yedek") | tamsayı | `7` | 0–365 | Sunucu | Saklanacak günlük zip sayısı. `0` yedeği kapatır, var olan zip'lere dokunmaz. Sunucu açılırken uygulanır. |

- Kaynak: `Mappet.java` içinde `builder.category("backups").getInt("keep", 7, 0, 365)`; `backupsKeep` alanında tutulur.
- Zip'ler `<dünya>/mappet-backups/` klasöründedir (`DimensionManager.getCurrentSaveRootDirectory()` altında).
- Komut yoktur.
