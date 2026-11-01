# bariskeser_skills.js — openMenu() (satır 238)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openMenu-2.md)

```javascript
function openMenu(c) {
    var p = c.getPlayer();
    if (!p) return;

    var N = SKILLS.length, PER = 30, pages = Math.ceil(N / PER);
    var page = p.getStates().getNumber("bk_page");
    if (page < 0) page = 0;
    if (page >= pages) page = pages - 1;
    if (page < 0) page = 0;
    p.getStates().setNumber("bk_page", page);

    var cur = p.getStates().getNumber("bk_skill");
    if (cur < 1 || cur > N) cur = 1;

    var ui = mappet.createUI(c, "menuHandler").background();

    // --- Başlık + sayfa göstergesi ---
    ui.label("§e§l⚡ §6§lB A R I Ş   K E S E R §e§l⚡")
        .rx(0.5).y(12).w(700).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffd54a);
    ui.label("§7Sayfa §f" + (page + 1) + "§7/§f" + pages + "   §8•   §7Eğil+Sağ: §fSeç §8| §7Sağ: §fKullan   §8•   §f" + N + " yetenek")
        .rx(0.5).y(30).w(700).anchorX(0.5).labelAnchor(0.5, 0.5).color(0x99aabb);

    // --- 6 sütunlu ızgara, bu sayfanın dilimi (30 buton) ---
    var cols = 6, bw = 74, bh = 20, gx = 6, gy = 4, top = 48;
    var left = -((cols * bw + (cols - 1) * gx) / 2);

    var startI = page * PER + 1, endI = Math.min(N, (page + 1) * PER);
    for (var i = startI; i <= endI; i++) {
        var slot = i - startI;
        var r = Math.floor(slot / cols), col = slot % cols;
        var btn = ui.button("").id("s" + i)
            .rx(0.5, left + col * (bw + gx)).y(top + r * (bh + gy))
            .wh(bw, bh).anchorX(0);
        styleButton(btn, i, (i === cur), p);
        var m = SKILLS[i - 1];
        btn.tooltip(m.col + "§l" + i + ". " + m.f + "\n§7" + m.d + "\n§8Bekleme: " + (m.cd / 1000) + " sn");
    }
```
