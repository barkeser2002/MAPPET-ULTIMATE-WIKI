# EBlackJack.js — handler() (satır 215)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](handler-2.md)

```javascript
            states.setString("durum", "bahis");
            states.setString("mesaj", "BUST! $" + bahis + " kaybettin!");
            states.setString("mesaj_renk", "" + _RED);
            states.setString("bahis", "0");
            uiContext.get("hit").visible(false);
            uiContext.get("stand").visible(false);
            uiContext.get("yeni").visible(true);
            _ekranCiz(uiContext, states);
            return;
        }

        if (puan === 21) { _bitisKontrol(uiContext, states, false); return; }

        _ekranCiz(uiContext, states);
        return;
    }

    if (last === "stand")
    {
        var durum = states.getString("durum");
        if (durum !== "oyun") return;
        _bitisKontrol(uiContext, states, false);
        return;
    }

    if (last === "yeni")
    {
        states.setString("durum", "bahis");
        states.setString("oyuncu_el", "");
        states.setString("krupiye_el", "");
        states.setString("bahis", "0");
        states.setString("mesaj", "Bahis sec ve DEAL'e bas!");
        states.setString("mesaj_renk", "" + _BLUE);
        uiContext.get("hit").visible(false);
        uiContext.get("stand").visible(false);
        uiContext.get("yeni").visible(false);
        _ekranCiz(uiContext, states);
        return;
    }
}
```
