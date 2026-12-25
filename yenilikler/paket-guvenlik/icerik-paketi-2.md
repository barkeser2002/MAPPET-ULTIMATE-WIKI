# İçerik paketi: /mp pack export ve /mp pack import

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](icerik-paketi.md) · [sonraki](icerik-paketi-3.md)

### import argümanları

| Argüman | Zorunlu | Açıklama |
|---|---|---|
| `<ad>` | evet | `<dünya>/mappet-packs/<ad>.zip` dosyası. Yoksa `pack.missing` |
| `overwrite` | hayır | Yalnız tam olarak `overwrite` yazılırsa üzerine yazar. Başka bir değer sessizce yok sayılır |

## Dosya yerleri

| Ne | Nerede |
|---|---|
| Paket zip'i (export yazar, import okur) | `<dünya>/mappet-packs/<ad>.zip` |
| İçe aktarılan dosyalar | `<dünya>/mappet/<tür>/...` (yani `Mappet.worldFolder`, MOD_ID = `mappet`) |

Örnek: zip içinde `quests/giris/bolum1.json` varsa hedef `<dünya>/mappet/quests/giris/bolum1.json` olur.

## Zip içeriği

- Kök dizinde `pack.json` vardır. İçeriği: `{"format":1,"types":[...]}` (export'un seçtiği türler). Import bu dosyayı atlar; içeriğine bakmaz.
- Diğer girdiler: `<tür>/<alt klasörler>/<dosya>` biçiminde. Klasör yapısı korunur, dosyalar ad sırasıyla yazılır.
- Dahil olan dosyalar:
  - `.json` (her tür için)
  - `.js` (yalnız `scripts/` altında)
- Dahil olmayanlar: yedekler (`.bak`, `.corrupt-` içeren adlar), nokta ile başlayan dosya ve klasörler, başka uzantılar, ayarlar, state'ler ve script depoları (bunlar `TYPES` içinde değil). 1.3.38 ve üstünde [kilitli scriptler](script-kilidi.md) de girmez.

## Çakışma: var olan dosya ne olur

| Durum | Sonuç |
|---|---|
| Hedefte aynı yolda dosya var, `overwrite` yok | Dosya korunur, değişmez. Sayaçta "korundu" olarak sayılır |
| Hedefte aynı yolda dosya var, `overwrite` var | Dosya paketteki sürümle değiştirilir |
| Hedefteki script kilitli (1.3.38) | `overwrite` olsa da değişmez, "Reddedildi" yazılır |
| Hedefte yok | Yazılır |

Birleştirme (merge) yoktur: dosya ya tamamen korunur ya tamamen değişir.
