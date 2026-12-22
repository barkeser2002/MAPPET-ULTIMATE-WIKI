# Örnek: Athena piyano

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-piyano-2.md) · [sonraki](athena-piyano-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), ad = String(p.getName()), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), s = oku(ad);

    if (id === "kapat") { p.closeAthenaUI(); return; }

    if (id.indexOf("n_") === 0)
    {
        var perde = Number(id.substring(2));

        nota(p, perde);

        if (!s.kayit) return;

        if (s.notalar.length === 0) s.bas = Date.now();      // süre ilk notayla başlar

        s.notalar.push([Math.round((Date.now() - s.bas) / 50), perde]);      // 50 ms = 1 tick
        ui.text("bilgi", "Kayıt: " + s.notalar.length + " / " + EN_COK_NOTA + " nota");

        if (s.notalar.length >= EN_COK_NOTA) { s.kayit = false; ui.text("kayit", "Kaydet"); }
    }
    else if (id === "kayit")
    {
        s.kayit = !s.kayit;
        s.calan++;                                           // süren çalmayı durdur

        if (s.kayit) s.notalar = [];

        ui.text("kayit", s.kayit ? "Durdur" : "Kaydet");
        ui.text("bilgi", s.kayit ? "Kayıt başladı, çal!" : s.notalar.length + " nota kaydedildi");
    }
    else if (id === "cal")
    {
        if (s.notalar.length === 0) { ui.text("bilgi", "Önce bir şey kaydet"); return; }

        s.kayit = false;
        s.calan++;
        ui.text("kayit", "Kaydet");
        ui.text("bilgi", "Çalıyor...");
        yaz(ad, s);
        sirayla(c, ad, s.notalar, 0, s.calan);
        return;
    }

    yaz(ad, s);
}
```
