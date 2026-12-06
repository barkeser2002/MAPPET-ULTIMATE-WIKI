# Rehber: Liste ve geçmiş tutma

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](liste-ve-gecmis-2.md)

Son ışınlanılan oyuncular, son morph'lar, son mesajlar gibi listeler sınırlı uzunlukta tutulur: yeni kayıt başa eklenir, tekrar varsa eskisi çıkarılır, sınırı aşan düşer.

Basit isim listesi için virgülle ayrılmış dizgi yeter (`TP.js`):

```javascript
var HISTORY_KEY = "tp_gecmis", MAX_HISTORY = 8;

function parseHistory(raw)
{
    if (!raw || raw.length === 0) return [];

    var parts = ("" + raw).split(",");
    var out = [];

    for (var i = 0; i < parts.length; i++)
    {
        var s = ("" + parts[i]).trim();

        if (s.length > 0) out.push(s);
    }

    return out;
}

function pushHistory(states, name)
{
    var hist = parseHistory(states.getString(HISTORY_KEY));
    var yeni = [name];

    for (var i = 0; i < hist.length; i++)
    {
        if (hist[i].toLowerCase() !== name.toLowerCase()) yeni.push(hist[i]);
        if (yeni.length >= MAX_HISTORY) break;
    }

    states.setString(HISTORY_KEY, yeni.join(","));
}
```

Virgül içerebilecek veride (mesaj metni, NBT) bu yöntem bozulur; orada JSON dizisi kullan:

```javascript
function gecmisEkle(st, anahtar, kayit, sinir)
{
    var liste = [];

    try { liste = JSON.parse(String(st.getString(anahtar))) || []; } catch (e) {}

    if (liste.length > 0 && liste[liste.length - 1] === kayit) return;   // değişmediyse ekleme

    liste.push(kayit);

    while (liste.length > sinir) liste.shift();

    st.setString(anahtar, JSON.stringify(liste));
}
```

`kilik.js` ve `ResettingEllemeyinBozulur.js` oyuncunun morph'unu belirli aralıklarla okur ve yalnızca değiştiyse geçmişe ekler. `ResettingSword1.js` bu geçmişi sondan başa doğru uygular: oyuncular adım adım önceki görünümlerine döner, bkz. [morph geçmişi](../morph/morph-gecmisi.md).
