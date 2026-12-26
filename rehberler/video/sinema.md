# Rehber: Sinema odası aç

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](sinema-2.md)

Sinema ayrı bir boyuttur. Oyuncular orada kendi odalarını açar, arkadaşlarını çağırır ve filmi birlikte izler. Odayı açan kişi adını, kaç kişi alacağını ve kimlerin girebileceğini seçer.

**Yalnızca yeni sürümde.** Mappet 1.3.41 ve üstü gerekir. 1.3.38'de sabit salonlar vardı; odalar onların yerine geçti.

En kısa yol:

1. Sohbete `/sinema` yaz. Lobiye gidersin, oda listesi kendiliğinden açılır.
2. **Oda oluştur** düğmesine bas, sonra **Odayı aç** de. Odaya kendin de girersin.
3. **Video linki** kutusuna linki yapıştır, **Aç** düğmesine bas.

Hangi linklerin açıldığı: [aile koruması](aile-korumasi.md).

## Giriş ve çıkış

| Yazım | Kim için |
| --- | --- |
| `/cinema`, `/sinema` | Bütün oyuncular. Yalnız oyuncu sohbete yazınca çalışır. |
| `/cinema leave`, `/sinema çık` | Çıkmak isteyen oyuncu. |
| `/mp cinema`, `/mp cinema leave` | Sohbette `/cinema` ile aynıdır, yetki istemez. |
| `/mp cinema <oyuncu>` | `/mp` yetkisi olanlar, konsol ve script. Konsolda ve scriptte oyuncu adı gerekir. |
| `/mp cinema <oyuncu> leave` | Oyuncuyu çıkarır. Oyuncu adı `leave` sözünden önce yazılır. |

Giriş her zaman lobiyedir. Sinemadayken yeniden `/sinema` yazan oyuncu da lobiye döner.

Çıkan oyuncu geldiği yere döner. Dönüş yeri kayıtlı değilse ana dünyanın doğma noktasına gider. Komut yerine menüdeki **Sinemadan çık** düğmesi ya da lobinin çıkış kapısı da kullanılır.

Oyuncular arasındaki bir dövüşten sonra 15 saniye sinemaya girilmez. Vuran da vurulan da bekler.
