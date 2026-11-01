# bariskeser_skills.js — styleButton() (satır 344)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function styleButton(btn, i, selected, p) {
    var m = SKILLS[i - 1];
    // Sonsuzluk açık mı? (11) -> yeşil "AÇIK"
    if (i === 11 && p && p.getStates().getNumber("bk_inf") > 0) {
        btn.label("§a§l11 Sonsuzluk✔");
        btn.background(selected ? 0x1f8a4a : 0x0f5a2a);
        return;
    }
    if (selected) {
        btn.label("§a§l" + i + " " + m.s + " ✔");
        btn.background(0x1f6e3a);
    } else {
        btn.label(m.col + "§l" + i + " §r" + m.col + m.s);
        btn.background(m.bg);
    }
}
```
