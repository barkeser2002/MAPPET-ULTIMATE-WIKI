# Kopya kâğıdı: Renk kodları

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](renk-kodlari-2.md)

## Yazıda: § kodları

`p.send`, `sendTitle`, `sendActionBar`, buton ve etiket yazıları `§` kodlarını tanır. Sağ sütun, aynı rengin arayüz çağrılarındaki sayı karşılığıdır.

| Kod | Renk | Sayı |
| --- | --- | --- |
| `§0` | Siyah | `0x000000` |
| `§1` | Koyu mavi | `0x0000aa` |
| `§2` | Koyu yeşil | `0x00aa00` |
| `§3` | Koyu turkuaz | `0x00aaaa` |
| `§4` | Koyu kırmızı | `0xaa0000` |
| `§5` | Mor | `0xaa00aa` |
| `§6` | Altın | `0xffaa00` |
| `§7` | Gri | `0xaaaaaa` |
| `§8` | Koyu gri | `0x555555` |
| `§9` | Mavi | `0x5555ff` |
| `§a` | Yeşil | `0x55ff55` |
| `§b` | Turkuaz | `0x55ffff` |
| `§c` | Kırmızı | `0xff5555` |
| `§d` | Pembe | `0xff55ff` |
| `§e` | Sarı | `0xffff55` |
| `§f` | Beyaz | `0xffffff` |

## Biçim kodları

| Kod | Etki |
| --- | --- |
| `§l` | Kalın |
| `§o` | Eğik |
| `§n` | Altı çizili |
| `§m` | Üstü çizili |
| `§k` | Sürekli değişen karışık harfler |
| `§r` | Rengi ve biçimi sıfırlar |

- Renk kodu biçimi de sıfırlar. Önce renk, sonra biçim yazılır: `§c§lDİKKAT`. Tersi (`§l§c`) kalın yazmaz.
- Alışılmış düzen: etiket gri (`§7`), değer beyaz ya da sarı, hata kırmızı (`§c`), başarı yeşil (`§a`).
- Dosya kodlaması bozulursa `§` soru işaretine döner. Kodlamadan bağımsız yazım: `"§aMerhaba"`.

## Arayüzde: sayı renkleri

| Nerede | Biçim | Örnek |
| --- | --- | --- |
| `etiket.color(...)`, `buton.background(...)` | `0xRRGGBB` | `0xffaa00` altın |
| `g.rect`, `g.gradient`, `g.text` (grafik katmanı) | `0xAARRGGBB` | `0xff000000` opak siyah |
| `liste.background(...)`, `etiket.background(...)` | `0xAARRGGBB` | `0x88000000` yarı saydam siyah |
