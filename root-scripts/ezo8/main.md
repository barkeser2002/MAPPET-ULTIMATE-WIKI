# ezo8.js — main() (satır 1264)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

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
        mesaj(p, "Serbest birakmak icin tuttugun oyuncuya bakmalisin.");
        return;
    }

    var sahipAdi = String(p.getName());
    var hedefAdi = String(target.getName());

    var ps = p.getStates();
    var ts = target.getStates();

    // Hedefin gerçekten boğma sisteminde olup olmadığını kontrol et.

    if (String(ts.getString(ST_AKTIF)) !== "1") {
        mesaj(p, "Bu oyuncuyu tutmuyorsun.");
        return;
    }

    // Hedefi tutan kişi bu scripti çalıştıran kişi mi?

    if (String(ts.getString(ST_SAHIP)) !== sahipAdi) {
        mesaj(p, "Bu oyuncuyu sen tutmuyorsun.");
        return;
    }

    var token = String(ts.getString(ST_TOKEN));

    if (!token || token === "" ||
        token !== String(ps.getString(ST_TOKEN))) {
        mesaj(p, "Bogma oturumu dogrulanamadi.");
        return;
    }

    if (String(ts.getString(ST_RELEASE)) === "1") {
        mesaj(p, "Oyuncu zaten serbest birakiliyor.");
        return;
    }

    // Önceki boğma scriptinin kaydettiği orijinal morphlar.

    var sahipBase = String(ps.getString(ST_BASE));
    var hedefBase = String(ts.getString(ST_BASE));

    if (!sahipBase || sahipBase === "" ||
        !hedefBase || hedefBase === "") {
        mesaj(p, "Orijinal morph kaydi bulunamadi.");
        return;
    }

    // Hedefin mevcut pozisyonundan aşağıya doğru zemin ara.

    var start = konum(target);
```
