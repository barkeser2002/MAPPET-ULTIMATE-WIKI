# mask.js — page_power() (satır 849)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](page_power-2.md)

```javascript
        for (i = 0; i < list.size(); i++)
        {
            if (!wearsMask(list.get(i))) continue;

            n++;
            entry(col, {t1: String(list.get(i).getName()), c1: 0xffffff, t2: "Maske tak\u0131l\u0131", c2: 0xb388ff, h: 22});
        }

        if (n === 0) line(col, "\u015eu anda maske takan kimse yok.", 0x78909c);

        var stunned = false;

        for (i = 0; i < gms.length; i++)
        {
            if (secLeft(gnum(NS + "st." + String(gms[i].getUniqueId()))) > 0) stunned = true;
        }

        if (stunned)
        {
            var cr = col.row(3);

            cr.getCurrent().h(18);
            btn(cr, "\u00c7arp\u0131lmay\u0131 Kald\u0131r", "pw.cancel", BTN.bad, 140, 18);
        }
    }
}
```
