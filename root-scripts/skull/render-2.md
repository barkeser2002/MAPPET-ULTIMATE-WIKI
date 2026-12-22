# skull.js — render() (satır 789)

[← skull.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](render.md)

```javascript
        toggle(ui, "sk_assist", "Ni\u015fan yard\u0131m\u0131 (yak\u0131n canl\u0131y\u0131 yakala)", 30, 176, 240, cfg(p, "assist") > 0);
        toggle(ui, "sk_mobs", "Canl\u0131lara / mob'lara hasar ver", 30, 198, 240, cfg(p, "mobs") > 0);
        toggle(ui, "sk_players", "Oyunculara da hasar ver", 30, 220, 240, cfg(p, "players") > 0);
        toggle(ui, "sk_crouch", "Sadece \u00e7\u00f6melirken ate\u015fle", 30, 242, 240, cfg(p, "crouch") > 0);
    }
    else
    {
        pad(ui, "sk_quality", 30, 108, 240, 1, 3, cfg(p, "quality"), 1, true);
        pad(ui, "sk_size", 30, 146, 240, 0.6, 1.6, cfg(p, "size"), 0.1, false);

        toggle(ui, "sk_fx", "Ses ve par\u00e7ac\u0131k efektleri", 30, 176, 240, cfg(p, "fx") > 0);
        toggle(ui, "sk_glow", "G\u00f6zlerde k\u0131z\u0131l par\u0131lt\u0131", 30, 198, 240, cfg(p, "glow") > 0);
    }

    btn(ui, "sk_close", "Kapat", 95, 270, 110, 18, 0x23232d);

    drawGuiFx(layer(ui, "sk_fx"), 0);

    var root = ui.getCurrent();

    root.keybind(2, "sk_t0", "Guc");
    root.keybind(3, "sk_t1", "Ayarlar");
    root.keybind(4, "sk_t2", "Efektler");

    mappet.set("sk.tab." + name, tab);
    p.openUI(ui);
    startGuiFx(c, p);
}
```
