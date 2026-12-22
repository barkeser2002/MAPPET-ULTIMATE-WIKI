# Örnek: Aura seçici

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](aura-secici-2.md) · [sonraki](aura-secici-4.md)

```javascript
// Belin çevresinde yatık bir halka
function gezegen(w, pos, t)
{
    for (var i = 0; i < 6; i++)
    {
        var a = t * 0.12 + i / 6 * Math.PI * 2;

        toz(w, { x: pos.x + Math.cos(a) * 1.1, y: pos.y + 1 + Math.sin(a) * 0.35, z: pos.z + Math.sin(a) * 1.1 }, [1, 0.8, 0.25]);
    }
}

// Başın üstünde dönen, uçları kalkıp inen taç
function tac(w, pos, t)
{
    for (var i = 0; i < 5; i++)
    {
        var a = t * 0.06 + i / 5 * Math.PI * 2;

        fx(w, "flame", { x: pos.x + Math.cos(a) * 0.4, y: pos.y + 2.1 + Math.sin(t * 0.2 + i) * 0.08, z: pos.z + Math.sin(a) * 0.4 }, 1, 0, 0);
    }
}

function kar(w, pos, t)
{
    fx(w, "cloud", { x: pos.x, y: pos.y + 2.7, z: pos.z }, 2, 0.25, 0);

    if (t % 4 === 0) fx(w, "snowshovel", { x: pos.x, y: pos.y + 2.5, z: pos.z }, 2, 0.3, 0);
}

// Göğüste iki kısa atış, sonra ara: güm güm ... güm güm
function kalpAtisi(w, pos, t)
{
    var an = t % 24;

    if (an !== 0 && an !== 6) return;

    halka(w, [1, 0.1, 0.2], { x: pos.x, y: pos.y + 1.2, z: pos.z }, an === 0 ? 0.6 : 0.9, 16, 0);

    if (an === 0) ses(w, "block.note.basedrum", pos, 0.25, 0.6);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acikOyuncu`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
