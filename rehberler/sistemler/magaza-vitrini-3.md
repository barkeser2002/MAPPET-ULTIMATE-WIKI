# Rehber: Mağaza vitrini: ürün listesi, favoriler, talep

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](magaza-vitrini-2.md)

```javascript
function girisBildirimi(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(p.getName()) !== SATICI) return;

    var n = 0;

    try { n = JSON.parse(String(c.getServer().getStates().getString("magaza_talepler")) || "[]").length; } catch (e) {}

    if (n > 0) p.send("§6§l[Mağaza] §fBekleyen §e" + n + "§f talep var.");
}
```

Talepleri listeleyen ve temizleyen iki küçük işlev daha vardır; satıcı bunları komutla ya da ayrı bir düğmeyle çalıştırır. Listede "ne kadar önce" bilgisi zaman damgasından üretilir ("5 dk önce").

Bu kalıbın işe yarayan ayrıntıları:

- Talep bekleme süresi oyuncu başınadır; aynı kişi düğmeye art arda basıp satıcıyı bildirim yağmuruna tutamaz.
- Liste 60 kayıtla sınırlıdır; dolunca en eski düşer.
- Dönen metin doğrudan panelde gösterilir; başarı ve bekleme aynı yoldan iletilir.
- Her talep ayrıca loga yazılır; satıcı çevrimdışıyken liste temizlense bile iz kalır.

Fiyatlı, anında teslim eden mağaza için işlem sırası [eşyayla ödeme](../envanter/esyayla-odeme.md) sayfasında; ürünü yöneticinin oyun içinden eklediği düzen için bkz. [eşya kaydetme](../envanter/esya-kaydetme.md).

Kaynak scriptler: `athenastore.js`, `athenaarena2.js`, `amasyalideneme.js`
