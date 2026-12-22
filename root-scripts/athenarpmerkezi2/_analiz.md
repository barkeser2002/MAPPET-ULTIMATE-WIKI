# athenarpmerkezi2.js — analiz

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Oyuncu talep açar, yetkililer üstlenir, devreder, not ekler ve yanıtlar. Roller, öncelik, yanıt şablonları, gecikme uyarıları, memnuniyet puanı ve bildirim kutusu vardır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [boot()](boot.md): oyuncu girişi tetikleyicisi; okunmamış bildirimleri hatırlatır.
- [athenaHandler()](athenaHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `CFG.owners` (`[]`): her zaman Yonetici sayilan oyuncu adlari. Orn: ["OyuncuAdi"]
- `CFG.perPage` (`6`): sayfa basina talep
- `CFG.maxOpenPerType` (`3`): oyuncu basina turdeki en fazla acik talep
- `CFG.cooldownSec` (`45`): iki talep arasi bekleme (saniye)
- `CFG.maxMessages` (`80`): talep basina en fazla mesaj
- `CFG.inboxKeep` (`40`): oyuncu basina saklanan bildirim
- `CFG.logKeep` (`300`): denetim gunlugu uzunlugu
- `CFG.slaOpenHours` (`24`): bu sureyi asan ACIK talepler kirmizi gorunur
- `CFG.slaUrgentHours` (`6`): acil taleplerde sinir
- `CFG.reopenHours` (`72`): cozulen talep bu sure icinde yeniden acilabilir
- `CFG.maxReopen` (`2`): bir talebin en fazla yeniden acilma sayisi

## Dikkat
- `owners` listesi boş gelir. İlk yöneticiyi buraya yazmadan yönetim ekranına kimse giremez.

## İlgili rehberler
- [Düzen kutuları: column, row, scroll](../../rehberler/arayuz/duzen-kutulari.md)
- [Sekmeli ve çok sayfalı panel](../../rehberler/arayuz/sekmeli-panel.md)
- [Eylem metinleri: girdiyi yönlendirme](../../rehberler/sistemler/eylem-metinleri.md)
