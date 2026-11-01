# EBlackJack.js — _ekranCiz() (satır 85)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ekranCiz-2.md)

```javascript
function _ekranCiz(uiContext, states)
{
    var g = uiContext.get("panel");
    g.removeAll();

    var oyuncuEl = _sd(states.getString("oyuncu_el"));
    var krupiyeEl = _sd(states.getString("krupiye_el"));
    var durum = states.getString("durum");
    var bakiye = states.getString("bakiye");
    var bahis = states.getString("bahis");
    var mesaj = states.getString("mesaj");
    var mesajRenk = parseInt(states.getString("mesaj_renk"));

    // arka plan
    g.rect(0, 0, 460, 380, _BG);
    g.gradient(0, 0, 460, 380, 0xff0a1a0a, 0xff051005);

    // başlık
    g.rect(0, 0, 460, 36, _PANEL);
    g.rect(0, 35, 460, 2, _LINE);
    g.text("♠ E-BLACKJACK ♠", 230, 10, _GREEN, 0.5, 0.0);
    g.text("Bakiye: $" + bakiye, 450, 10, _GOLD, 1.0, 0.0);
    g.text("Bahis: $" + bahis, 10, 10, _BLUE, 0.0, 0.0);

    // krupiye alanı
    g.rect(10, 42, 440, 22, _PANEL2);
    g.rect(12, 46, 6, 14, _GREEN);
    g.text("KRUPIYE", 28, 48, _TEXT, 0.0, 0.0);
    var krupiyePuan = durum === "oyun" ? "?" : ("" + _elPuani(krupiyeEl));
    g.rect(380, 46, 60, 14, _PANEL);
    g.text("Puan: " + krupiyePuan, 440, 48, _GOLD, 1.0, 0.0);

    // krupiye kartları
    for (var i = 0; i < krupiyeEl.length; i++)
    {
        var gizli = (durum === "oyun" && i === 1);
        _kartCiz(g, krupiyeEl[i], 15 + i * 50, 68, gizli);
    }

    // orta çizgi
    g.rect(10, 178, 440, 1, _LINE);

    // mesaj alanı
    if (mesaj !== "")
    {
        g.rect(100, 182, 260, 22, _PANEL);
        g.rect(101, 183, 258, 20, _PANEL2);
        g.text(mesaj, 230, 187, mesajRenk, 0.5, 0.0);
    }

    // oyuncu alanı
    g.rect(10, 208, 440, 22, _PANEL2);
```
