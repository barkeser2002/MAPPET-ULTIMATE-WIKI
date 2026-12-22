# Örnek: Kendi aralarında konuşan NPC'ler

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](iki-npc-sohbeti.md) · [sonraki](iki-npc-sohbeti-3.md)

## Kod (devamı)

```javascript
// kim: 0 = tetikleyicinin bağlı olduğu NPC, 1 = eşi. bekle: sonraki satıra kadar geçen tik
var ADLAR = ["Nöbetçi Kadir", "Nöbetçi Salih"];
var SOHBETLER = [
    [
        { kim: 0, soz: "Dün gece surun dibinde bir ses duydun mu?", bekle: 60 },
        { kim: 1, soz: "Fare işte. Sen de her şeyden korkuyorsun.", bekle: 60 },
        { kim: 0, soz: "Fare kapıyı çalmaz Salih. Üç kere çaldı.", bekle: 70 },
        { kim: 1, soz: "...Bana bunu nöbet bitince söyleseydin keşke.", bekle: 40 }
    ],
    [
        { kim: 1, soz: "Komutan maaşları yine geciktirdi.", bekle: 50 },
        { kim: 0, soz: "Sessiz ol, doğu kulesindeki kasaya bakan var zaten.", bekle: 60 },
        { kim: 1, soz: "Kasa mı? Hangi kasa?", bekle: 40 },
        { kim: 0, soz: "Hiç. Unut dediğimi.", bekle: 40 }
    ]
];

function main(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var on = "sohbet." + npc.getUniqueId();

    if (Date.now() < Number(mappet.get(on + ".sonraki") || 0)) return;
    if (dinleyenler(c, npc).length === 0 || !esiniBul(c, npc)) return;

    var hangi = (Number(mappet.get(on + ".hangi") || 0) + 1) % SOHBETLER.length;

    mappet.set(on + ".hangi", hangi);
    mappet.set(on + ".satir", 0);
    mappet.set(on + ".sonraki", Date.now() + ARA_SN * 1000);

    satir(c);
}
```
