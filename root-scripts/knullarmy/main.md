# knullarmy.js — main() (satır 231)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();

    if (!s.isPlayer()) return;

    // script yeniden yüklendiyse ordu kaydını ve döngüyü geri kur
    var a = getArmy(s.getName());

    if (soldiersOf(c, s.getName()).length > 0) a.size = Math.max(a.size, 1);
    ensureLoop(c);

    var ui = mappet.createUI(c, "panel").background();

    var head = ui.label("[l[4K A R A N L I K   O R D U[r").id("head");
    head.rxy(0.5, 0.15).wh(280, 20).anchor(0.5);
    head.labelAnchor(0.5);

    var inf = ui.label(info(c, s)).id("info");
    inf.rxy(0.5, 0.21).wh(300, 20).anchor(0.5);
    inf.labelAnchor(0.5);

    btn(ui, "Küçük Çağrı (6)", "call6", 0.495, 0.28, 112, 1, 0x7a1010);
    btn(ui, "Orta Çağrı (12)", "call12", 0.505, 0.28, 112, 0, 0x7a1010);
    btn(ui, "Büyük Çağrı (20)", "call20", 0.495, 0.34, 112, 1, 0x5a0808);
    btn(ui, "Ejderha Uçuşu", "dragon", 0.505, 0.34, 112, 0, 0x2a0a3a);
    btn(ui, "Takip Et", "follow", 0.495, 0.41, 112, 1, 0x3a3a3a);
    btn(ui, "Pozisyon Tut", "hold", 0.505, 0.41, 112, 0, 0x3a3a3a);
    btn(ui, "Saldırı Emri", "charge", 0.495, 0.47, 112, 1, 0x8a0a0a);
    btn(ui, "Hedef Kilitle", "focus", 0.505, 0.47, 112, 0, 0x6a0a2a);
    btn(ui, "Müttefik Ekle/Çıkar", "ally", 0.495, 0.53, 112, 1, 0x1a3a1a);
    btn(ui, "Karanlık Çökmesi", "dark", 0.505, 0.53, 112, 0, 0x101030);
    btn(ui, "Orduyu Dağıt", "disband", 0.5, 0.60, 230, 0.5, 0x5a1a1a);

    var st = ui.label("[7Hazır.").id("status");
    st.rxy(0.5, 0.68).wh(300, 20).anchor(0.5);
    st.labelAnchor(0.5);

    s.openUI(ui);
}
```
