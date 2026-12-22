# Çalışma O11: Ağırlıklı ödül çekilişi

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](agirlikli-odul-2.md)

## Neden böyle

- Yüzde yerine ağırlık: yeni ödül eklerken eskilerin sayılarını düzeltmek gerekmez, toplam kendiliğinden değişir. Elmasın gerçek olasılığı `3 / 105`, yani yaklaşık yüzde 2,9'dur.
- `if (Math.random() < 0.6) ... else if (Math.random() < 0.3)` yazmak sık görülen bir hatadır: her `random` çağrısı yeni bir zardır, oranlar yazdığın gibi çıkmaz.
- Son satırdaki `return` ondalık yuvarlama yüzünden döngüden boş çıkma olasılığına karşıdır.
- Garanti sayacı yalnızca nadir ödül çıkınca sıfırlanır, garanti yüzünden çıksa da şansla çıksa da.
- `sina` eşya vermez, state yazmaz; seçimi istediğin kadar denersin. Rastgelelik içeren kodu gözle değil sayarak denetle.

## Kendini sına

1. `sina` çıktısını beklenen sayıyla yan yana yaz: Ekmek 571 beklenir.
2. Ödül tablosunu oyuncunun seviyesine göre değiştir: 20 seviyenin altında elmas satırı hiç olmasın. `sec` değişir mi?
3. Çekilişi bir anahtar eşyasına bağla: elindeki anahtar bir azalsın, envanter boşsa çekiliş yapılmasın ([eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md)).
