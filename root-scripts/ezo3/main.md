# ezo3.js — main() (satır 1271)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!isSahip(p)) {
        mesaj(p, "Bu gucu kullanma yetkin yok.");
        return;
    }

    var target = hedefBul(c.getWorld(), p);

    if (!target) {
        mesaj(p, "Bir oyuncuya bakmalisin.");
        return;
    }

    var original = morphMetni(p);

    if (!original) {
        mesaj(p, "Mevcut morph okunamadi.");
        return;
    }

    var oyuncuAdi = String(p.getName());

    if (AKTIF_KISILER[oyuncuAdi]) {
        mesaj(p, "Animasyon zaten devam ediyor.");
        return;
    }

    var targetName = String(target.getName());

    var token = String(new Date().getTime()) +
        "_" + String(Math.floor(Math.random() * 999999));

    var d = {
        tick: 0,
        original: original,
        baz: tabanHazirla(original),
        targetName: targetName
    };

    AKTIF_KISILER[oyuncuAdi] = token;

    var q = konum(p);

    snd(
        c.getWorld(),
        "block.beacon.activate",
        q.x, q.y, q.z,
        1.0, 0.8
    );

    mesaj(p, targetName + " hedef alindi.");

    c.scheduleScript(1, function (ctx) {
        doomAnimasyon(ctx, oyuncuAdi, token, d);
    });
}
```
