# PolatCiftPortal.js — analiz

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Biri ayağın 1 blok altında, diğeri başın 5 blok üstünde iki portal görseli açılır. Oyuncu üst portaldan süzülerek iner, alt portala girince hasar alır ve yine üstten çıkar. Döngü oyuncu ölene, çıkana ya da kullanan durdurana kadar sürer.

## Giriş noktaları
- [main()](main.md): döngüyü başlatır; aynı hedefte tekrar çalıştırınca durdurur.

## Ayarlar
Dosyada açıklamalı 43 ayar var; ilk 14 tanesi:
- `HERKES_KULLANSIN` (`true`): true: script herkese açık | false: sadece SAHIP_ADI ve YETKILILER kullanır
- `SAHIP_ADI` (`"OyuncuAdi"`): HERKES_KULLANSIN = false iken kullanabilen kişi (büyük/küçük harf fark etmez)
- `YETKILILER` (`[]`): başka kullanabilecekler. Örn: ["Ali", "Veli"]
- `IGNORE_KORUMA` (`false`): true: koruma_sistemi.js ile korunan oyuncuyu da dahil et
- `MENZIL` (`64`): baktığın oyuncu en fazla kaç blok uzakta olabilir
- `TOLERANS` (`0.9`): nişan toleransı (blok): oyuncunun gövdesine yakın bakman yeterli
- `HASAR` (`40`): her geçişte alınan hasar
- `SUZUL_SEVIYE` (`230`): iniş hızı: 254 = çok yavaş (~1 blok/sn) | 253 = ~2 blok/sn | 252 = ~3 blok/sn (varsayılan)
- `SUZUL_SURE` (`20`): süzülme efekti en fazla kaç saniye sürsün (yere inince zaten biter)
- `YERE_TICK` (`8`): üst portaldan çıktıktan en az kaç tick sonra "yere indi mi" bakılsın
- `HAVAYA_CIK` (`5`): hedef yerdeyse başlamadan önce kaç blok havaya çıkarılsın
- `LIFT_BEKLE` (`10`): havaya çıktıktan kaç tick sonra asıl döngü (portallar + iniş) başlasın
- `MESAJ_HEDEF` (`false`): true: hedef oyuncuya her geçişte "portal seni çekiyor" mesajı gider
- `MESAJ_MESAFE` (`30`): aktif/deaktif mesajını kaç blok mesafedeki herkes görsün (hedef oyuncuya göre)
