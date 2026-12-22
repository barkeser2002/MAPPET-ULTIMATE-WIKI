# zumrutpazariv2amasyali.js — mineTab() (satır 923)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](mineTab.md)

```javascript
        if (isFeatured(l, now))
        {
            row.label("\u2605 Vitrin: " + timeLeft(l.f - now)).w(88).h(26).color(0xffd740).background(bg).labelAnchor(0.5, 0.5);
        }
        else if (v.fc === l.id)
        {
            var fr = row.row(2);

            fr.getCurrent().w(88);
            fr.button("Onayla").id("fok." + l.id).h(26).background(0xffa000);
            fr.button("X").id("fno").w(22).h(26).background(0x455a64);
        }
        else
        {
            row.button("\u2605 " + CFG.featureCost + " " + Z).id("feat." + l.id).w(88).h(26).background(0x8d6e00)
               .tooltip("Vitrine al: " + CFG.featureHours + " saat listenin en \u00fcst\u00fcnde g\u00f6r\u00fcn\u00fcr");
        }

        row.button("\u0130ptal").id("cancel." + l.id).w(54).h(26).background(0xc62828);
    }
}
```
