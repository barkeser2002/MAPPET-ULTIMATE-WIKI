# Örnek: Üç aşamalı boss

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](uc-asamali-boss.md) · [sonraki](uc-asamali-boss-3.md)

## Kod (devamı)

```javascript
// oran: can bu orana inince o aşamaya geçilir. Büyükten küçüğe sırala.
var ASAMALAR = [
    { oran: 0.66, durum: "ofkeli", soz: "Canımı yaktın küçük böcek!", yandas: 0, itme: 1.2 },
    { oran: 0.33, durum: "cilgin", soz: "HEPİNİZİ GÖMECEĞİM!",        yandas: 3, itme: 1.8 }
];
var YANDAS = "bataklik_yaratigi";       // çağrılan NPC'nin panel kimliği

function hasar(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC() || npc.getHp() <= 0) return;

    var veri = npc.getEntityData();                     // durum değişince silinmez, sunucu kapansa da kalır
    var faz = veri.getInt("faz");

    if (faz >= ASAMALAR.length || npc.getHp() / npc.getMaxHp() > ASAMALAR[faz].oran) return;

    veri.setInt("faz", faz + 1);
    gec(c, npc, ASAMALAR[faz]);
}
```
