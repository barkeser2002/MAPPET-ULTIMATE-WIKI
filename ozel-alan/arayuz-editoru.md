# Özel alan: Arayüz editörü

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](arayuz-editoru-2.md)

Kendi menünü görsel editörde hazırlama ve düğmelerine kod bağlama.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

**Arayüzler** bölümündeki editör, ortak paneldeki arayüz editörünün kendisidir: aynı bileşenler, aynı önizleme. Kullanımı [arayüz editörü](../yenilikler/script/ui-editoru.md) sayfasında, koddan menü kurma [arayüz rehberlerinde](../rehberler/arayuz/index.md) anlatılır. Tek fark, dosyanın kendi alanında durmasıdır.

## Aç ve dene

Sağdaki **Oyunda aç** simgesi arayüzü senin ekranında açar. Scriptten adıyla açmak için, `kayit` adlı bir arayüzün varsa:

```javascript
function main(c)
{
    var ui = mappet.getUI("kayit");

    if (ui)
    {
        c.getSubject().openUI(ui);
    }
    else
    {
        c.getSubject().send("kayit adında bir arayüz yok");
    }
}
```

`getUI` adı önce kendi alanında, sonra ortak arayüzlerde arar.
