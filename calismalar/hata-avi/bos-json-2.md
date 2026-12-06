# Hata avı H10: Yalnızca yeni oyuncuda çöken menü

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bos-json.md)

## Düzeltilmiş

```javascript
function cantaOku(p)
{
    var ham = String(p.getStates().getString("canta"));
    var canta = null;

    if (ham) { try { canta = JSON.parse(ham); } catch (e) {} }

    if (!canta || typeof canta !== "object") canta = {};
    if (typeof canta.altin !== "number") canta.altin = 0;
    if (!Array.isArray(canta.giris)) canta.giris = [];

    return canta;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var canta = cantaOku(p);

    canta.altin += 5;
    canta.giris.push(Date.now());

    if (canta.giris.length > 20) canta.giris = canta.giris.slice(-20);     // sınırsız büyümesin

    p.getStates().setString("canta", JSON.stringify(canta));
    p.send("§6Altının: §f" + canta.altin);
}
```

## Ders

- Her kayıt okuması üç durumu karşılamalıdır: kayıt yok, kayıt bozuk, kayıt eksik. Üçünü tek bir okuma fonksiyonunda topla; çağıran kod her zaman eksiksiz bir nesne alsın.
- Yeni bir özelliği her zaman kaydı olmayan bir oyuncuyla dene. Deneme için kaydı sil: `/mp state` komutları [komutlar kopya kâğıdında](../../kopya-kagidi/komutlar.md).
- Büyüyen listelere üst sınır koy; state'e yazılan her dizgi her kayıtta diske gider.
- Kayıt biçimini değiştirmenin yolu: [İ6](../ileri/veri-gocu.md).
