# Örnek: Bölge koruma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](bolge-koruma-3.md) · [sonraki](bolge-koruma-5.md)

## Kod (devam)

```javascript
// Yönetim komutları: !bolge 1, 2, kaydet, sil, uye, cikar, liste
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!bolge") return;

    c.cancel();

    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    if (ek[1] === "1" || ek[1] === "2") kose(p, ek[1]);
    else if (ek[1] === "kaydet") kaydet(c, p, ek[2]);
    else if (ek[1] === "liste") p.send("§7Bölgeler: §f" + (Object.keys(oku(c)).join(", ") || "yok"));
    else if (["sil", "uye", "cikar"].indexOf(ek[1]) >= 0) duzenle(c, p, ek[1], ek[2], ek[3]);
    else p.send("§7Kullanım: §f!bolge 1 §7| §f2 §7| §fkaydet <ad> §7| §fsil <ad> §7| §fuye <ad> <oyuncu> §7| §fcikar <ad> <oyuncu> §7| §fliste");
}

// Köşe: durduğun blok ve boyut
function kose(p, no)
{
    var pos = p.getPosition(), k = [Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z), p.getDimension()];

    mappet.set("bolge_kose" + no + "." + p.getUniqueId(), k.join(","));
    p.send("§a" + no + ". köşe: " + k.slice(0, 3).join(", "));
}

function koseOku(p, no)
{
    var ham = String(mappet.get("bolge_kose" + no + "." + p.getUniqueId()) || "");

    return ham ? ham.split(",").map(Number) : null;
}
```
