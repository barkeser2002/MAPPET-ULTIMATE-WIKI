# EBlackJack.js — handler() (satır 215)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](handler.md) · [sonraki](handler-3.md)

```javascript
            states.setString("oyuncu_el", _ds(oyuncuEl));
            states.setString("krupiye_el", _ds(krupiyeEl));
            states.setString("durum", "oyun");
            states.setString("mesaj", "");

            uiContext.get("hit").visible(true);
            uiContext.get("stand").visible(true);
            uiContext.get("yeni").visible(false);

            if (_elPuani(oyuncuEl) === 21)
            {
                _bitisKontrol(uiContext, states, true);
                return;
            }

            _ekranCiz(uiContext, states);
            return;
        }

        if (ekle > 0)
        {
            bahis += ekle;
            if (bahis > bakiye) bahis = bakiye;
            states.setString("bahis", "" + bahis);
            states.setString("mesaj", "Bahis: $" + bahis + " — DEAL'e bas!");
            states.setString("mesaj_renk", "" + _GOLD);
            _ekranCiz(uiContext, states);
        }
        return;
    }

    if (last === "hit")
    {
        var durum = states.getString("durum");
        if (durum !== "oyun") return;

        var deste = _sd(states.getString("deste"));
        var oyuncuEl = _sd(states.getString("oyuncu_el"));

        oyuncuEl.push(deste.pop());
        states.setString("deste", _ds(deste));
        states.setString("oyuncu_el", _ds(oyuncuEl));

        var puan = _elPuani(oyuncuEl);

        if (puan > 21)
        {
            var bakiye = parseInt(states.getString("bakiye"));
            var bahis = parseInt(states.getString("bahis"));
            bakiye -= bahis;
            if (bakiye < 0) bakiye = 0;
            states.setString("bakiye", "" + bakiye);
```
