# Örnek: Sohbet yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](sohbet-yarismasi-4.md)

## Kod (devam)

```javascript
/* ---- Otomatik soru ---- */

function otomatik(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;

    var acik = !mappet.get("sohbet.oto"), jeton = acik ? String(Math.random()) : null;

    mappet.set("sohbet.oto", jeton);         // jeton değişince eski sayaç kendiliğinden biter
    p.send(acik ? "§aOtomatik sorular açık: " + ARALIK_DK + " dakikada bir." : "§eOtomatik sorular kapalı.");

    if (acik) otoDongu(c, jeton);
}

function otoDongu(c, jeton)
{
    if (String(mappet.get("sohbet.oto")) !== jeton) return;

    if (c.getServer().getAllPlayers().size() > 0) sor(c);

    c.scheduleScript(ARALIK_DK * 60 * 20, function (x) { otoDongu(x, jeton); });
}

function iptal(c)
{
    if (!yetkiliMi(c.getSubject()) || !oku()) return;

    mappet.set("sohbet.soru", null);
    c.send("§6§lYARIŞMA §7Soru iptal edildi.");
}
```

## Geliştirme fikirleri

- `TUR` listesine bilgi sorusu üreten bir fonksiyon eklemek.
- Haftanın birincisine unvan vermek.

## İlgili sayfalar

- [Rehber: sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)
- [Rehber: JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Rehber: rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
