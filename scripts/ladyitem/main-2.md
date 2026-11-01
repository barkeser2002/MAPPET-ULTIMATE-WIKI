# ladyitem.js — main() (satır 1)

[← ladyitem.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
            panel.text("x" + item.getCount(), x + 16, y + 18, 0xffffcc00, 0.5, 0.0);
        }
    }

    panel.rect(10, 170, 320, 1, 0xff3a3a4a);
    panel.text("Bir iteme tıkla, sonra Al butonuna bas", 170, 178, 0xff9090a0, 0.5, 0.0);

    source.getStates().setString("secili_slot", "-1");
    source.openUI(ui);
}
```
