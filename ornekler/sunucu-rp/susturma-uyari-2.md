# Örnek: Susturma ve uyarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](susturma-uyari.md) · [sonraki](susturma-uyari-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (["!sustur", "!konustur", "!uyar", "!sicil"].indexOf(komut) >= 0)
    {
        c.cancel();
        yonet(c, p, komut, ek);
        return;
    }

    // Komutlar susturulana da açık: onları sahiplenen script iptal eder, kalanı son() keser
    if (ek[0].charAt(0) !== "!") engelle(c, p);
}

// Zincirin sonuna yakın: "!b", "!ooc" gibi konuşma komutları ve kimsenin tanımadığı "!selam" buraya kadar gelir
function son(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) engelle(c, p);
}

function engelle(c, p)
{
    var kalan = p.getStates().getNumber("rp_sus") - Date.now();

    if (kalan <= 0) return;

    c.cancel();
    p.send("§cSusturuldun. Kalan: §f" + Math.ceil(kalan / 60000) + " dakika");
}
```
