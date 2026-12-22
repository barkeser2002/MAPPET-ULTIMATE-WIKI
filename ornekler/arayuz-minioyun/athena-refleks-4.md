# Örnek: Athena refleks testi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-refleks-3.md)

## Kod (devam)

```javascript
function bitir(p, ui, s)
{
    var toplam = 0, st = p.getStates();

    for (var i = 0; i < s.sureler.length; i++) toplam += s.sureler[i];

    var ort = Math.round(toplam / s.sureler.length), rekor = st.getNumber("refleks_rekor");

    if (rekor === 0 || ort < rekor) st.setNumber("refleks_rekor", ort);

    s.evre = "hazir";
    s.jeton++;
    ui.color("isik", "panel");
    ui.text("bas", "TEKRAR");
    ui.text("sonuc", "Ortalama: " + ort + " ms");
    ui.text("rekor", rekorYazisi(p));
}
```

## Geliştirme fikirleri

- Turlar ilerledikçe yanlış renkler gösterip şaşırtmak.
- En iyi on oyuncuyu sunucu durumunda tutmak.

## İlgili sayfalar

- [Rehber: Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)
- [Teknik: jetonla iptal](../../teknikler/iptal-jetonu.md)
- [Rehber: rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
