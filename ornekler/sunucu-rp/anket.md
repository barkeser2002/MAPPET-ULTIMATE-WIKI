# Örnek: Anket

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](anket-2.md)

Yetkili sohbetten bir soru ve en çok beş seçenekle anket açar. Oyuncular seçeneğin üstüne tıklayarak ya da `!oy 2` yazarak oy verir. Süre dolunca oy sayıları ve yüzdeler herkese yazılır.

## Kurulum

1. Mappet panelinde `anket` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `anket`, fonksiyon `main`.
3. `server_tick` tetikleyicisine aynı scripti `sure` fonksiyonuyla ekle, `Frequency` 20.
4. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için `!anket ac 5 Hangi harita? | Orman | Çöl` yaz. `!anket bitir` anketi erken kapatır, `!anket` açık anketi ya da son sonucu gösterir.

## Kod

İndir: [anket.js](../../raw/ornekler/sunucu-rp/anket.js)

```javascript
// anket.js: yöneticinin açtığı anket; oyuncular tıklayarak oy verir, süre bitince sonuç yazılır
// Tetikleyiciler: player_chat -> main, server_tick (Frequency 20) -> sure
// Komutlar: !anket ac <dakika> <soru> | <seçenek> | <seçenek>, !anket bitir, !anket, !oy <no>

var EN_COK_SECENEK = 5;
var KAYIT = "rp_anket", SONUC = "rp_anket_sonuc";

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase(), alt = String(ek[1] || "").toLowerCase();

    if (komut !== "!anket" && komut !== "!oy") return;

    c.cancel();

    if (komut === "!oy") oyVer(c, p, sayi(alt, 2));
    else if (alt === "ac" || alt === "aç") baslat(c, p, sayi(ek[2], 4), ek.slice(3).join(" "));
    else if (alt === "bitir") bitir(c, p);
    else goster(c, p, oku(c));
}
```
