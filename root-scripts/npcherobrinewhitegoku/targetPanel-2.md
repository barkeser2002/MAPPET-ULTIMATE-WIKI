# npcherobrinewhitegoku.js — targetPanel() (satır 800)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](targetPanel.md)

```javascript
            16, 57 + 26 * j, 200, row.id === selected ? 0xff2c75a9 : 0xff213b60);
    }
    textButton(ui, "strike", "Saldırı Emri Ver", 235, 144, 132, 0xff2c6399);
    textButton(ui, "prev", "<", 16, 200, 38, 0xff213b60);
    g.text((page + 1) + " / " + pages, 65, 207, 0xffbbd7f7 | 0);
    textButton(ui, "next", ">", 113, 200, 38, 0xff213b60);
    textButton(ui, "refresh", "Listeyi Yenile", 164, 200, 98, 0xff213b60);
    textButton(ui, "back", "Komuta Dön", 269, 200, 108, 0xff213b60);
    g.text("Önce oyuncuyu seç, ardından saldırı emrini ver.", 16, 241, 0xffabcbe4 | 0);
    mappet.set(sessionKey(p) + ".targets", JSON.stringify({
        page: page, selected: chosen ? chosen.id : "", rows: visibleRows
    }));
    p.openUI(ui);
}
```
