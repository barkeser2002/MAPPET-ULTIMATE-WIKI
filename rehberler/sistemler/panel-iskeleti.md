# Rehber: Panel iskeleti: durum, çizim, işleyici

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](panel-iskeleti-2.md)

Büyük panellerin hepsi aynı döngüyle çalışır: girdi gelir, durum değişir, değişen kısım yeniden çizilir, durum kaydedilir. Fark, bu döngünün ne kadar düzenli kurulduğundadır.

İki tür veri ayrı tutulur:

- Arayüz durumu: hangi sekme açık, hangi satır seçili, kaçıncı sayfa, yarım yazılmış metin. Oyuncuya özeldir, [geçici bellekte](../veri-saklama/gecici-bellek.md) durur, sunucu kapanınca kaybolması sorun değildir.
- Kalıcı veri: ürünler, postalar, puanlar. State'te durur, bkz. [JSON kayıt](../veri-saklama/json-kayit.md).

```javascript
function durumAl(p)
{
    var ham = mappet.get("panel.st." + p.getName());

    try { if (ham !== null && ham !== undefined) return JSON.parse(String(ham)); } catch (e) {}

    return { sekme: "ana", secili: -1, sayfa: 0, mesaj: "" };
}

function durumYaz(p, st) { mappet.set("panel.st." + p.getName(), JSON.stringify(st)); }
```

Arayüz durumunu state yerine bellekte tutmanın bir nedeni daha var: state'e her yazış kayıt ve olay üretir; her tıklamada değişen bir değeri oraya yazmak gereksiz yüktür.

Çizim tek bir işlevdir ve hangi katmanların yenileneceğini değer olarak alır:

```javascript
function ciz(p, st, kat, uc, veri)
{
    if (kat.ust) ustCiz(uc.get("k_ust"), st, veri);       // başlık, sekmeler
    if (kat.app) icerikCiz(uc.get("k_app"), st, veri);    // açık sekmenin içeriği
    if (kat.ovl) ustKatmanCiz(uc.get("k_ovl"), st);       // açılır pencere, bildirim
}
```

İşleyici bütün girdilerin geçtiği tek kapıdır:
