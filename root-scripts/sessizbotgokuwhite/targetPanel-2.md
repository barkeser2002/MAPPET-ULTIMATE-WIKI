# sessizbotgokuwhite.js — targetPanel() (satır 800)

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](targetPanel.md)

```javascript
            16, 57 + 26 * j, 200, row.id === selected ? 0xff9a4058 : 0xff502332);
    }
    textButton(ui, "strike", "Saldırı Emri Ver", 235, 144, 132, 0xff81384c);
    textButton(ui, "prev", "<", 16, 200, 38, 0xff502332);
    g.text((page + 1) + " / " + pages, 65, 207, 0xffedc3cb | 0);
    textButton(ui, "next", ">", 113, 200, 38, 0xff502332);
    textButton(ui, "refresh", "Listeyi Yenile", 164, 200, 98, 0xff502332);
    textButton(ui, "back", "Komuta Dön", 269, 200, 108, 0xff502332);
    g.text("Önce oyuncuyu seç, ardından saldırı emrini ver.", 16, 241, 0xffe2adb8 | 0);
    mappet.set(sessionKey(p) + ".targets", JSON.stringify({
        page: page, selected: chosen ? chosen.id : "", rows: visibleRows
    }));
    p.openUI(ui);
}
```
