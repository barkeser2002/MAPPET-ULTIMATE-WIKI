# MercanRey2.js — üst seviye kod

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
        enemies: ["konsey uyesi oldurenler"],
        access: [],
        weakness: "Void tarafindan oldurulebilir",
        plan: "parcalama/bayiltma yerine void veya kural penceresi hesapla"
    },
    {
        id: "fallen",
        aliases: ["fallen"],
        className: "Fallen",
        group: "Kurbanlar",
        will: "duruma bagli",
        playerData: true,
        tags: ["time_clock", "immortality_potion", "gm3_grant", "transparent_grant", "creative_own_world"],
        enemies: ["Aile Uyeleri", "Code-Man"],
        access: [],
        weakness: "zaman saati ve iksir takas kurallari",
        plan: "time clock sahipligini ve gm3 verdigi kisileri oku"
    },
    {
        id: "rapporteur",
        aliases: ["rapporteur", "r.t.f", "rtf", "pds"],
        className: "Rapporteur / R.T.F",
        group: "Resist The Force",
        will: "direncli",
        playerData: false,
        tags: ["lifeless_dimension", "item_ban", "reality_outside", "glitch", "bind", "prison"],
        enemies: [],
        access: ["RTF Kosku"],
        weakness: "resetting sword ile oldugunde 30 dakika gucsuz kalir",
        plan: "cansiz evren riskini ve item yasagini onceden hesapla"
    },
    {
        id: "lady",
        aliases: ["lady"],
        className: "LADY",
        group: "Aile Uyeleri",
        will: "ozel",
        playerData: true,
        tags: ["special_item_theft", "gm3", "disappear"],
        enemies: ["Divine Council istisnalari", "Entity303/404/909", "Voidlar itemleri"],
        access: [],
        weakness: "kilitli itemler ve ust varlik esyalari istisna",
        plan: "hangi itemi calabilecegini ayir; kilitli iteme guvenme"
    },
    {
```
