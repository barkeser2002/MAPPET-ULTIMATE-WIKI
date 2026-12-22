# zihintasi.js — okuma() (satır 294)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function okuma(h)
{
    var d = { n: String(h.getName()), t: h.isPlayer() ? "Oyuncu" : (h.isNpc() ? "NPC" : "Canl\u0131"), hp: 0, mhp: 20, food: -1, el: "\u2014", zirh: 0, x: 0, y: 0, z: 0, dus: [] };

    try { d.hp = Number(h.getHp()); d.mhp = Math.max(1, Number(h.getMaxHp())); } catch (e1) { }

    var pos = h.getPosition();

    d.x = Math.floor(pos.x); d.y = Math.floor(pos.y); d.z = Math.floor(pos.z);

    try { d.el = esyaAdi(h.getMainItem()); } catch (e2) { }

    try
    {
        var parcalar = [h.getHelmet(), h.getChestplate(), h.getLeggings(), h.getBoots()];

        for (var i = 0; i < parcalar.length; i++) if (parcalar[i] !== null && parcalar[i] !== undefined && !parcalar[i].isEmpty()) d.zirh++;
    }
    catch (e3) { }

    if (h.isPlayer()) { try { d.food = Number(h.getHunger()); } catch (e4) { } }

    // d\u00fc\u015f\u00fcnceler
    var oran = d.hp / d.mhp;

    if (oran < 0.3) d.dus.push("\u201cCan\u0131m \u00e7ok az... korkuyorum.\u201d");
    else if (oran < 0.7) d.dus.push("\u201cYaral\u0131y\u0131m ama dayanabilirim.\u201d");
    else d.dus.push("\u201cKendimi g\u00fc\u00e7l\u00fc hissediyorum.\u201d");

    if (d.food >= 0 && d.food <= 6) d.dus.push("\u201cMidem kazg\u0131n... bir \u015fey yemeliyim.\u201d");

    if (d.zirh === 0) d.dus.push("\u201cKorunmas\u0131z\u0131m, kimse beni g\u00f6rmesin.\u201d");
    else if (d.zirh === 4) d.dus.push("\u201cT\u00fcm z\u0131rh\u0131m \u00fczerimde, haz\u0131r\u0131m.\u201d");

    if (d.el !== "\u2014") d.dus.push("\u201cElimdeki " + trunc(d.el, 16) + " g\u00fcven veriyor.\u201d");

    if (d.dus.length < 3) d.dus.push("\u201cBirisi beni izliyor gibi...\u201d");

    return d;
}
```
