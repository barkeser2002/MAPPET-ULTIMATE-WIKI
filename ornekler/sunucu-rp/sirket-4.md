# Örnek: Oyuncu şirketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](sirket-3.md) · [sonraki](sirket-5.md)

## Kod (devam)

```javascript
function katil(c, p)
{
    var anahtar = "sirket_davet." + p.getUniqueId(), s = oku(c, String(mappet.get(anahtar) || ""));

    if (!s) { p.send("§cBekleyen davetin yok."); return; }
    if (sirketi(c, p)) { p.send("§cÖnce şimdiki şirketinden ayrıl."); return; }
    if (Object.keys(s.uyeler).length >= EN_COK_UYE) { p.send("§cŞirket dolu."); return; }

    mappet.set(anahtar, "");
    s.uyeler[String(p.getUniqueId())] = String(p.getName());
    p.getStates().setString("rp_sirket", s.id);
    yaz(c, s);
    duyur(c, s, p.getName() + " işe başladı.");
}

// Sahip ayrılırsa kasa ona ödenir ve şirket kapanır
function ayril(c, p)
{
    var s = sirketi(c, p), st = p.getStates();

    if (!s) { p.send("§cBir şirkette değilsin."); return; }

    duyur(c, s, sahipMi(s, p) ? "Şirket kapandı." : p.getName() + " işten ayrıldı.");
    st.reset("rp_sirket");

    if (!sahipMi(s, p)) { delete s.uyeler[String(p.getUniqueId())]; yaz(c, s); return; }

    c.getServer().getStates().reset(KAYIT + s.id);
    st.setNumber(PARA, st.getNumber(PARA) + s.kasa);
}

function yatir(c, p, t)
{
    var s = sirketi(c, p), n = tutarOku(t), st = p.getStates();

    if (!s) { p.send("§cBir şirkette değilsin."); return; }
    if (n < 1 || st.getNumber(PARA) < n) { p.send("§cGeçersiz tutar ya da yetersiz para."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - n);
    s.kasa += n;
    yaz(c, s);
    duyur(c, s, p.getName() + " kasaya " + n + " TL koydu. Kasa: " + s.kasa + " TL");
}
```
