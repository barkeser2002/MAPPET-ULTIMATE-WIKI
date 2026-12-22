# Proje P7: Banka ve havale

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](banka-2.md) · [sonraki](banka-4.md)

## Adım 3: ad rehberi ve havale

```javascript
// player_login tetikleyicisi
function giris(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) depo(c).setString("banka_ad_" + String(p.getName()).toLowerCase(), p.getUniqueId());
}

function havale(c, p, ad, n)
{
    var hedef = String(depo(c).getString("banka_ad_" + ad.toLowerCase()));
    var ben = String(p.getUniqueId());

    if (!hedef) return "§cBu adda bir oyuncu tanınmıyor.";
    if (hedef === ben) return "§cKendine havale yapamazsın.";
    if (!isle(c, ben, -n, ad + " adına havale")) return "§cHesabında o kadar yok.";

    isle(c, hedef, n, p.getName() + " yolladı");

    var alici = c.getServer().getPlayer(ad);

    if (alici) alici.send("§6Hesabına §f" + n + " §6altın geldi: §f" + p.getName());

    return "§a" + n + " altın yollandı: §f" + ad;
}
```

Alıcının çevrimiçi olması gerekmez; hesap sunucuda durur. Rehber tablosu sayesinde bir kez girmiş herkese yollanabilir, hiç girmemiş ada para gidip kaybolmaz.
