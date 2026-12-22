# amasyalikoordinat.js — openMenu() (satır 245)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](openMenu.md) · [sonraki](openMenu-3.md)

```javascript
    var totalOnline = c.getServer().getAllPlayers().size();
    var head = filter === "" ? "§7Çevrimiçi oyuncular §8(" + list.length + ")" : "§7Sonuçlar §8(" + list.length + "/" + totalOnline + ")";
    lbl(ui, head, 0, -70, 260, 10);

    // --- Oyuncu satırları ---
    if (list.length === 0) {
        lbl(ui, filter === "" ? "§8Listelenecek başka oyuncu yok" : "§8Aramana uyan oyuncu yok", 0, -30, 260, 12);
    } else {
        var start = page * rows;

        for (var i = 0; i < rows && start + i < list.length; i++) {
            var o = list[start + i];
            var n = String(o.getName());
            var isSel = (n === sel);
            var text = (isSel ? "§e§l> " : "§f") + n + "  §8" + dimName(o.getDimension());

            btn(ui, text, "pl_" + n, 0, -52 + i * 18, 250, 16, isSel ? 0x7A1F1F : 0x23232B, "Seç");
        }
    }

    // --- Sayfalama ---
    var prev = btn(ui, "§f◄", "pgPrev", -110, 40, 30, 16, 0x23232B, "Önceki sayfa");
    prev.enabled(page > 0);

    lbl(ui, "§7Sayfa §f" + (page + 1) + "§7/§f" + pages, 0, 40, 120, 12);

    var next = btn(ui, "§f►", "pgNext", 110, 40, 30, 16, 0x23232B, "Sonraki sayfa");
    next.enabled(page < pages - 1);

    // --- Seçili + ana buton ---
    lbl(ui, sel === "" ? "§8Seçili oyuncu: yok" : "§7Seçili: §c§l" + sel, 0, 58, 260, 12);

    var go = btn(ui, "§c§lKoordinatını Öğren", "btnLocate", 0, 80, 250, 24, 0x8C2A2A, "Seçili oyuncunun koordinatını sohbetine yazar (sadece sen görürsün)");
    go.enabled(sel !== "");

    // --- Son sonuç ---
    var r1 = str(st, K_R1);
    var r2 = str(st, K_R2);
```
