# NPCPolat.js — sohbetDene() (satır 1371)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// chat() normal bir sohbet mesajı görünce burayı çağırır
function sohbetDene(c, player, msg)
{
    if (!yetkiVar(c, player)) return;

    var norm = metinTemizle(msg);

    if (norm.length === 0) return;

    var tumu = norm.split(" ");
    var tokens = [];
    var hitap = false;

    for (var i = 0; i < tumu.length; i++)
    {
        if (botKelimesiMi(tumu[i])) hitap = true;
        else tokens.push(tumu[i]);
    }

    var states = player.getStates();
    var simdi = new Date().getTime();
    var son = Number(states.getNumber(KEY_SOHBET));
    var aktif = (son > 0 && (simdi - son) < SOHBET_SURE);

    // Ne "bot" denmiş ne de konuşma sürüyor -> normal sohbet, karışma
    if (!hitap && !aktif) return;

    var bots = getBots(c);

    if (bots.length === 0) return;

    var cevap = tokens.length > 0 ? sohbetCevapBul(tokens) : null;

    if (cevap === null)
    {
        if (!hitap) return; // konuşma sürerken alakasız mesajlara cevap verme

        cevap = tokens.length === 0 ? SOHBET_DINLIYORUM : SOHBET_ANLAMADIM;
    }

    states.setNumber(KEY_SOHBET, simdi);

    // Cevabı en yakındaki bot versin
    var pos = player.getPosition();
    var en = 0;
    var enD = 999999;

    for (var b = 0; b < bots.length; b++)
    {
        var d = mesafe(bots[b].getPosition(), pos);

        if (d < enD)
        {
            enD = d;
            en = b;
        }
    }

    c.setValue("sohbetMetin", cevap);
    c.setValue("sohbetNo", en + 1);
    c.scheduleScript("sohbetCevap", 10); // 0.5 sn sonra: önce senin mesajın görünsün
}
```
