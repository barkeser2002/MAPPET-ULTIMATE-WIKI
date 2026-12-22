# ezo7.js — main() (satır 1358)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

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

    var sahipAdi = String(p.getName());
    var hedefAdi = String(target.getName());

    var ps = p.getStates();
    var ts = target.getStates();

    if (String(ps.getString(ST_AKTIF)) === "1") {
        mesaj(p, "Zaten bir oyuncuyu tutuyorsun.");
        return;
    }

    if (String(ts.getString(ST_AKTIF)) === "1") {
        mesaj(p, "Bu oyuncu zaten tutuluyor.");
        return;
    }

    var sahipBase = morphMetni(p);
    var hedefBase = morphMetni(target);

    if (!sahipBase || !hedefBase) {
        mesaj(p, "Oyuncu morph bilgisi okunamadi.");
        return;
    }

    var token = String(new Date().getTime()) +
        "_" + String(Math.floor(Math.random() * 999999));

    var targetStart = konum(target);

    var d = {
        tick: 0,

        token: token,

        sahip: sahipAdi,
        hedef: hedefAdi,

        sahipBase: sahipBase,
        hedefBase: hedefBase,

        sahipBaz: tabanHazirla(sahipBase),
        hedefBaz: tabanHazirla(hedefBase),

        targetStart: targetStart
    };

    AKTIF_KISILER[sahipAdi] = token;

    // Serbest bırakma scripti için kayıtlar.

    ps.setString(ST_AKTIF, "1");
    ps.setString(ST_HEDEF, hedefAdi);
    ps.setString(ST_TOKEN, token);
    ps.setString(ST_BASE, sahipBase);
```
