# Çalışma O4: Sohbet komutu: ev noktası

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ev-komutu-2.md)

## Neden böyle

- İki satırlık tanıma, komutu başka kelimelerden ayırır: mesaj `!ev` ile başlamalı ve dördüncü karakter ya hiç olmamalı ya da boşluk olmalı.
- `evOku` üç şeye karşı korur: kayıt yok, kayıt bozuk (JSON değil), kayıt eksik (sayı olmayan alan). Üçünde de `null` döner ve çağıran tek bir denetimle yetinir. `setPosition` sayı olmayan değerde hata fırlattığı için bu denetim şarttır.
- Işınlanınca hız ve düşme mesafesi sıfırlanıyor. Düşerken komutu yazan oyuncu evine varınca birikmiş düşme hasarını yemez.
- Her alt komut kendi fonksiyonunda. `main` yalnızca yönlendirir; dördüncü komutu eklemek bir satırdır.

## Bağlama

Sunucu ayarlarında `player_chat` tetikleyicisine script bloğu olarak eklenir, bkz. [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md).

## Kendini sına

1. Işınlanmayı 3 saniye geciktir; oyuncu bu sürede yerinden oynarsa iptal olsun. Başlangıç konumunu sakla, sürenin sonunda karşılaştır.
2. Adlı evler ekle: `!ev koy maden`, `!ev maden`, `!ev liste`. Kaydı `{ maden: {...}, cati: {...} }` biçimine çevir ve en çok üç ev tut.
3. Komutu Türkçe harfe duyarsız yap: `!EV KOY` ve `!ev koy` aynı çalışsın. `toLowerCase` büyük İ harfinde ne yapıyor? Çözüm [sohbet komutu](../../rehberler/sohbet-ve-komut/sohbet-komutu.md) tarifindeki `sade` fonksiyonunda.

Kaynak scriptler: `birak.js`, [`TP.js`](../../scripts/TP/index.md), `SuperDuyma.js`
