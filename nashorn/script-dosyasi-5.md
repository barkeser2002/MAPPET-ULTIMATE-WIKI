# Script dosyası ve panel ayarları

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 5/6 · [önceki](script-dosyasi-4.md) · [sonraki](script-dosyasi-6.md)

- **Durdurma:** 60 saniye içindeki hata sayısı `scripts.disable_after_errors` eşiğine ulaşırsa script durdurulur. `/mp script enable <id>` ile yeniden açılır. Durdurma sunucu yeniden başlayınca sıfırlanır.

## Ayarlar ve komutlar

| Ayar (McLib yolu) | Tür | Varsayılan | Taraf | Anlamı |
|---|---|---|---|---|
| `scripts.allow_require` | boolean | açık | sunucu | `require()` kullanımına izin verir. |
| `scripts.reload_on_change` | boolean | açık | sunucu | Diskte değişen benzersiz scriptleri otomatik yeniden yükler. |
| `scripts.disable_after_errors` | int | `0` | sunucu | Bir dakikada bu kadar hata verirse scripti durdurur. `0` hiçbirini durdurmaz. |

| Komut | Ne yapar |
|---|---|
| `/mp script exec <hedef> <id> [fonksiyon] [veri]` | Scripti çalıştırır; fonksiyon yazılmazsa `main`. Hedef: oyuncu adı, UUID, `@p` ya da sunucu için `~`. |
| `/mp script reload <id\|*>` | Önbellekteki kodu atar, dosyayı diskten yeniden okur. |
| `/mp script enable <id>` | Durdurulmuş scripti yeniden açar. |

## Örnek

Ortak bir yardımcıyı genel kütüphane yap, sonra bir scripti onu kullanacak şekilde yaz:

```js
// Script: lib_utils (Genel kütüphane işaretli)
function iki_kat(sayi)
{
    return sayi * 2;
}
```

```js
// Script: greet (Benzersiz işaretli, kütüphane listesi boş)
// lib_utils genel kütüphane olduğu için kodun başına otomatik eklenir;
// iki_kat burada doğrudan çağrılabilir.
function main(c)
{
    var s = c.getSubject();
    var sonuc = iki_kat(21);
}
```

Aynı yardımcıyı yalnız bu script için kullanmak istersen `lib_utils`'i genel yapma; panelde **Kütüphaneleri yönet...** ile `greet`'in `libraries` listesine ekle. Böylece yalnız o script onu alır.
