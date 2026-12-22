# Örnek: Yere çakılma

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](yere-cakilma-2.md) · [sonraki](yere-cakilma-4.md)

```javascript
function carp(c, p, guc)
{
    var w = p.getWorld(), m = p.getPosition();
    var r = 3 + (AYAR.enCokYaricap - 3) * guc;
    var hasar = AYAR.enAzHasar + (AYAR.enCokHasar - AYAR.enAzHasar) * guc;
    var liste = canlilar(w, m, r, p);

    for (var i = 0; i < liste.length; i++)
    {
        var yakinlik = 1 - Math.min(1, uzaklik(liste[i].getPosition(), m) / r) * 0.6;

        liste[i].damageAs(p, hasar * yakinlik);
        savur(liste[i], m, 0.5 + guc * 0.8, 0.4 + guc * 0.4);
    }

    fx(w, "hugeexplosion", m, 1, 0, 0);
    ses(w, "entity.generic.explode", m, 1 + guc * 2, 0.7);
    dalga(c, m, r, 0);
}

function dalga(c, m, r, kare)
{
    var simdi = r * (kare + 1) / 6;

    halka(c.getWorld(), TOPRAK, { x: m.x, y: m.y + 0.2, z: m.z }, simdi, Math.round(simdi * 8), kare);
    halka(c.getWorld(), "largesmoke", { x: m.x, y: m.y + 0.1, z: m.z }, simdi, Math.round(simdi * 2), kare);

    if (kare < 5) c.scheduleScript(0, function (ctx) { dalga(ctx, m, r, kare + 1); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `uzaklik`, `hedefMi`, `canlilar`, `savur`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- İnişte `isOnGround()` ilk üç turda sorulmaz: sıçrama ya da iniş yeni başlarken istemciden gelen "yerdeyim" bilgisi hâlâ eskidir ve güç anında biterdi.
- Güç, fırlatma anındaki değil inişin başladığı yükseklikten hesaplanır; sıçramadan kullanınca zayıf, uçurumdan atlayınca güçlü çalışır.
- `setFallDistance(0)` her tick yazılır, çünkü mesafe her tick yeniden birikir.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).
