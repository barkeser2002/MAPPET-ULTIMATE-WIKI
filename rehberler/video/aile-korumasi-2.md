# Rehber: Sinemada aile koruması

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](aile-korumasi.md) · [sonraki](aile-korumasi-3.md)

## Korumayı kapat

| Nerede | Kutu | Etkisi |
| --- | --- | --- |
| Oda listesi, **Aile koruması** | **Bütün odalarda açık** | İşareti kaldırınca bütün odalarda kapanır. |
| **Oda ayarları** ya da **Oda oluştur** | **Bu odada açık** | İşareti kaldırınca yalnız o odada kapanır. |

Bir odada koruma ancak iki kutu da işaretliyken çalışır. Yeni açılan her oda korumalı başlar. Koruması kapalı odanın kartında film adının yerinde **Aile koruması kapalı** yazar. Bunu yalnız kurucular ve odanın sahibi görür.

Koruma kapalı odada yetkisi olmayan oyuncu yine yalnız bilinen siteleri açar. Bunu `cinema.any_host` ve `cinema.extra_hosts` ayarları değiştirir: [ayar tablosu](video-ekrani-ve-sinema-3.md).

Korumayı yeniden açınca ya da listeden site silince, sitesi artık izinli olmayan filmler sıradan çıkar. O an oynuyorsa durur ve sıradaki film başlar. İzinli bir siteden açılmış uygunsuz bir film oynuyorsa onu **Sonraki** ile kendin geç.

## Ayar dosyası

Bütün odalar için olan kutu ve site listesi `config/mappet_cinema.json` dosyasında durur. Dosya, kurucu ilk kez **Kaydet** dediğinde oluşur ve sunucu açılırken okunur.

| Anahtar | Varsayılan | Anlamı |
| --- | --- | --- |
| `enabled` | `true` | **Bütün odalarda açık** kutusu. |
| `sites` | `""` | **Ek izinli siteler**, virgülle ayrılır. |

Dosya bozulursa koruma açık kalır ve yalnız bilinen siteler açılır. Tek odadaki kutu dosyaya yazılmaz, oda kapanınca unutulur.
