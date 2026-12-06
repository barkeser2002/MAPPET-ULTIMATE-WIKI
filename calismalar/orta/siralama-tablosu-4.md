# Çalışma O8: Sunucu sıralama tablosu

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](siralama-tablosu-3.md)

## Bağlama

`ekle` bir oyunun bitiş fonksiyonundan çağrılır; aynı dosyada durmalı ya da kütüphane scriptinde olmalı. Denemek için: `/mp script exec @s siralama dene`.

## Kendini sına

1. Tabloya giremeyen oyuncuya "10. sıraya 35 puan kaldı" yaz.
2. Haftalık tablo yap: anahtara hafta numarasını ekle ([O3](gunluk-odul.md)'teki gün numarasını 7'ye böl).
3. Tabloyu menüde göster: ilk üç satır altın, gümüş, bronz renkte. Çizim için [panel çizimi](../../rehberler/grafik/panel-cizimi.md).
4. `tabloOku` dizi olmayan veriyi eliyor ama dizinin içindeki bozuk satırı elemiyor. `skor` alanı sayı olmayan satırları ayıklayan bir süzgeç ekle.

Kaynak scriptler: `arcade.js`, `atari.js`, `athenaarena.js`
