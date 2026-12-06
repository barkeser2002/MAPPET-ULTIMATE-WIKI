# sessizbotgokuwhite.js — openSquad() (satır 93)

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openSquad.md)

```javascript
            174 + j % 2 * 102, 88 + Math.floor(j / 2) * 22, 95,
            j < 2 || j === 5 ? 0xff713344 : 0xff502332);
    }

    textButton(ui, "targets", "Oyuncular / Hedef Seç", 12, 230, 146, 0xff81384c);
    textButton(ui, "stats", "Can ve Hasar Ayarları", 166, 230, 214, 0xff713344);

    player.openUI(ui);
    updateSquadUI(c.getServer(), player, data);
}
```
