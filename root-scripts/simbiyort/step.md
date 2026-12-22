# simbiyort.js — step() (satır 454)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function step(c, sName, b)
{
    var sym = find(c, sName);
    var host = find(c, b.host);

    // biri oyundan çıktıysa bağı temizle
    if (sym === null || host === null)
    {
        if (host !== null) cleanHost(host);
        if (sym !== null && b.mode === 1) c.executeCommand("gamemode " + NORMAL_MODE + " " + sName);

        delete bonds[sName];
        return;
    }

    b.t++;

    if (b.cdWave > 0) b.cdWave--;
    if (b.cdRage > 0) b.cdRage--;

    if (b.rage > 0)
    {
        b.rage--;

        if (b.rage === 0)
        {
            title(host, "ÖFKE SÖNDÜ", "Nabzın yavaşlıyor...", "gray");
            burst(host, 0.6, 14);
        }
    }

    if (b.t <= INTRO)
    {
        intro(sym, host, b.t);
        return;
    }

    var n = b.t - INTRO;
    var rage = b.rage > 0;
    var hot = rage || b.mode === 1;

    if (n % 2 === 0) aura(host, n, hot);
    if (b.mode === 1) drive(sym, host, n);
    if (n % 20 === 0) buffs(host, b.mode, rage);
    if (n % 40 === 10) awareness(host, sName, hot);
    if (n % 24 === 0 || n % 24 === 5) sndSelf(host, "block.note.basedrum", hot ? 0.9 : 0.5, 0.6);

    if (WHISPERS_ON && b.mode === 0 && n % 300 === 150)
    {
        var w = WHISPERS[Math.floor(Math.random() * WHISPERS.length)];

        actionbar(host, "@s", '{"text":"' + w + '","color":"dark_purple","italic":true}');
    }
}
```
