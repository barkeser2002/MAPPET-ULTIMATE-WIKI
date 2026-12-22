# amasyalikoordinat.js — analiz

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Liste isimle süzülebilir ve sayfalara bölünür. Sonuç sohbette yalnızca scripti kullanana gösterilir; her kullanım sunucu günlüğüne yazılır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [handleMenu()](handleMenu.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `CFG.ALLOWED_PLAYERS` (`[]`): Boş = herkes. Örn: ["Admin1", "Admin2"]
- `CFG.EXEMPT_PLAYERS` (`[]`): Asla gösterilmeyecek / sorgulanamayacak oyuncular
- `CFG.SHOW_SELF` (`false`): Kendini de listede göster
- `CFG.COOLDOWN_MS` (`3000`): İki sorgu arası bekleme (ms), 0 = kapalı
- `CFG.NOTIFY_TARGET` (`false`): true: hedefe "biri konumunu öğrendi" mesajı gider
- `CFG.ROWS` (`5`): Sayfa başına oyuncu sayısı (en fazla 5 önerilir)
- `CFG.SOUND` (`true`): Başarılı sorguda sadece kullanana ses çal
- `CFG.LOG` (`true`): Sunucu loguna yaz
- `K_SEL` (`"kb_sel"`): Seçili oyuncu
- `K_FILTER` (`"kb_filter"`): Arama metni
- `K_R1` (`"kb_r1"`): Son sonuç satırı 1
- `K_R2` (`"kb_r2"`): Son sonuç satırı 2
- `K_CD` (`"kb_cd"`): Bekleme bitiş zamanı

## Dikkat
- `ALLOWED_PLAYERS` boşken herkes kullanabilir. Yönetim aracı olarak kullanacaksanız listeyi doldurun.
- `EXEMPT_PLAYERS` listesindekiler panelde görünmez.

## İlgili rehberler
- [Yerleşim: rx, ry, wh, anchor](../../rehberler/arayuz/yerlesim.md)
- [Oyuncu seçme listesi ve arama kutusu](../../rehberler/arayuz/oyuncu-secici.md)
- [Sekmeli ve çok sayfalı panel](../../rehberler/arayuz/sekmeli-panel.md)
- [Piksel yazı ve piksel resim](../../rehberler/grafik/piksel-yazi.md)
