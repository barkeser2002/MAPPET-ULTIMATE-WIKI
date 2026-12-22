# zihingucu.js — drawDyn() (satır 1541)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](drawDyn-2.md)

```javascript
            TX(g, "\u00a75" + box[j].f + "\u00a78: \u00a77" + (t.length > 34 ? t.substring(0, 33) + ".." : t), PW / 2, y, 0xaaaaaa, 0.5, 0);
            y += 10;
        }

        if (box.length === 0 && !q) TX(g, "Gelen mesaj yok", PW / 2, 258, 0x5c5878, 0.5, 0);
    }
    else if (tab === 2)
    {
        var on = shieldOn(p), now = worldTime(p), lock = p.getStates().getNumber("mz.lock");
        var txt = on ? "\u25cf KALKAN: A\u00c7IK \u2022 " + MODE_NAMES[smode(p)] : (now < lock ? "\u25cf KALKAN: KIRILDI (" + Math.ceil((lock - now) / 20) + " sn)" : "\u25cf KALKAN: KAPALI");
        var col = on ? 0x55e6ff : (now < lock ? 0xff5555 : 0x8a8aa8);

        TX(g, txt, PW / 2, 96, col, 0.5, 0);
        bar(g, 40, 107, 220, 6, f / FOCUS_MAX, on ? 0x55e6ff : VI);
        TX(g, "Odak: " + Math.round(f) + "%", PW / 2, 116, 0xffffff, 0.5, 0);

        var tl = trustList(p);

        TX(g, tl.length > 0 ? "G\u00fcvenilir: " + tl.join(", ") : "G\u00fcvenilir zihin yok", PW / 2, 264, 0x8a7ab0, 0.5, 0);
    }
}
```
