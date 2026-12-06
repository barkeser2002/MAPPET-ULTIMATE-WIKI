# Rehber: Başkasının morph'una dönüşme

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](baskasinin-morphu-2.md)

Bir varlığın morph'unu başkasına vermek tek satırdır, ama kopyayı metin üzerinden yapmak daha güvenlidir:

```javascript
function kopyala(kimden, kime)
{
    var m = kimden.getMorph();

    if (!m) { kime.setMorph(null); return; }

    kime.setMorph(mappet.createMorph(mappet.toNBT(m).stringify()));
}
```

`kilik.js` bunu bir seçiciye dönüştürür: "Kimin morph'una dönüşmek istiyorsun?" menüsü açılır, her oyuncu için bir önizleme ve "Dön" düğmesi vardır. Çevrimdışı oyuncular da listelenir, çünkü herkesin son morph'u sunucu genelinde saklanır.

Son morph'u saklama (girişte başlayan döngü, 4 tick'te bir):

```javascript
var MORPH_YOK = "__yok__";

function morphMetni(p)
{
    var m = p.getMorph();

    return m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;
}

function kontrol(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var metin = morphMetni(p);
    var genel = c.getServer().getStates();
    var anahtar = "sonmorph." + p.getName();

    if (genel.getString(anahtar) !== metin) genel.setString(anahtar, metin);

    c.scheduleScript("kontrol", 4);
}
```

Morph yokluğunu boş metin yerine `"__yok__"` gibi bir işaretle sakla; böylece "hiç kayıt yok" ile "kayıt var ama morph'suz" ayrılır.

Uygulama:

```javascript
function don(c, p, hedefAd)
{
    var metin = c.getServer().getStates().getString("sonmorph." + hedefAd);

    if (!metin) return false;

    if (metin === MORPH_YOK) p.setMorph(null);
    else p.setMorph(mappet.createMorph(metin));

    return true;
}
```

Seçici menünün kurulumu için bkz. [oyuncu seçici](../arayuz/oyuncu-secici.md) ve [önizleme](../arayuz/onizleme.md).

Kopyayı NPC'ye verme, yani yerinde bir illüzyon bırakma (`lokiiluzyon.js`):
