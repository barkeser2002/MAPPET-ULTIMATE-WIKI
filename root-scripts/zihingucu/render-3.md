# zihingucu.js — render() (satır 1765)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](render-2.md)

```javascript
        toggle(ui, "mz_mobs", "Radarda canl\u0131lar\u0131 g\u00f6ster", 30, 134, 240, pcfg(p, "mobs") > 0);
        toggle(ui, "mz_thoughts", "D\u00fc\u015f\u00fcnce sat\u0131rlar\u0131 (derin okuma)", 30, 154, 240, pcfg(p, "thoughts") > 0);
        toggle(ui, "mz_alerts", "Giri\u015fim uyar\u0131lar\u0131 (ba\u015fl\u0131k)", 30, 174, 240, pcfg(p, "alerts") > 0);
        toggle(ui, "mz_backlash", "Geri tepme (okuyan\u0131 yava\u015flat\u0131r)", 30, 194, 240, pcfg(p, "backlash") > 0);
        toggle(ui, "mz_glow", "Kalkan par\u0131lt\u0131s\u0131 (ba\u015fkalar\u0131 g\u00f6rs\u00fcn)", 30, 214, 240, pcfg(p, "glow") > 0);
        toggle(ui, "mz_path", "Tahmin yolu par\u00e7ac\u0131klar\u0131 (herkese g\u00f6r\u00fcn\u00fcr)", 30, 234, 240, pcfg(p, "path") > 0);
        toggle(ui, "mz_snd", "Ses efektleri", 30, 254, 240, pcfg(p, "snd") > 0);
    }

    btn(ui, "mz_close", "Kapat", 95, 282, 110, 16, 0x1a1530);

    drawGuiFx(layer(ui, "mz_fx"), 0, tab, tab === 0 ? c : null, p);

    var root = ui.getCurrent();

    root.keybind(2, "mz_t0", "Zihin");
    root.keybind(3, "mz_t1", "Sessiz");
    root.keybind(4, "mz_t2", "Kalkan");
    root.keybind(5, "mz_t3", "Ayar");

    p.openUI(ui);
    startGuiFx(c, p);
}
```
