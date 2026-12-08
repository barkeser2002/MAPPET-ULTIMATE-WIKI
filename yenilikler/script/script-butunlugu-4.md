# Script bütünlüğü ve onay (Script Integrity)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](script-butunlugu-3.md)

## Sınırlar ve dikkat edilecekler

- **Kilit dosyasını silmek sıfırlar.** Dosya yoksa bir sonraki açılışta ilk kurulum çalışır ve diskteki her script onaylanır. Bu, onaysız kodu sessizce meşrulaştırır.
- **Bozuk kilit dosyası.** Okunamazsa `.corrupt-<zaman>` adıyla kenara taşınır ve liste boş başlar. Tüm script'ler `NEW` olur. `enforce` kipinde hiçbir script çalışmaz; `/mp security approve all` gerekir.
- **Panelde kaydetmek onaydır.** Panele script kaydetme yetkisi olan biri, dosyada değişikliği onaylayabilir. Konsoldaki onay ile aynı etkiye sahiptir.
- **Kapsam yalnız `scripts` klasörü.** Tetikleyicilere gömülü kod kapsam dışıdır.
- **Diske yazabilen biri kilit dosyasını da değiştirebilir.** Liste değişikliği görünür kılar; engellemek için `enforce` gerekir.
- **Hash, ayar dosyasını da kapsar.** `.json` dosyasındaki bir değişiklik de script'i `CHANGED` yapar.
- **Önbellek.** Hash, dosyanın uzunluğuna ve değiştirilme zamanına göre önbelleklenir (`ScriptIntegrity.currentHash`). Aynı uzunluk ve aynı zamana sahip bir düzenleme görülmeyebilir.
- **Bildirim tekrarı.** Aynı id ve hash için bildirim bir kez yapılır. Liste 4096 kayıtta sıfırlanır. İçerik yeniden değişirse yine bildirilir.
- **`approve all` kayıp kayıtları siler.** Diskte olmayan script'lerin onayı da gider.
- **Okunamayan dosya** onaylı sayılmaz (`"unreadable"` hash'i hiçbir kayıtla eşleşmez).
