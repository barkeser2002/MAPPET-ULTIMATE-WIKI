# Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](sertlestirme-3.md) · [sonraki](sertlestirme-5.md)

```
/mp security set <key> [value]
```

- Yalnız **sunucu konsolunda** çalışır. Oyuncu, komut bloğu ve RCON reddedilir (`security.console_only`).
- `<key>` büyük-küçük harf duyarsızdır (`canonicalKey`). Bilinmeyen anahtar `security.unknown_key` hatası verir ve tüm anahtarları listeler.
- `[value]` verilmezse anahtarın geçerli değerini ve kabul edilen değerleri gösterir (`security.hardening_current`).
- `[value]` verilirse dosyaya yazar, denetim kaydına (`CONSOLE`) `Hardening > <anahtar>: eski -> yeni` satırını ekler ve bildirir (`security.hardening_set`).
- Geçersiz değer `security.bad_value` hatası verir, hiçbir şey değişmez. Yalnız `ClientRecheck` için aralık dışı bir sayı hata vermez, en yakın sınıra çekilir (`10` yazarsan `60` olur).
- Sekme tamamlama: anahtar adları ve (`ClientRecheck` hariç) kabul edilen değerler önerilir.

Örnekler:

```
/mp security set ScriptSandbox
/mp security set ScriptSandbox enforce
/mp security set CommandGuard log
/mp security set ClientRecheck 600
/mp security set TrustUuids true
```

Kabul edilen değer özeti (`HardeningModes.allowed`):

| Anahtar | Kabul edilen |
|---|---|
| `ClientLink` | `on \| off` |
| `ClientRecheck` | `0 \| 60..3600` |
| `TrustUuids` | `auto \| true \| false` |
| diğer tüm kipli anahtarlar | `off \| log \| enforce` |

Komut yardımı (`mappet.commands.mp.security.set`, en_US): "Operators cannot change these from the game." Yani bu ayarlar oyun içinden değiştirilemez.

## Presets (hazır izin paketleri)

Bu bölüm güvenlik paneli (GUI) için hazır izin setleridir. Konsol komutu yoktur.
