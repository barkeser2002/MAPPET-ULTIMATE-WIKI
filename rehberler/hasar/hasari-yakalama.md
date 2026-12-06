# Rehber: Hasarı yakalama ve engelleme

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](hasari-yakalama-2.md)

Bir canlı hasar aldığında `entity_damaged` tetikleyicisi çalışır. Script bu tetikleyiciye bağlanır ve şunları okur:

```javascript
function main(c)
{
    var kurban = c.getSubject();              // hasarı alan
    var saldiran = c.getValue("attacker");    // vuran canlı, yoksa null
    var hasar = c.getValue("damage");         // zırh sonrası miktar
    var tur = c.getValue("damageType");       // "player", "mob", "fall", "inFire", "magic", ...

    if (!kurban || !kurban.isPlayer()) return;

    // ...
}
```

Tetikleyici sunucudaki her canlı için çalışır: moblar, NPC'ler, bütün oyuncular. İlk iş ilgilenmediğin durumları elemek olmalı. Güç yalnızca belirli oyuncularda açıksa state bayrağına bak:

```javascript
if (kurban.getStates().getNumber("kalkan_acik") !== 1) return;
```

Hasarı engelleme: `c.cancel()` hasarı tümüyle iptal eder.

```javascript
function main(c)
{
    var kurban = c.getSubject();

    if (!kurban || !kurban.isPlayer()) return;
    if (kurban.getStates().getNumber("kalkan_acik") !== 1) return;

    if (c.getValue("damageType") === "fall") return;      // düşme hasarı geçsin

    c.cancel();
    kurban.sendActionBar("§bKalkan hasarı emdi");
}
```

Hasar miktarı değiştirilemez, yalnızca iptal edilebilir. Yarıya indirmek için iptal et ve yarısını kendin uygula. Kendi verdiğin hasar tetikleyiciyi yeniden çalıştıracağı için bir bayrakla kendini tanı:
