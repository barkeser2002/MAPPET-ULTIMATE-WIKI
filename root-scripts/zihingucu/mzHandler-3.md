# zihingucu.js — mzHandler() (satır 1927)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](mzHandler-2.md) · [sonraki](mzHandler-4.md)

```javascript
        try { txt2 = String(data.getString("mz_text")); } catch (e3) {}

        broadcastTrusted(c, p, txt2);
    }
    else if (id === "mz_reply")
    {
        var lf = String(mappet.get("mz.last." + name) || "");

        if (lf.length > 0) { var lp = c.getServer().getPlayer(lf); setSelection(c, p, name, lp ? String(lp.getUniqueId()) : "", lf); render(c, p, 1); }
    }
    else if (id === "mz_bond")
    {
        var bs = chosen();

        if (bs.length === 0) { p.send(CHAT + "\u00a7cListeden bir oyuncu se\u00e7."); return; }

        bondRequest(c, p, bs);
        render(c, p, 1);
    }
    else if (id === "mz_unbond") { bondBreak(c, p); render(c, p, 1); }
    else if (id === "mz_accept") { bondAccept(c, p); render(c, p, 1); }
    else if (id === "mz_mode0" || id === "mz_mode1" || id === "mz_mode2") { setPcfg(p, "smode", Number(id.charAt(7))); render(c, p, 2); }
    else if (id === "mz_raise") { raiseShield(c, p); render(c, p, 2); }
    else if (id === "mz_lower") { lowerShield(p); render(c, p, 2); }
    else if (id === "mz_burst") { zihinDalga(c, p); render(c, p, 2); }
    else if (id === "mz_scan") { zihinTara(c, p); render(c, p, 2); }
    else if (id === "mz_trust")
    {
        var s2 = chosen();

        if (s2.length === 0) return;

        var tl = trustList(p), ix = tl.indexOf(s2);

        if (ix >= 0) { tl.splice(ix, 1); p.send(CHAT + "\u00a7d" + s2 + " \u00a77g\u00fcvenilir listesinden \u00e7\u0131kar\u0131ld\u0131."); }
        else { tl.push(s2); p.send(CHAT + "\u00a7d" + s2 + " \u00a77art\u0131k zihnine girebilir (g\u00fcvenilir)."); }
```
