# codemanbilgisayar.js — analiz

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_analiz-2.md)

## Ne yapar
"AthenaOS 3": oyun içinde çalışan bir rol yapma bilgisayarı. Masaüstü, başlat menüsü, bildirim merkezi ve dokuz uygulama: Posta, Dosyalar, Çizim, Galeri, Haberler, Hesap, Mayın, Ayarlar, Sistem. 4660 satır, 252 işlev; wikideki en büyük script. Eski sürümü [test.js](../test/index.md).

## Giriş noktaları
- [main()](main.md): bilgisayarı açar. Eşya, blok, tuş ya da komut tetikleyicisine bağlanır.
- [giris()](giris.md): `player_login`. Oyuncuyu rehbere ekler, posta kutusunu hazırlar; okunmamış posta ya da haber varsa 60 tick sonra haber verir.
- [pcHandler()](pcHandler.md): arayüz işleyicisi. Asıl işi [pcHandlerIc()](pcHandlerIc.md) yapar; dıştaki işlev hatayı yakalayıp oyuncuya ve günlüğe yazar.
- Yönetici komutları (`/mp script exec <oyuncu> <script> <işlev> <veri>`): [haberEkle()](haberEkle.md), [haberKategori()](haberKategori.md), [yetkiliEkle()](yetkiliEkle.md), [yetkiliSil()](yetkiliSil.md), [postaDuyuru()](postaDuyuru.md), [postaSifirla()](postaSifirla.md).

## Ayarlar: `CONFIG`
- Posta: `maxMail` (90), `maxGovde` (2500 karakter), `maxAlici` (6), `gonderBekleme` (3000 ms), `dakikaLimit` (8), `kargo` (eldeki eşyayı postayla gönderme), `ekMaxKarakter` (6000).
- Dosya ve çizim: `maxDosya` (150), `maxGaleri` (30), `maxUndo` (15), tuval 32x20.
- Haber: `maxHaber` (60), `maxKategori` (12), `yetkililer` (haber yazabilenler; OP olmak yetmez).
- Ekran: pencere en az 400x236, en çok 760x470; ölçülemeden önce 480x270 varsayılır.
- `TEMALAR` (7 renk teması), `DUVARLAR` (6 duvar kâğıdı), `UYGULAMALAR` (uygulama listesi), `PALET` (32 renkli çizim paleti).
