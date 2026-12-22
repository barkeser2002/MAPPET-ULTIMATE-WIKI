# Örnek: Hazine sandığı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](hazine-sandigi-3.md) · [sonraki](hazine-sandigi-5.md)

## Kod (devam)

```javascript
function acildi(c)
{
    var p = c.getSubject(), st = c.getServer().getStates(), h = oku(st, KAYIT, null);

    if (!h || !h.kondu || h.acan || !p || !p.isPlayer() || p.getDimension() !== 0) return;
    if (Number(c.getValue("x")) !== h.x || Number(c.getValue("y")) !== h.y || Number(c.getValue("z")) !== h.z) return;

    h.acan = String(p.getName());
    h.bitis = Date.now() + 60000;                          // bulunduktan bir dakika sonra kaldır
    yaz(st, KAYIT, h);
    duyur(c, "§6Hazineyi §e" + h.acan + " §6buldu!");
}

// Alan yüklü değilse false. Sandık önce boşaltılır: kalan eşya yere saçılmasın
function kaldir(w, yer)
{
    if (!yuklu(w, yer)) return false;

    if (blokId(w, yer.x, yer.y, yer.z) === SANDIK)
    {
        w.getInventory(yer.x, yer.y, yer.z).clear();
        w.setBlock(mappet.createBlockState(HAVA, 0), yer.x, yer.y, yer.z);
    }

    return true;
}

function eskileriKaldir(st, w)
{
    var liste = oku(st, ESKI, []), kalan = liste.filter(function (yer) { return !kaldir(w, yer); });

    if (kalan.length < liste.length) yaz(st, ESKI, kalan);
}
```

## Ayarlar

- `ARA_DK`, `OMUR_DK`: iki av arasındaki süre ve bir avın süresi.
- `YERLER`: ana dünyadaki koordinatlar ve ipucu yazısı. Noktanın yanında başka bir sandık olmasın, yoksa ikisi birleşir.
- `GANIMET`: eşya, en az, en çok ve 0 ile 1 arasında şans. İlk satırın şansı 1 olduğu için sandık boş çıkmaz.

## Nasıl çalışır

- Yakınında oyuncu olmayan alan yüklü değildir ve oraya blok konamaz. Bu yüzden ipucu hemen duyurulur, sandık ise bir oyuncu yaklaşıp alan yüklenince konur ve bir kez doldurulur.
