# Örnek: Canlı anket

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](anket-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [anket.js](../../raw/ornekler/arayuz-minioyun/anket.js) (118 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Menüde oy verilen anket. Oy verince sonuç çubukları açılır ve anket ekranı açık olan herkeste aynı anda değişir. Sohbetten oy verilen türü için [anket](../sunucu-rp/anket.md) örneğine bak.

![Canlı anket taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/anket.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da NPC'nin tıklama tetikleyicisine bağla.
- Yeni ankette `no` değerini değiştir; eski oylar ayrı kalır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ANKET.no` | Anketin kayıt adı |
| `ANKET.soru`, `secenek` | Soru ve en çok beş seçenek |
| `RENK` | Çubuk renkleri |

## Nasıl çalışır

- Oy sayıları sunucu durumunda, oyuncunun oyu kendi durumunda saklanır.
- Başka oyuncunun menüsü kendiliğinden yenilenmez; `herkesiYenile` her biri için `sendToPlayer` çağırır.

## Kod

```javascript
// ANKET - Tek oy, canlı sonuç çubukları. Biri oy verince açık bütün menüler yenilenir.
// Kurulum: main fonksiyonunu tuşa, NPC'ye ya da ".anket" sohbet komutuna bağla.

var ANKET = {
    no: "etkinlik1",                         // yeni ankette değiştir; eski oylar karışmaz
    soru: "Hafta sonu hangi etkinlik olsun?",
    secenek: ["Parkur yarışı", "Bina yarışması", "Zindan baskını", "Balık turnuvası"]
};

var RENK = [0xff4f8cff, 0xff45c97a, 0xfff0b23c, 0xffe5564f, 0xffa56bff];
var W = 250, SATIR = 26;
var H = 62 + ANKET.secenek.length * SATIR;
```
