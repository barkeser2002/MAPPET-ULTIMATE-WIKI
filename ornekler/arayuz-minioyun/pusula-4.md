# Örnek: Pusula şeridi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](pusula-3.md)

## Kod (devam)

```javascript
function serit(p, hedef)
{
    var orta = Math.round(dereceye(p.getYaw()) / ADIM);
    var hedefSira = null, uzaklik = "";

    if (String(hedef) !== "")
    {
        var h = String(hedef).split(","), k = p.getPosition();
        var dx = Number(h[0]) + 0.5 - k.x, dz = Number(h[1]) + 0.5 - k.z;
        var fark = dereceye(Math.atan2(-dx, dz) * 180 / Math.PI) / ADIM - orta;

        // En kısa dönüş yönü: -12 ile 12 arası; şeridin dışındaysa kenara yapıştır
        fark = ((Math.round(fark) + 36) % 24) - 12;
        hedefSira = Math.max(-YARIM, Math.min(YARIM, fark));
        uzaklik = " §e" + Math.round(Math.sqrt(dx * dx + dz * dz)) + "m";
    }

    var s = "";

    for (var i = -YARIM; i <= YARIM; i++)
    {
        var yazi = HARF[dereceye((orta + i) * ADIM)];
        var renk = i === 0 ? "§f§l" : (Math.abs(i) > 3 ? "§8" : "§7");

        if (i === hedefSira) s += "§e♦ ";
        else s += renk + (yazi ? yazi : ".") + " ";
    }

    return "§8[ " + s + "§8]" + uzaklik;
}
```

## Geliştirme fikirleri

- Görev noktasını başka bir scriptten `pusula_hedef` durumuna yazmak.
- Ölünce ölüm yerini kendiliğinden işaretlemek.

## İlgili sayfalar

- [Rehber: yön hesapları](../../rehberler/hedefleme/yon-hesaplama.md)
- [Rehber: kalıcı HUD gösterme](../../rehberler/arayuz/hud.md)
- [Rehber: aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
