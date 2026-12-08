# Script'ten HTTP (c.httpGet, c.httpPost)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](http-3.md)

## Sınırlar ve dikkat edilecekler

- **Yalnız https.** `http://` adresleri reddedilir. Adreste kullanıcı adı/parola olamaz.
- **Yalnız izinli alan adları.** Sadece alan adı kontrol edilir; port serbesttir.
- **Yerel ve özel ağ engeli.** Adres yazılı bir yerel/özel IP ise (`ScriptHttpRules`) baştan reddedilir. Alan adı ise çözümlenir ve çözülen **her** adres genel olmalıdır; yerel ağ (LAN) hiçbir zaman izinli değildir. Bağlantı kurulurken de adres yeniden denetlenir (DNS yeniden bağlama saldırısına karşı).
- **JVM https proxy'si yerel ağdaysa** istekler reddedilir (ayar açıklamasında yazılıdır).
- **Yönlendirme yok.** 301/302 cevapları takip edilmez.
- **Boyut ve süre.** Cevap `http_max_kb` değerini aşarsa istek hata olur (`getStatus()` 0, `getError()` dolu, `getBody()` boş). Gönderilen gövde çok büyükse istek callback'e hiç gelmeden script hatası olarak fırlatılır.
- **Eşzamanlılık.** Sunucu genelinde en çok 10 istek çalışır ya da bekler (2 işçi thread + 8 bekleme sırası). Dolunca istek hemen `IllegalStateException` ile reddedilir.
- **Senkron hatalar.** Yardımcı kapalıysa, adres izinli değilse, adres/gövde/içerik türü geçersizse ya da sıra doluysa `c.httpGet`/`c.httpPost` çağrısı hemen hata fırlatır; callback çağrılmaz. Bağlantı, süre ve boyut sorunları ise callback'te `getError()` ile gelir.
- **Callback sunucu thread'inde** çalışır, bu yüzden ağır iş yapılmamalıdır. Script o sırada durdurulmuşsa callback atlanır; callback'te hata olursa script hata kaydına düşer.
- **Ağ sırası.** Cevaplar gönderildiği sırada değil, bittiğinde döner; sıra garantisi yoktur.
- Uzun adres (2048 karakterden fazla) reddedilir.
