# EBlackJack.js — _bitisKontrol() (satır 360)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_bitisKontrol-2.md)

```javascript
function _bitisKontrol(uiContext, states, anlikBlackjack)
{
    var deste = _sd(states.getString("deste"));
    var krupiyeEl = _sd(states.getString("krupiye_el"));
    var oyuncuEl = _sd(states.getString("oyuncu_el"));
    var bakiye = parseInt(states.getString("bakiye"));
    var bahis = parseInt(states.getString("bahis"));

    while (_elPuani(krupiyeEl) < 17) krupiyeEl.push(deste.pop());

    states.setString("krupiye_el", _ds(krupiyeEl));
    states.setString("deste", _ds(deste));
    states.setString("durum", "bitis");

    var oyuncuPuan = _elPuani(oyuncuEl);
    var krupiyePuan = _elPuani(krupiyeEl);
    var mesaj = "";
    var mesajRenk = _GREEN;

    if (anlikBlackjack)
    {
        var kazanc = Math.floor(bahis * 1.5);
        bakiye += kazanc;
        mesaj = "BLACKJACK! $" + kazanc + " kazandin!";
        mesajRenk = _GOLD;
    }
    else if (krupiyePuan > 21)
    {
        bakiye += bahis;
        mesaj = "Krupiye bust! $" + bahis + " kazandin!";
        mesajRenk = _GREEN;
    }
    else if (oyuncuPuan > krupiyePuan)
    {
        bakiye += bahis;
        mesaj = "Kazandin! $" + bahis + " kazandin!";
        mesajRenk = _GREEN;
    }
    else if (oyuncuPuan === krupiyePuan)
    {
        mesaj = "Beraberlik! Bahis iade edildi.";
        mesajRenk = _BLUE;
    }
    else
    {
        bakiye -= bahis;
        if (bakiye < 0) bakiye = 0;
        mesaj = "Kaybettin! $" + bahis + " kaybettin!";
        mesajRenk = _RED;
    }

    states.setString("bakiye", "" + bakiye);
    states.setString("mesaj", mesaj);
    states.setString("mesaj_renk", "" + mesajRenk);
    states.setString("bahis", "0");
```
