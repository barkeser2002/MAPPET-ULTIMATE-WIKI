# bariskeser_skills.js — castSelected() (satır 181)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](castSelected-2.md)

```javascript
function castSelected(c) {
    var p = c.getPlayer();
    if (!p) return;

    var idx = p.getStates().getNumber("bk_skill");
    if (idx < 1 || idx > SKILLS.length) { idx = 1; p.getStates().setNumber("bk_skill", 1); }

    var sk = SKILLS[idx - 1];
    if (sk && sk.eng) { runEngine(c, sk); return; }   // 41-100: motor tabanlı

    switch (idx) {                                     // 1-40: özel fonksiyonlar
        case 1:  cast_headcannon(c); break;
        case 2:  cast_apocalypse(c); break;
        case 3:  cast_lightning(c);  break;
        case 4:  cast_detonation(c); break;
        case 5:  cast_meteor(c);     break;
        case 6:  cast_blackhole(c);  break;
        case 7:  cast_repulse(c);    break;
        case 8:  cast_tornado(c);    break;
        case 9:  cast_freeze(c);     break;
        case 10: cast_slam(c);       break;
        case 11: toggle_infinity(c); break;
        case 12: cast_heal(c);       break;
        case 13: cast_drain(c);      break;
        case 14: cast_haste(c);      break;
        case 15: cast_blink(c);      break;
        case 16: cast_rocket(c);     break;
        case 17: cast_guardians(c);  break;
        case 18: cast_clones(c);     break;
        case 19: cast_wall(c);       break;
        case 20: cast_domain(c);     break;
        case 21: cast_shield(c);     break;
        case 22: cast_mine(c);       break;
        case 23: cast_lasereyes(c);  break;
        case 24: cast_titan(c);      break;
        case 25: cast_supernova(c);  break;
        case 26: cast_pillar(c);     break;
        case 27: cast_decoy(c);      break;
        case 28: cast_saturn(c);     break;
```
