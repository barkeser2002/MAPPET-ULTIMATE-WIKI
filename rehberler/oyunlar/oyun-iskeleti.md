# Rehber: Oyun iskeleti: durum, çizim, girdi

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](oyun-iskeleti-2.md)

Yüklenen bütün oyun scriptleri aynı üç parçadan oluşur: bir durum nesnesi, onu ekrana çizen işlevler ve girdiyi duruma uygulayan bir işleyici.

Durum tek bir nesnedir ve oyuncu adıyla [geçici bellekte](../veri-saklama/gecici-bellek.md) JSON olarak saklanır:

```javascript
function yeniOyun(rekor, evre)
{
    return { ph: evre, sc: 0, hi: rekor, g: bosTahta() };      // ph: "menu", "play", "pause", "over"
}

function yukle(ad)
{
    var ham = mappet.get("oyun.s." + ad);

    if (ham === null || ham === undefined) return null;

    try { return JSON.parse(String(ham)); } catch (e) { return null; }
}

function kaydet(ad, s) { mappet.set("oyun.s." + ad, JSON.stringify(s)); }
```

Nesnenin kendisini değil metnini saklamanın nedeni: scriptin her çalışması ayrı bir ortam olabilir ve içinde işlev ya da Java nesnesi olan veriler bozulabilir. Düz JSON her zaman güvenlidir.

Açılış: kayıtlı oyun varsa onunla, yoksa menü evresiyle başla.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ad = String(p.getName());
    var rekor = Math.floor(p.getStates().getNumber("oyun.hi"));
    var s = yukle(ad);

    if (!s || s.ph === "over") s = yeniOyun(rekor, "menu");

    ciz(c, p, s);
}
```

Çizim: her şey bir kez kurulur. Arka plan, tahta, efekt, gösterge ve üst yazı ayrı grafik katmanlarıdır; tuşlar kök bileşene bağlanır.
