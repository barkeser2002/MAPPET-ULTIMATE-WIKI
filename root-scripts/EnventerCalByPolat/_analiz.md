# EnventerCalByPolat.js — analiz

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
En fazla 20 bloktaki oyuncu `rayTrace` ile bulunur; ana envanter, hızlı erişim çubuğu, zırh ve ikinci el aynı panelde gösterilir. Eşyaya tıklayıp "Çal!" butonuna basınca eşya hedeften silinir, kullanana eklenir.

## Giriş noktaları
- [main()](main.md): hedefi bulur ve envanteri açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `MAKS_MESAFE` (`20`): bakılan oyuncuya en fazla kaç blok
- `IZGARA_X` (`-117`): 9 sütun * 26 = 234 piksel, ortalamak için

## Dikkat
- Yetki denetimi yoktur: scripti çalıştırabilen herkes eşya alabilir. Tetikleyiciyi kimin kullanabileceğini siz sınırlayın.

## İlgili rehberler
- [Hata yakalama ve log](../../rehberler/temeller/hata-yakalama.md)
- [Yerleşim: rx, ry, wh, anchor](../../rehberler/arayuz/yerlesim.md)
- [Açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Kapanışı yakalama ve menü ayarları](../../rehberler/arayuz/kapanis-ve-ayarlar.md)
- [Menüde eşya ve morph önizleme](../../rehberler/arayuz/onizleme.md)
- [Tıklama alanı: ui.click](../../rehberler/grafik/tiklama-alani.md)
- [Bakılan varlığı bulma: rayTrace](../../rehberler/hedefleme/bakilan-varlik.md)
- [Envanteri okuma ve değiştirme](../../rehberler/envanter/envanter-okuma.md)
