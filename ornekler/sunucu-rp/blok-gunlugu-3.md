# Örnek: Blok günlüğü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](blok-gunlugu-2.md) · [sonraki](blok-gunlugu-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!kayit") return;

    c.cancel();

    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    if (ek[1] === "temizle")
    {
        // Maskedeki çıplak nokta "herhangi bir harf" demektir: "blokg.*" yazarsan "blokgun" adlı state de silinir
        c.getServer().getStates().resetMasked("blokg\\.*");
        p.send("§7Bütün blok kayıtları silindi.");
        return;
    }

    var yer = yerBul(p, ek);

    if (!yer) { p.send("§7Bir bloğa bak ya da §f!kayit <x> <y> <z> §7yaz."); return; }

    var l = topla(c, p, yer[0], yer[1], yer[2]);

    p.send("§6Kayıtlar §7" + yer.join(", ") + (l.length ? "" : ": yok"));
    l.slice(0, BLOK_BASI).forEach(function (k) { p.send("§8" + sure(Date.now() - k.an) + " önce §f" + k.kim + " §7" + k.is); });
}

// Koordinat yazıldıysa o, yoksa bakılan blok. Kırılmış sandığın yeri ancak koordinatla sorulur
function yerBul(p, ek)
{
    if (ek.length > 1)
    {
        var tam = ek.length === 4 && ek.slice(1).every(function (s) { return /^-?\d{1,8}$/.test(s); });

        return tam ? [parseInt(ek[1], 10), parseInt(ek[2], 10), parseInt(ek[3], 10)] : null;
    }

    var isin = p.rayTraceBlock(6), b = isin.isBlock() ? isin.getBlock() : null;

    return b ? [b.x, b.y, b.z] : null;
}
```

## Ayarlar

- `IZLENEN`: izlenen blok kimlikleri için düzenli ifade.
- `BLOK_BASI`: blok başına saklanan kayıt sayısı.
- `SAKLA_GUN`: bundan eski kayıtlar gösterilmez.
