# bariskeser_skills.js — runEngine() (satır 2267)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function runEngine(c, sk) {
    switch (sk.eng) {
        case "proj":      eng_proj(c, sk); break;
        case "burst":     eng_burst(c, sk); break;
        case "beam":      eng_beam(c, sk); break;
        case "nova":      eng_nova(c, sk); break;
        case "aura":      eng_aura(c, sk); break;
        case "rain":      eng_rain(c, sk); break;
        case "vacuum":    eng_vacuum(c, sk); break;
        case "repel":     eng_repel(c, sk); break;
        case "cc":        eng_cc(c, sk); break;
        case "buff":      eng_buff(c, sk); break;
        case "dash":      eng_dash(c, sk); break;
        case "summon":    eng_summon(c, sk); break;
        case "trap":      eng_trap(c, sk); break;
        case "pillar":    eng_pillar(c, sk); break;
        case "wall":      eng_wall(c, sk); break;
        case "toggle":    eng_toggle(c, sk); break;
        case "domain":    eng_domain(c, sk); break;
        case "sun":       eng_sun(c, sk); break;
        case "boomerang": eng_boomerang(c, sk); break;
    }
}
```
