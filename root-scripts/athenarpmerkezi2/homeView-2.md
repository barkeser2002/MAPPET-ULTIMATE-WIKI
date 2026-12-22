# athenarpmerkezi2.js — homeView() (satır 1256)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](homeView.md)

```javascript
            row.getCurrent().h(20);
            chip(row, ty.short, ty.color, 56);
            row.label("A\u00e7\u0131k " + s.open + " \u2022 Bende " + s.mine + " \u2022 Bekl. " + s.wait).h(20).color(TH.text).labelAnchor(0, 0.5);

            if (s.overdue > 0) chip(row, "SLA " + s.overdue, TH.bad, 46);

            row.button("Kuyruk").id("go." + s.ty).w(50).h(20).background(0x1d4ed8);
        }
    }

    // son bildirimler
    var inbox = inboxOf(st, name);

    col.label("Son Bildirimler").h(14).color(TH.gold);

    if (inbox.length === 0) emptyNote(col, "Hen\u00fcz bildirimin yok.");

    for (i = 0; i < Math.min(3, inbox.length); i++)
    {
        col.label((inbox[i].s ? "  " : "\u2022 ") + clip(safe(inbox[i].x), 50) + " (" + ago(inbox[i].t) + ")").h(12).color(inbox[i].s ? TH.mute : TH.gold);
    }
}
```
