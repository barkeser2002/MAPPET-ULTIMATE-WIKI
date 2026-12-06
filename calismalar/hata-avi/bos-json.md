# Hata avı H10: Yalnızca yeni oyuncuda çöken menü

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bos-json-2.md)

**Düzey:** başlangıç · **Konu:** [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var canta = JSON.parse(p.getStates().getString("canta"));

    canta.altin += 5;
    canta.giris.push(Date.now());

    p.getStates().setString("canta", JSON.stringify(canta));
    p.send("§6Altının: §f" + canta.altin);
}
```

## Belirti

Scripti yazan kişide çalışıyor (onun kaydı deneme sırasında elle oluşmuş). Sunucuya yeni giren her oyuncuda hata veriyor ve hiçbir şey olmuyor. Hata mesajı JSON ile ilgili.

## İpucu

Hiç kaydı olmayan oyuncuda `getString("canta")` ne döndürür? `JSON.parse` o değerle ne yapar?

## Neden

Kayıt yokken `getString` boş dizgi döndürür. Boş dizgi geçerli JSON değildir; `JSON.parse("")` hata fırlatır ve script orada durur. Yazan kişi bunu görmez, çünkü onun kaydı vardır.

Kayıt olsa bile iki tehlike daha var: veri elle düzenlenip bozulmuş olabilir, ya da eski bir sürümden kalma olup `giris` alanını içermeyebilir. İkisinde de sonraki satırlar çöker.
