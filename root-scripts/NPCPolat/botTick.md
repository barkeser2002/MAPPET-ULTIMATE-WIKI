# NPCPolat.js — botTick() (satır 3097)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](botTick-2.md)

```javascript
// ---------------------------------------------------
//  4) ANA DÖNGÜ (her TICK_ARALIK tickte bir)
// ---------------------------------------------------
function botTick(c)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var states = player.getStates();

    // Yeni bir döngü başladıysa bu eski döngüyü bitir
    if (Number(c.getValue("loop")) !== Number(states.getNumber(KEY_LOOP))) return;

    var mod = String(states.getString(KEY_MODE));

    if (mod === "" || mod === "dur") return;

    // Botu Düzenle ayarlarını oku (hız oranı + kuvvet)
    var ayarHiz = Number(states.getNumber(KEY_HIZ));
    var ayarKuvvet = Number(states.getNumber(KEY_KUVVET));

    HIZ_ORAN = (ayarHiz >= MIN_HIZ) ? ayarHiz / YURUME_HIZ : 1;
    KUVVET_DEGER = (ayarKuvvet > 0) ? ayarKuvvet : 0;

    var n = Number(c.getValue("n"));

    if (isNaN(n)) n = 0;

    c.setValue("n", n + 1);

    // Bot listesini 20 döngüde bir yenile (performans)
    var bots = c.getValue("botlar");

    if (bots === null || bots === undefined || n % 20 === 0)
    {
        bots = getBots(c);
        c.setValue("botlar", bots);
    }

    if (bots.length === 0)
    {
        states.setString(KEY_MODE, "");
        player.send("§eBotların kalmadı, mod kapandı.");

        return;
    }

    var pos = player.getPosition();
    var hp = player.getHp();
    var lastHp = states.getNumber(KEY_LASTHP);
    var hedef = resolveHedef(c, String(states.getString(KEY_HEDEF)));
```
