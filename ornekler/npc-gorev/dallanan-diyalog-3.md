# Örnek: Dallanan diyalog penceresi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](dallanan-diyalog-2.md) · [sonraki](dallanan-diyalog-4.md)

## Kod (devamı)

```javascript
// Tek seçenekli kısa düğümler
DUGUM.soz = { metin: "Sağ ol. Köyün güneyindeki çayırda bolca var.", secenek: [{ yazi: "Hemen dönerim." }] };
DUGUM.kirgin = { metin: "Peki. Yolun açık olsun.", secenek: [{ yazi: "(Uzaklaş)" }] };
DUGUM.tesekkur = { metin: "Tam zamanında! Bu iyiliğini unutmam. Yaralanırsan bana gel.", secenek: [{ yazi: "Rica ederim." }] };
DUGUM.sifa = { metin: "Gel bakayım... Tamam, eskisinden sağlamsın.", secenek: [{ yazi: "Teşekkürler." }] };

/* Koşullar ve etkiler */

function sozVermedi(p) { return p.getStates().getNumber("elvan.soz") === 0; }
function yardimEtti(p) { return p.getStates().getNumber("elvan.yardim") > 0; }
function sozVer(p) { p.getStates().setNumber("elvan.soz", 1); }
function degirmeniOgren(p) { p.getStates().setNumber("degirmen_ipucu", 1); }
function iyilestir(p) { p.setHp(p.getMaxHp()); }

function otuVar(p)
{
    return sozVermedi(p) === false && !yardimEtti(p) && say(p, OT) >= OT_ADET;
}

function otuVer(p)
{
    al(p, OT, OT_ADET);
    p.getStates().setNumber("elvan.yardim", 1);
    p.addXp(40);
}

/* Motor: buradan aşağısını değiştirmen gerekmez */

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    ac(c, p, "giris");
}
```
