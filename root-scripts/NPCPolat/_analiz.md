# NPCPolat.js — analiz

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Oyuncu menüden bot oluşturur, sayısını ve görünümünü ayarlar, botlara takip, saldırı ve bekleme emri verir. Sohbette `!` ile biten komutlar emirleri menüsüz verir; `botspawn!` ise doğrudan bot oluşturma ekranını açar. Botların kimlikleri, modu ve hedefi oyuncunun state'lerinde tutulur; botlar sohbette kendilerine sorulan sorulara da cevap verir.

## Giriş noktaları
- [main()](main.md): menüyü açar; sohbetten çağrıldıysa mesajı işler.
- [chat()](chat.md): sohbet tetikleyicisi.
- [sifreEkraniAc()](sifreEkraniAc.md): ilk kullanımda şifre sorar.
- [sifreHandler()](sifreHandler.md): girilen şifreyi denetler.

## Ayarlar
Dosyada açıklamalı 53 ayar var; ilk 14 tanesi:
- `SAHIPLER` (`["oyuncuadi"]`): Script sahipleri (küçük harfle). Yönetim butonları sadece bu kişilerde görünür
- `NPC_ID` (`"npcpolat"`): Mappet NPC panelindeki NPC ID
- `MAX_BOT` (`100`): Tek seferde max bot sayısı
- `VARSAYILAN_HASAR` (`10`): NPC'nin hasarı okunamazsa kullanılacak hasar (2 = 1 kalp)
- `SIRA_BOT` (`4`): Bir sırada kaç bot olsun (4'lü sıralar)
- `SPAWN_ONU` (`3`): Doğarken ilk sıra senden kaç blok ilerde olsun
- `TICK_ARALIK` (`2`): Döngü hızı (tick). 20 tick = 1 sn. Küçük = gecikme az
- `YURUME_HIZ` (`1.6`): Yol bulma hızı çarpanı (1.0 normal)
- `ARKA_MESAFE` (`1.8`): İlk sıranın arkanda duracağı mesafe (blok). Küçük = daha yakın
- `ARALIK` (`1.1`): Botlar arası boşluk (blok). 1.0'ın altına düşürme, üst üste biner
- `BOT_DURMA` (`0.5`): Yerine bu kadar yaklaşan bot durur
- `SEP_MESAFE` (`0.9`): Bundan yakın botlar birbirini iter
- `SEP_KUVVET` (`0.1`): İtme gücü (büyütürsen daha sert ayrılırlar)
- `VURUS_MESAFE` (`3.0`): Saldırıda bu mesafeye gelince vur
