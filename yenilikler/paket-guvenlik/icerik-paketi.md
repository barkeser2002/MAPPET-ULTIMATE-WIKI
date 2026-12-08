# İçerik paketi: /mp pack export ve /mp pack import

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](icerik-paketi-2.md)

Bir dünyanın görev, diyalog, script vb. içeriğini tek bir zip dosyasına paketler ve başka bir dünyaya aktarır. Kullanan: sunucu sahibi (yalnız sunucu konsolundan). Oyun içinden ya da panelden kullanılmaz.

## Nasıl kullanılır

1. Sunucu konsolunda dünya çalışırken dışa aktar:
   `/mp pack export <ad> [türler...]`
   Dosya `<dünya>/mappet-packs/<ad>.zip` olarak yazılır. Aynı ad varsa üzerine yazılır.
2. Zip'i başka dünyanın `<dünya>/mappet-packs/` klasörüne kopyala.
3. Hedef dünyada sunucu konsolundan içe aktar:
   `/mp pack import <ad> [overwrite]`
4. İçe aktarılan script'ler onaysız gelir. Konsoldan onayla (bkz. "Sınırlar"). Onaylanana kadar (varsayılan `log` kipinde) çalışır ve bildirilir; `enforce` kipinde çalışmaz.

Ad kuralı: yalnız `A-Z a-z 0-9 _ - .`, en fazla 64 karakter, `.` ile başlayamaz, klasör olamaz. `.zip` ile bitiyorsa olduğu gibi kullanılır, değilse `.zip` eklenir.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `/mp pack export <ad> [türler...]` | Seçili türleri (boşsa hepsini) zip'e yazar |
| `/mp pack import <ad> [overwrite]` | Zip'i açar ve içeriği dünyaya yazar |

Sözdizimi kaynağı: `CommandPackExport.getSyntax()` ve `CommandPackImport.getSyntax()`.

### export argümanları

| Argüman | Zorunlu | Açıklama |
|---|---|---|
| `<ad>` | evet | Paket adı (yukarıdaki kural) |
| `[türler...]` | hayır | Boşsa tüm türler. Birden çok tür boşlukla yazılır. Bilinmeyen tür: `pack.bad_type` hatası, hiçbir şey yazılmaz |

Geçerli türler (`ContentPack.TYPES`, bu sırayla): `quests`, `chains`, `dialogues`, `events`, `functions`, `npcs`, `factions`, `crafting`, `data`, `huds`, `uis`, `scripts`.

Tab tamamlama: 2. argümandan itibaren tür adlarını önerir.
