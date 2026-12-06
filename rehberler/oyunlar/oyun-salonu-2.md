# Rehber: Oyun salonu: tek menüden çok oyun

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](oyun-salonu.md) · [sonraki](oyun-salonu-3.md)

```javascript
var G = { hub: Salon, o1: Oyun1, o2: Oyun2 };

function suankiOyun(p)
{
    var v = mappet.get("arc.cur." + p.getName());

    return (v === null || v === undefined) ? "hub" : String(v);
}

function oyunAc(c, p, id)
{
    if (!G[id]) id = "hub";

    mappet.set("arc.cur." + p.getName(), id);
    G[id].open(c, p);
}

function main(c) { var p = c.getSubject(); if (p) oyunAc(c, p, "hub"); }
```

Tek işleyici: bütün arayüzler aynı işleyiciyi kullanır; işleyici girdiyi o an açık olan oyuna iletir.

```javascript
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var g = G[suankiOyun(p)];

    if (!g) return;

    try { g.input(c, p, ctx, String(ctx.getHotkey()), String(ctx.getLast())); }
    catch (err) { mappet.getLogger().error("salon girdi hata: " + err); }
}
```

Tek döngü: zamanlayıcı isteyen oyunlar `period` değeri ve `tick` işlevi verir. Ortak döngü, oyuncunun hâlâ o oyunda olduğunu ve döngü kimliğinin değişmediğini sınar; oyunun `tick` işlevi `true` döndürdükçe kendini yeniden zamanlar. Oyuncu başka oyuna geçtiğinde eski döngü kendiliğinden biter, bkz. [aç/kapa](../zamanlama/ac-kapa.md).

Salon menüsü: oyunlar bir dizide tanımlanır; menü bu diziden kart, düğme ve kısayol üretir.

```javascript
var OYUNLAR = [
    { id: "o1", key: "g1", name: "Tuğla", hi: "o1.hi" },
    { id: "o2", key: "g2", name: "Bloklar", hi: "o2.hi" }
];

for (var i = 0; i < OYUNLAR.length; i++)
{
    ui.button("§lOYNA").id(OYUNLAR[i].key).tooltip(OYUNLAR[i].name + " oyununu başlat");
    kok.keybind(2 + i, OYUNLAR[i].key, OYUNLAR[i].name);         // 1, 2, 3 ... tuşları
}
```
