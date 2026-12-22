# Örnek: Renk zemini

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](renk-zemini-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`, `iptal`

**Tam dosya:** [renk-zemini.js](../../raw/ornekler/arayuz-minioyun/renk-zemini.js) (273 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Block Party kurallı oyun. Zemin renkli karolara boyanır, ekranda yazan renge yetişemeyen düşer. Oyun bitince eski zemin geri gelir.

![Renk zemini taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/renk-zemini.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- Altı boş, düz bir zemin seç. `X, Y, Z` zeminin en küçük köşesidir.
- `main` ve `iptal` fonksiyonlarını yetkili tuşlarına bağla.
- Oyuncular zemine çıkınca `main` ile başlat.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `KARO`, `KARO_BOY` | Karo sayısı ve bir karonun boyu |
| `ILK_SURE`, `EN_KISA`, `KISALMA` | Renge koşma süresi (tick) ve azalması |
| `BOSLUK` | Öteki renkler kaç tick yok kalsın |
| `BLOK`, `RENK` | Zemin bloğu ve renkler |

## Nasıl çalışır

- Aranan renk, boyanmış bir karodan seçilir; zeminde her zaman vardır.
- Düşenler iki tick'te bir denetlenir ve yere çarpmadan çıkışa alınır.
- Eski zemin sunucu durumunda saklanır. Onarımı arenanın yanında çalıştır.
