# Kopya kâğıdı: Tetik adımları

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](tetik-adimlari-3.md)

## Event kurucu adımları

`mappet.createEventBuilder()`, bkz. [IMappetEventBuilder](../api/IMappetEventBuilder/index.md).

| Adım | Ne yapar |
| --- | --- |
| `.command(komut)` | Komut çalıştırır. Başarısız olursa event durur |
| `.timer(tik)` | Bekler; 20 tik bir saniye, en az 1 |
| `.script(ad, fonksiyon, veri)` | Script çalıştırır; son ikisi isteğe bağlı |
| `.event(ad, veri)` | Başka bir event çalıştırır |
| `.dialogue(ad)` | Oyuncuya diyalog açar |
| `.trigger({type: ...})` | Yukarıdaki adımlardan birini çalıştırır; `key` ve `temporary` yazılmaz |
| `.condition(ifade)` | Doğru değilse event burada durur |
| `.condition(ifade, doğruysa, değilse)` | İki koldan birini çalıştırır, sonra devam eder |
| `.cancel()` | Olayı iptal eder; son adım olmalı |
| `.comment(metin)` | Panelde görünen not |
| `.node(tür, veri)` | Metodu olmayan düğüm türü |
| `.toNBT()` | Sonucu NBT olarak verir |

Fonksiyon kurucuda ayrıca: `.description(metin)`, `.inputs("a, b")`, `.outputs("sonuc")`, `.pure(true)`, `.setVariable(ad, ifade)`, `.returnValue(ifade)`. `returnValue` son adım olmalıdır.

## Koşul ifadesi

| İfade | Anlamı |
| --- | --- |
| `state("seviye", subject) >= 5` | Olayı başlatan oyuncunun state'i |
| `state("etkinlik") == 1` | Sunucunun state'i |

`"@s"` koşulda çalışmaz, komutta çalışır. JavaScript metninin içinde tırnakları kaçır: `"state(\"seviye\", subject) >= 5"`.

Tetiklerin adları ve gönderdikleri değerler: [sunucu tetikleyicileri](tetikleyiciler.md). Hata alırsan: [hata mesajları](../sss/hata-mesajlari.md).
