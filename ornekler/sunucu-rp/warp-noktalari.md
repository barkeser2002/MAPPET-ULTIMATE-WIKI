# Örnek: Işınlanma noktaları

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](warp-noktalari-2.md)

`!warp` bütün noktaları tıklanabilir satırlar hâlinde yazar, `!warp <ad>` o noktaya götürür. Yetkili `!warp ekle <ad> [ücret]` ile durduğu yeri kaydeder, `!warp sil <ad>` ile siler. Nokta, yetkilinin baktığı yönü de saklar.

## Kurulum

1. Ücretli nokta kullanacaksan [cüzdan](cuzdan.md) kurulu olsun.
2. `warp-noktalari` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `player_chat` tetikleyicisine script bloğu ekle: script `warp-noktalari`, fonksiyon `main`.
4. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için `!warp ekle pazar 50` yaz, uzaklaş, `!warp` yaz ve satıra tıkla.

## Kod

İndir: [warp-noktalari.js](../../raw/ornekler/sunucu-rp/warp-noktalari.js)

```javascript
// warp-noktalari.js: herkesin kullandığı adlı ışınlanma noktaları, isteğe bağlı ücret
// Tetikleyici: player_chat -> main   Komutlar: !warp, !warp <ad>, !warp ekle <ad> [ücret], !warp sil <ad>

var KAYIT = "rp_warplar", PARA = "rp_para";
var ARA_MS = 10000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!warp") return;

    c.cancel();

    if (!ek[1]) liste(c, p);
    else if (ek[1] === "ekle") ekle(c, p, ek[2], ek[3]);
    else if (ek[1] === "sil") sil(c, p, ek[2]);
    else git(c, p, ek[1]);
}

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, w)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(w));
}
```
