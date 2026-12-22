# cekim_kuyusu.js — main() (satır 478)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

```javascript
/* Eşyaya sağ tıklanınca çalışır */
function main(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return;
    }

    var states = player.getStates();

    if (!states)
    {
        return;
    }

    var now = nowMs();

    /* Açıksa kapat */
    if (states.getNumber(STATE_ACTIVE_UNTIL) > now)
    {
        deactivate(c, player);
        return;
    }

    /* Bekleme süresindeyse uyar */
    var cooldownUntil = states.getNumber(STATE_COOLDOWN_UNTIL);

    if (cooldownUntil > now)
    {
        sendActionBar(player, "\u00a7cÇekim Kuyusu \u00a78| \u00a7f" + secondsLeft(cooldownUntil) + "s bekleme");
        return;
    }

    activate(c, player, states);
}
```
