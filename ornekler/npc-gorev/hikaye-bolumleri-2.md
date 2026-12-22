# Örnek: Hikâye bölümleri

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](hikaye-bolumleri.md) · [sonraki](hikaye-bolumleri-3.md)

## Kod (devamı)

```javascript
// gecis: bu bölümü bitiren koşul. giris: bölüm başlayınca bir kez çalışır (ikisi de isteğe bağlı).
var BOLUMLER = [
    { ad: "Bölüm 1", alt: "Yangından Sonra",
      gecis: function (p) { return p.getStates().getNumber("degirmen.acik") === 2; } },

    { ad: "Bölüm 2", alt: "Kızıl Haydutlar",
      giris: function (c, p) { p.getQuests().add("haydut_avi"); },
      gecis: function (p) { return p.getStates().getNumber("quests.haydut_avi") > 0; } },

    { ad: "Bölüm 3", alt: "Kül Lordu",
      giris: function (c, p) { p.giveItem(mappet.createItem("minecraft:nether_star"), true, true); },
      gecis: function (p) { return p.getStates().getNumber("boss.kul_lordu") > 0; } },

    { ad: "Son", alt: "Küllerin Altından" }
];

function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i), st = p.getStates();

        if (p.getHp() <= 0) continue;                       // ölüm ekranındayken verilen eşya kaybolur
        if (!st.has(STATE)) { baslat(c, p, 0); continue; }

        var no = st.getNumber(STATE), b = BOLUMLER[no];

        if (b && b.gecis && no + 1 < BOLUMLER.length && b.gecis(p)) baslat(c, p, no + 1);
    }
}

function baslat(c, p, no)
{
    var b = BOLUMLER[no];

    p.getStates().setNumber(STATE, no);
    p.sendTitleDurations(20, 70, 30);
    p.sendSubtitle("§7" + b.alt);
    p.sendTitle("§6" + b.ad);
    p.playStaticSound("minecraft:block.end_portal.spawn", 0.4, 1.2);

    if (b.giris) b.giris(c, p);
}
```
