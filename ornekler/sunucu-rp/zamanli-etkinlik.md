# Örnek: Zamanlı etkinlik

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](zamanli-etkinlik-2.md)

`ETKINLIKLER` listesindeki etkinlikleri gününde ve saatinde başlatır, süresi dolunca bitirir. Başlamadan 15, 5 ve 1 dakika önce uyarı yazar. Script yalnız bir sunucu state'ini 1 ya da 0 yapar; çift kazanç gibi asıl etkiyi bu state'i okuyan başka scriptler verir.

## Kurulum

1. Mappet panelinde `zamanli-etkinlik` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `server_tick` tetikleyicisine script bloğu ekle: script `zamanli-etkinlik`, fonksiyon `main`, `Frequency` 20.
3. `player_chat` tetikleyicisine aynı scripti `komut` fonksiyonuyla ekle.

Denemek için bir etkinliğin gününü bugüne, saatini iki dakika sonrasına çek. `!etkinlik` programı ve o an açık olanı gösterir.

## Kod

İndir: [zamanli-etkinlik.js](../../raw/ornekler/sunucu-rp/zamanli-etkinlik.js)

```javascript
// zamanli-etkinlik.js: haftanın günü ve saatine göre başlayıp biten etkinlikler
// Tetikleyiciler: server_tick (Frequency 20) -> main, player_chat -> komut (!etkinlik)

var SAAT_FARKI = 3;                // UTC+3

// gunler: 0 pazar ... 6 cumartesi. etki: başlayınca 1 yapılan sunucu state'i
var ETKINLIKLER = [
    { ad: "Çift kazanç", gunler: [6, 0], bas: "20:00", bit: "22:00", etki: "etkinlik_cift" },
    { ad: "Arena gecesi", gunler: [3], bas: "21:00", bit: "21:45", etki: "etkinlik_arena" }
];

var UYARI_DK = [15, 5, 1];
var GUN = 1440, HAFTA = 7 * GUN;   // dakika

function dakika(s)
{
    var a = s.split(":");

    return Number(a[0]) * 60 + Number(a[1]);
}

// Pazar 00:00'dan beri geçen dakika; sunucu makinesinin saat diliminden etkilenmez
function haftaDk()
{
    var d = new Date(Date.now() + SAAT_FARKI * 3600000);

    return d.getUTCDay() * GUN + d.getUTCHours() * 60 + d.getUTCMinutes();
}
```
