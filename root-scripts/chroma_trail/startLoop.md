# chroma_trail.js — startLoop() (satır 438)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](startLoop-2.md)

```javascript
function startLoop(c, name) {
    var server = c.getServer();
    var sstates = server.getStates();

    var p0 = server.getPlayer(name);
    if (p0) recoverPlayer(server, p0);   // olu loop'tan kalanlar once

    var gen = Number(mappet.get(G_GEN + name) || 0) + 1;
    mappet.set(G_GEN + name, gen);
    mappet.set(G_HB + name, worldTick(server));

    var token = name + "#" + gen;
    var claims = getClaims();

    var queue = [];     // yerlesme sirasina gore: en eski basta
    var head = 0;
    var mine = {};      // "dim,x,y,z" -> kuyruktaki guncel kayit
    var stuck = [];     // geri konamayanlar (chunk/dunya yuklenemedi)
    var live = 0;       // geri konmamis kayit sayisi (kuyruk + stuck)
    var tick = 0;
    var dirtyS = false; // server state'e yazilacak degisiklik var
    var dirtyM = false; // oyuncu yedegine yazilacak degisiklik var
    var placedNow = false;
    var lifeMs = DEFAULT_LIFE * 1000;
    var worlds = {};    // sadece bu tick icin; dunya bosaltilip yeniden yuklenebilir
    var ownerDim;       // sahibinin son boyutu (undefined: henuz bilinmiyor)
    var trailKey = "";
    var trail = null;
    var errored = false;

    // recoverPlayer'in geri koyamadiklari (-1) bu loop'a devredilir; yoksa
    // ilk kayitta liste ustune yazilip kaybolurlar
    function adopt(str, strict, seen) {
        str = trim(str);
        if (str.length === 0) return;
        var parts = str.split(";");
        for (var i = 0; i < parts.length; i++) {
            var f = parts[i].split(",");
            if (f.length < 8) continue;
            var dim = Number(f[0]), x = Number(f[1]), y = Number(f[2]), z = Number(f[3]);
```
