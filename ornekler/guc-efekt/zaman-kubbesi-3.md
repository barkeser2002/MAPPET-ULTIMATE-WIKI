# Örnek: Zaman kubbesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](zaman-kubbesi-2.md) · [sonraki](zaman-kubbesi-4.md)

```javascript
// Kubbe kapanır: herkes kendi hızına kavuşur
function birak(w, m, asili)
{
    for (var kimlik in asili)
    {
        var a = asili[kimlik];

        hizVer(a.e, a.x, a.y, a.z);
    }

    halka(w, SAAT, { x: m.x, y: m.y + 0.2, z: m.z }, AYAR.yaricap, 48, 0);
    fx(w, "endRod", { x: m.x, y: m.y + 2, z: m.z }, 40, AYAR.yaricap / 3, 0.1);
    ses(w, "block.glass.break", m, 1, 0.6);
}

function ciz(w, m, tick)
{
    // kubbe yüzeyinden rastgele noktalar
    for (var i = 0; i < 45; i++)
    {
        var y = Math.random(), a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - y * y) * AYAR.yaricap;

        toz(w, { x: m.x + Math.cos(a) * s, y: m.y + y * AYAR.yaricap, z: m.z + Math.sin(a) * s }, CAM);
    }

    // yerde dönen saat: on iki çentik, biri hızlı biri yavaş iki kol
    var yer = { x: m.x, y: m.y + 0.15, z: m.z };

    halka(w, SAAT, yer, AYAR.yaricap * 0.8, 12, 0);
    kol(w, yer, tick * 0.05, AYAR.yaricap * 0.7);
    kol(w, yer, tick * 0.05 / 12, AYAR.yaricap * 0.45);

    if (tick % 20 === 0) ses(w, "block.note.hat", m, 0.7, tick % 40 === 0 ? 1 : 0.8);
}

function kol(w, m, aci, boy)
{
    cizgi(w, SAAT, m, { x: m.x + Math.cos(aci) * boy, y: m.y, z: m.z + Math.sin(aci) * boy }, 0.4);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `uzaklik`, `hedefMi`, `hizVer`, `fx`, `toz`, `nokta`, `cizgi`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
