# Script bütünlüğü ve onay (Script Integrity)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](script-butunlugu-2.md) · [sonraki](script-butunlugu-4.md)

## Komutlar

Hepsi yalnız sunucu konsolunda çalışır. Oyundan kullanılamaz.

| Komut | Ne yapar |
|---|---|
| `/mp security approve <script>` | Script'i diskteki haliyle onaylar. Diskte dosyası yoksa hata verir ("Nothing was approved"). Tab tamamlama onaysız script'leri ve `all`ı önerir. |
| `/mp security approve all` | Diskteki her script'i onaylar. Diskte olmayan kayıtları siler. |
| `/mp security integrity` | Özet satırı (onaylı, değişmiş, yeni, kayıp, kip, liste yolu). Onaysızları en fazla 50 satır gösterir, sonra ipucu. Hepsi onaylıysa "Every script on disk is approved". |
| `/mp security set ScriptIntegrity <off\|log\|enforce>` | Kipi değiştirir ve dosyaya yazar. Her denetimde okunduğu için hemen geçerlidir. |

## Paket içe aktarma (içerik paketi)

- `/mp pack import` ile gelen script'ler **onaysız** gelir. Kod `ContentPack` tarafından yazılır, `CommandPackImport` ise onay vermez.
- Komut uyarı yazar: "Henüz onaylanmamış script'ler: ..." ve her biri için `/mp security approve <id>` ipucu.
- Paket içindeki script'ler yeniden yüklenir (`Mappet.scripts.reload(id)`). Kip `enforce` ise onaylanana kadar çalışmazlar; `log` ise çalışır ve bildirilir.
- Varsayılan `log` kipinde paket script'leri hemen çalışır. Sunucu sahibi `/mp security integrity` ile onaylamadan önce kodu gözden geçirmelidir.
