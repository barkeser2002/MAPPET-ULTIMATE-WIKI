# zihingucu.js — mzHandler() (satır 1927)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](mzHandler-3.md)

```javascript
        setTrust(p, tl);
        mappet.set("mz.sel." + name, s2);
        render(c, p, 2);
    }
    else if (id === "mz_time") setPcfg(p, "time", clamp(Math.round(data.getDouble("mz_time")), 5, 60));
    else if (id === "mz_mobs") setPcfg(p, "mobs", data.getBoolean("mz_mobs") ? 1 : 0);
    else if (id === "mz_thoughts") setPcfg(p, "thoughts", data.getBoolean("mz_thoughts") ? 1 : 0);
    else if (id === "mz_alerts") setPcfg(p, "alerts", data.getBoolean("mz_alerts") ? 1 : 0);
    else if (id === "mz_backlash") setPcfg(p, "backlash", data.getBoolean("mz_backlash") ? 1 : 0);
    else if (id === "mz_glow") setPcfg(p, "glow", data.getBoolean("mz_glow") ? 1 : 0);
    else if (id === "mz_path") setPcfg(p, "path", data.getBoolean("mz_path") ? 1 : 0);
    else if (id === "mz_snd") setPcfg(p, "snd", data.getBoolean("mz_snd") ? 1 : 0);
}
```
