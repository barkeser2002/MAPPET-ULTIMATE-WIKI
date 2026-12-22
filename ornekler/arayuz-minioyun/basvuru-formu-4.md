# Örnek: Başvuru formu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](basvuru-formu-3.md) · [sonraki](basvuru-formu-5.md)

## Kod (devam)

```javascript
// İlk hatayı döndürür; hata yoksa boş yazı
function denetle(f)
{
    if (f.yas < 13) return "En az 13 yaşında olmalısın.";
    if (f.discord.length < 2) return "Discord adını yaz.";
    if (f.neden.length < EN_AZ_YAZI) return "Neden alanı çok kısa (" + f.neden.length + "/" + EN_AZ_YAZI + ").";
    if (!f.kural) return "Kuralları kabul etmelisin.";

    return "";
}

function formIsle(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "vazgec") { p.closeUI(); return; }
    if (son !== "gonder") return;                    // yazı yazarken de buraya gelinir

    var d = ctx.getData();
    var f = {
        ad: String(p.getName()), yas: d.getInt("yas"), kural: d.getBoolean("kural"),
        discord: String(d.getString("discord")).trim().substring(0, 32), deneyim: String(d.getString("deneyim")).substring(0, 32),
        neden: String(d.getString("neden")).replace(/\s+/g, " ").trim().substring(0, 200),
        durum: "bekliyor", bildirildi: false
    };
    var hata = denetle(f);

    if (hata !== "") { ctx.get("hata").label(hata); return; }

    var liste = hepsi(c).filter(function (b) { return b.ad !== f.ad; });

    liste.push(f);
    hepsiniYaz(c, liste);
    p.closeUI();
    p.send("§aBaşvurun alındı. Sonuç burada bildirilecek.");
}

function bekleyenler(liste) { return liste.filter(function (b) { return b.durum === "bekliyor"; }); }
```
