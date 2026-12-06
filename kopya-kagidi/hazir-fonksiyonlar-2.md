# Kopya kâğıdı: Hazır küçük fonksiyonlar

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](hazir-fonksiyonlar.md) · [sonraki](hazir-fonksiyonlar-3.md)

## Konum

```javascript
// İki konum arasındaki uzaklık (blok)
function mesafe(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Oyuncunun göz hizasından, baktığı yönde d blok ilerideki nokta
function onundeki(p, d)
{
    var pos = p.getPosition(), yon = p.getLook();

    return { x: pos.x + yon.x * d, y: pos.y + p.getEyeHeight() + yon.y * d, z: pos.z + yon.z * d };
}

// Konumun içinde durduğu blok; eksi koordinatta da doğru
function blokKonumu(pos)
{
    return { x: Math.floor(pos.x), y: Math.floor(pos.y), z: Math.floor(pos.z) };
}
```

`Math.floor` yerine `Math.round` ya da `parseInt` kullanılınca eksi koordinatlarda bir blok kayar: [hata avı H11](../calismalar/hata-avi/negatif-koordinat.md).

## Liste ve oyuncu

```javascript
// Java listesini de JavaScript dizisini de gezer
function herBiri(liste, f)
{
    var java = (typeof liste.size === "function");
    var n = java ? liste.size() : liste.length;

    for (var i = 0; i < n; i++) f(java ? liste.get(i) : liste[i], i);
}

// Çevrimiçi oyuncuyu adıyla bulur; yoksa null
function oyuncuBul(c, ad)
{
    var o = c.getServer().getPlayer(ad);

    return (o && o.isPlayer()) ? o : null;
}
```

Zamanlanan çağrıda oyuncuyu nesnesiyle değil adıyla taşımanın nedeni: [hata avı H9](../calismalar/hata-avi/bayat-oyuncu.md).

## Hata

```javascript
// f'yi çalıştırır; hata çıkarsa günlüğe yazar ve null döndürür
function guvenli(ad, f)
{
    try
    {
        return f();
    }
    catch (err)
    {
        mappet.getLogger().error(ad + ": " + err);

        return null;
    }
}
```
