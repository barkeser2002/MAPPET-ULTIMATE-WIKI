# Örnek: Zenginler listesi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](zenginler-2.md)

`!zenginler` yazan oyuncuya en zengin on kişiyi sıralar. Servet, cüzdan (`rp_para`) ile bankanın (`rp_banka`) toplamıdır. Çevrimdışı oyuncular son bilinen servetleriyle listede kalır.

## Kurulum

1. `zenginler` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `zenginler`, fonksiyon `main`.
3. `player_logout` tetikleyicisine aynı scripti `cikis` fonksiyonuyla ekle. [Mesai](mesai-maas.md) scripti de kuruluysa onun `cikis` bloğu önce gelsin, yoksa son maaş listeye yansımaz.

Denemek için sohbete `!zenginler` yaz. Sonra ikinci bir hesapla girip çık ve listeye yeniden bak.

## Kod

İndir: [zenginler.js](../../raw/ornekler/sunucu-rp/zenginler.js)

```javascript
// zenginler.js: en zengin oyuncular listesi, çevrimdışı olanlar da görünür
// Tetikleyiciler: player_chat -> main, player_logout -> cikis

var ANAHTAR = "rp_zenginler";
var EN_COK = 10;                   // ekranda görünen sıra sayısı
var SAKLA = 50;                    // kayıtta tutulan oyuncu; üstteki fakirleşince alttaki yerini alır

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!zenginler") return;

    c.cancel();

    // Çevrimiçi oyuncuların kaydını önce tazele
    var hepsi = c.getServer().getAllPlayers();
    var liste = listeOku(c);

    for (var i = 0; i < hepsi.size(); i++) liste = isle(liste, hepsi.get(i));

    listeYaz(c, liste);
    p.send("§6§lEn zengin oyuncular");

    for (var j = 0; j < Math.min(liste.length, EN_COK); j++)
    {
        p.send("§e" + (j + 1) + ". §f" + liste[j].ad + " §7- §a" + liste[j].para + " TL");
    }
}
```
