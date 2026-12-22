# Titanpoweramasyali.js — yumruk() (satır 247)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yumruk.md)

```javascript
    if (!isOn(st)) { logAdd(st, "off", sn, on, "Titan Power kapal\u0131"); return; }

    if (now - gnum(NS + "last") < cf.bekleme) return;

    mappet.set(NS + "last", now);

    var name = String(att.getName());
    var tn = vic ? String(vic.getName()) : "";
    var r = runCmd(c, cf, name, tn);

    st.setNumber(NS + "cnt", st.getNumber(NS + "cnt") + 1);
    jset(st, NS + "lastrun", {t: now, r: r.r, cmd: r.cmd, tg: tn});
    logAdd(st, r.r >= 1 ? "fire" : "fail", sn, on, "komut sonucu: " + r.r);
}
```
