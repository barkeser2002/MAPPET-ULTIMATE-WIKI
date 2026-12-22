# evren.js — provActions() (satır 1453)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](provActions.md)

```javascript
        out.push({
            k: "fort", label: E.fo >= 3 ? "Tahkimat Maksimum" : "Tahkim Et (" + fc + " GP)", style: "secondary",
            ok: leader && E.fo < 3 && f.gp >= fc, tip: leader ? "Savunmay\u0131 g\u00fc\u00e7lendir" : "Sadece birlik lideri"
        });
    }
    else if (E && f)
    {
        var rel = getRel(c, f.id, E.o);

        if (rel === "war")
        {
            var src = bestSource(map, f, i);
            var send = src >= 0 ? Math.floor((map[src].tr - 1) * nav.fr / 100) : 0;
            var okA = leader && src >= 0 && send >= CFG.ATTACK_MIN;

            out.push({
                k: "attack", label: "Sald\u0131r (" + send + " asker)", style: "danger", ok: okA,
                tip: !leader ? "Sadece birlik lideri" : (src < 0 ? "Hedefe biti\u015fik b\u00f6lgen yok" : (send < CFG.ATTACK_MIN ? "En az " + CFG.ATTACK_MIN + " asker gerekir" : "Kaynak: " + MD().tiles[src].n))
            });
        }
        else if (rel === "ally") out.push({ k: "x", label: "M\u00fcttefik b\u00f6lge", style: "ghost", ok: false, tip: "M\u00fcttefike sald\u0131r\u0131lamaz" });
        else out.push({ k: "war", label: "Sava\u015f \u0130lan Et", style: "danger", ok: leader, tip: leader ? "Bu birlikle sava\u015fa gir" : "Sadece birlik lideri" });
    }
    else if (E && !f)
    {
        out.push({ k: "x", label: "Birli\u011fin yok", style: "ghost", ok: false, tip: "" });
    }

    if (isAdmin(name) && E)
    {
        out.push({ k: "adm_troops", label: "[Y\u00f6netim] +50 Asker", style: "ghost", ok: true, tip: "" });
        out.push({ k: "adm_free", label: "[Y\u00f6netim] Sahipsiz Yap", style: "ghost", ok: true, tip: "" });
    }

    return out.slice(0, 4);
}
```
