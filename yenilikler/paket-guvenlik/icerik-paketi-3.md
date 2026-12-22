# İçerik paketi: /mp pack export ve /mp pack import

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](icerik-paketi-2.md) · [sonraki](icerik-paketi-4.md)

## Script'lerin onayı

- İçe aktarılan her `scripts/...` dosyası yazılır ve script id'si olarak listelenir (`scripts/a/b.js` → `a/b`). Bu id'ler `Mappet.scripts.reload(id)` ile yeniden yüklenir.
- Yazılan script'ler integrity listesinde ONAYLANMAZ. Kod yorumu: "dosya değişti ya da yeni". Denetim kaydına `SCRIPT` olarak "left unapproved" yazılır.
- Kipe göre davranış (`ScriptIntegrityGate`):

| Kip | Onaysız script |
|---|---|
| `off` | Denetim yok |
| `log` (varsayılan) | Çalışır, bildirilir |
| `enforce` | Çalışmaz, onaylanana kadar |

- Konsolda onay:
  - `/mp security approve <script>`: tek script (id, örn. `a/b`)
  - `/mp security approve all`: diskteki TÜM script'leri onaylar. Import edilmemiş script'ler de onaylanır. Dikkat.
- Import sonunda konsola her onaysız script için `/mp security approve <id>` ipucu yazılır.
- Kip ayarı: `config/mappet_security.json > Hardening > ScriptIntegrity` (`off` | `log` | `enforce`). `/mp security set ScriptIntegrity <kip>` ile hemen değişir, yeniden başlatma gerekmez.

## ContentPack biçimi (özet)

| Alan | Değer |
|---|---|
| Biçim | zip (`ZipOutputStream` / `ZipInputStream`) |
| Manifest | `pack.json`, `format` = 1, `types` = seçili türler |
| Girdi yolu | `<tür>/.../<dosya>.json`, `scripts/.../<dosya>.js` (ya da `.json`) |
| Tek girdi üst sınırı | 8 MiB (`MAX_ENTRY_BYTES`) |
| Toplam üst sınır | 64 MiB (`MAX_TOTAL_BYTES`) |
| Girdi sayısı üst sınırı | 10000 (`MAX_ENTRIES`) |

Import sonucu üç sayaçla raporlanır: yazılan (`written`), korunan (`skipped`), reddedilen (`rejected`). Reddedilen girdiler sebebiyle konsola yazılır:
