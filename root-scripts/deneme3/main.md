# deneme3.js — main() (satır 36)

[← deneme3.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var me = c.getSubject();
    if (!me.isPlayer()) return;

    // 20 blok icinde baktigimiz varlik
    var ray = me.rayTrace(RANGE);

    if (!ray.isEntity())
    {
        me.send(S + "cBakt\u0131\u011f\u0131n y\u00f6nde " + RANGE + " blok i\u00e7inde kimse yok!");
        return;
    }

    var target = ray.getEntity();

    if (!target.isLivingBase())
    {
        me.send(S + "cBakt\u0131\u011f\u0131n \u015fey canl\u0131 de\u011fil, kopyalanamaz.");
        return;
    }

    var done = [];

    if (COPY.health  && copyHealth(me, target))        done.push("can");
    if (COPY.attrs   && copyAttributes(me, target))    done.push("h\u0131z/kuvvet");
    if (COPY.effects && copyEffects(c, me, target))    done.push("efektler");
    if (COPY.player  && target.isPlayer() && copyPlayerStats(me, target)) done.push("oyuncu bilgileri");
    if (COPY.hotbar  && target.isPlayer() && copyHotbar(me, target))     done.push("9 slot");
    if (COPY.armor   && copyArmor(me, target))         done.push("z\u0131rh");
    if (COPY.offhand && copyOffhand(me, target))       done.push("sol el");

    me.send(S + "a" + target.getName() + S + "7 kopyaland\u0131: " + S + "f" + done.join(", "));
}
```
