# athenarpmerkezi2.js — adminCommand() (satır 2217)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](adminCommand.md)

```javascript
        if (dot < 1 || ROLE_KEYS.indexOf(rr) < 0 || rn.length === 0)
        {
            bad(p, "Ge\u00e7ersiz i\u015flem.");
        }
        else if (lower(rn) === lower(name) && rr === "admin" && !isOwner(name))
        {
            bad(p, "Kendi y\u00f6netici rol\u00fcn\u00fc kald\u0131ramazs\u0131n.");
        }
        else
        {
            setRole(st, rn, rr, false);
            audit(st, name, "Rol ald\u0131: " + rn + " -> " + ROLE_INFO[rr].name);
            notify(c, rn, "Rol\u00fcn kald\u0131r\u0131ld\u0131: " + ROLE_INFO[rr].name, 0, "red");
            good(p, rn + " ki\u015fisinden " + ROLE_INFO[rr].name + " rol\u00fc al\u0131nd\u0131.");
        }
    }
}
```
