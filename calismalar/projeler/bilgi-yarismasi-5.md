# Proje P5: Sohbette bilgi yarışması

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](bilgi-yarismasi-4.md)

## Bağlama

`main` ve `iptal` komutla çalışır: `/mp script exec @s yarisma`, `/mp script exec @s yarisma iptal`. `sohbet` fonksiyonu sunucu ayarlarında `player_chat` tetikleyicisine eklenir; script bloğunda fonksiyon adı olarak `sohbet` yazılır.

## Denetim listesi

- Doğru cevap verilen soruda 20 saniye sonra "Süre doldu" yazısı **çıkmamalı**.
- Aynı anda iki kişi cevap yazınca yalnızca ilki puan almalı.
- "KUM", "Kum" ve "kum" üçü de kabul edilmeli.
- Yarışma sürerken `iptal` çalıştır ve hemen yeniden başlat: eski yarışmanın sorusu araya girmemeli. Girerse nedenini bul; ilk geliştirme fikri bunun çözümü.

## Geliştirme fikirleri

1. `iptal` sonrası bekleyen `sor` çağrısı yeni yarışmanın sorusunu erken sorabilir. Yarışmaya kimlik ver ve zamanlanan çağrılar kimliği sınasın.
2. Hızlı cevap çok puan getirsin: ilk 5 saniyede 3, sonra 2, sonra 1.
3. Matematik sorularını script üretsin: iki rastgele sayı, cevabı hesapla.
4. Soruları koddan ayır: ayrı bir kütüphane scriptinde dursun ([ayar dosyası](../../rehberler/temeller/ayar-dosyasi.md)).
