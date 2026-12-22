# Çalışma O9: Madenci sayacı ve ödül eşikleri

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](blok-sayaci-2.md)

## Neden böyle

- `eski < eşik && yeni >= eşik` koşulu yalnızca eşiğin **geçildiği** blokta doğrudur. "Ödül alındı" diye ayrı bir kayıt tutmaya gerek kalmaz.
- Tetikleyici her blok kırılışında çalışır, yani sunucunun en sık çalışan scriptlerinden biri olur. Bu yüzden ilk iki satır elemedir: ilgisiz blokta hiçbir state okunmaz.
- `PUAN.hasOwnProperty(blok)` yerine `if (!PUAN[blok])` da çalışırdı; ama ileride puanı 0 olan bir blok eklenince sessizce elenirdi.
- Ödüller tabloda: yeni eşik eklemek tek satırdır ve sıra önemli değildir.

## Bağlama

Sunucu ayarlarında `block_break` tetikleyicisine script bloğu eklenir. `p.getGameMode()` 0 hayatta kalma, 1 yaratıcı kiptir.

## Kendini sına

1. Oyuncu cevheri ipeksi dokunuşlu kazmayla alıp geri koyarak sonsuz puan toplayabilir. `block_place` tetikleyicisine bağlı ikinci bir fonksiyon, konan cevherin puanını geri düşsün. Eşik ödülünü iki kez alma yolu açılır mı? Nasıl kapatırsın?
2. `main` yerine `durum` fonksiyonu ekle: bir sonraki eşiğe kaç puan kaldığını yazsın.
3. En çok puanlı on madenciyi göster: [O8](siralama-tablosu.md).
