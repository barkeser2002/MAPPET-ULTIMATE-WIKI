# sdaw.js — üst seviye kod

[← sdaw.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    MANA_BAR_EMPTY_CHAR: "❙",
    // Buraya istediğin kadar yetenek ekleyebilirsin.
    SKILLS: [
        {
            id: "fireball",
            name: "§c§lAteş Topu",
            desc: "§7Baktığın yöne patlayıcı bir ateş topu fırlatır.\n§7Yakındaki düşmanlara alan hasarı verir.",
            manaCost: 25,
            subScript: "skill_fireball",
            subFunction: "main"
        },
        {
            id: "heal",
            name: "§a§lŞifa Dalgası",
            desc: "§7Kendini anında iyileştirir ve birkaç\n§7saniyeliğine dayanıklılık kazandırır.",
            manaCost: 15,
            subScript: "skill_heal",
            subFunction: "main"
        },
        {
            id: "dash",
            name: "§b§lHamle",
            desc: "§7Baktığın yöne doğru anlık olarak\n§7hızla ileri atılırsın.",
            manaCost: 10,
            subScript: "skill_dash",
            subFunction: "main"
        }
    ]
};
var MANA_LOOPS = {};
// ---------------------------------------------------------------
// MANA SİSTEMİ
// ---------------------------------------------------------------
// ---------------------------------------------------------------
// YARDIMCI FONKSİYONLAR
// ---------------------------------------------------------------
```
