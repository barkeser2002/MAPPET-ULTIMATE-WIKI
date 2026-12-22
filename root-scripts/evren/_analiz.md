# evren.js — analiz

[← evren.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Harita bölgelerden oluşur; her bölgenin arazisi ve sahibi vardır. Oyuncular birlik kurar, üye alır, bölge ele geçirir, diplomasi teklifleri gönderir. Olaylar "Tarih" sekmesinde görünür.

## Giriş noktaları
- [main()](main.md): haritayı açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [onJoin()](onJoin.md): oyuncu girişi tetikleyicisi; bekleyen haberleri gösterir.

## Ayarlar
Dosyada açıklamalı 18 ayar var; ilk 14 tanesi:
- `CFG.SEED` (`20260`): Harita tohumu. Değiştirirsen harita değişir (veriyi sıfırla!)
- `CFG.START_GP` (`150`): Yeni kurulan birliğin başlangıç hazinesi (Güç Puanı)
- `CFG.CLAIM_COST` (`40`): Boş bölge toplama bedeli
- `CFG.CLAIM_COOLDOWN_MIN` (`10`): İki bölge toplama arası bekleme (dk)
- `CFG.RECRUIT_COST` (`30`): +10 asker bedeli
- `CFG.MAX_TROOPS` (`100`): Bölge başına en fazla asker
- `CFG.FORT_COST` (`[60, 120, 200]`): Tahkimat 1, 2, 3. seviye bedelleri
- `CFG.ATTACK_MIN` (`10`): Bir saldırıda en az gönderilecek asker
- `CFG.RP_WINDOW_MIN` (`10`): Saldırıdan sonra bu süre sadece RP savaşı; sonra otomatik çözüm açılır
- `CFG.INCOME_CAP_HOURS` (`48`): Çevrimdışıyken en fazla bu kadar saatlik gelir birikir
- `W` (`520, H = 312`): panel boyutu
- `CY` (`64`): içerik alanı başlangıcı (sekmelerin altı)
- `TS` (`24`): karo boyutu
- `MX` (`12, MY = 66`): harita başlangıcı

## Dikkat
- `CFG.ADMINS` boş gelir; yönetim yetkisi için kendi adınızı ekleyin.
- Bütün veri sunucu state'lerinde durur, sunucu kapansa da kalır.

## İlgili rehberler
- [Tuş atama: keybind ve getHotkey](../../rehberler/grafik/tus-atama.md)
