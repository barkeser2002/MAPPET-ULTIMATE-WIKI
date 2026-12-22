# PolatCiftPortal.js — main() (satır 565)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!HERKES_KULLANSIN && !yetkiliMi(p))
    {
        p.send("§c[Portal] Bu scripti kullanma yetkin yok.");

        return;
    }

    var ben = p.getStates();
    var eskiHedef = metin(ben, K_HEDEF);
    var hedef = bakilanOyuncu(c, p);

    // Aktif bir döngü var mı?
    var eski = eskiHedef !== "" ? c.getServer().getPlayer(eskiHedef) : null;
    var eskiAktif = eski && sayi(eski.getStates(), K_AKTIF) === 1 && (Date.now() - sayi(eski.getStates(), K_NABIZ)) < 3000;

    // Kimseye bakmıyorsa ya da aynı oyuncuya bakıyorsa: durdur
    if (eskiAktif && (!hedef || String(hedef.getName()) === eskiHedef))
    {
        durdur(c, eskiHedef, "");
        ben.setString(K_HEDEF, "");

        return;
    }

    if (!hedef)
    {
        p.send("§c[Portal] Bakışının doğrultusunda oyuncu yok. Bir oyuncuya bakıp tekrar dene.");

        return;
    }

    var hedefAd = String(hedef.getName());
    var hst = hedef.getStates();

    if (!IGNORE_KORUMA && sayi(hst, "koruma_aktif") === 1)
    {
        p.send("§c[Portal] " + hedefAd + " korumalı, döngü uygulanamaz.");

        return;
    }

    // Başka bir oyuncuda döngü açıksa onu kapat
    if (eskiAktif) durdur(c, eskiHedef, "");

    hst.setNumber(K_AKTIF, 1);
    hst.add(K_LOOP, 1);
    hst.setNumber(K_NABIZ, Date.now());
    hst.setString(K_SAHIPADI, String(p.getName()));
    ben.setString(K_HEDEF, hedefAd);

    var pos = hedef.getPosition();
    var dunya = null;

    try { dunya = hedef.getWorld(); } catch (err) {}

    var yerde = false;
```
