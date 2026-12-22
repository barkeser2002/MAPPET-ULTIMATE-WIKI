# Örnek: Onay penceresi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](onay-penceresi-2.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    // Buton getLast ile, tuş getHotkey ile gelir; ikisi de aynı adı kullanır
    var secim = String(ctx.getHotkey() || ctx.getLast() || "");
    var bilgi = ISLEMLER[String(mappet.get("onay." + p.getName()))];

    if (secim === "evet" && bilgi)
    {
        mappet.set("onay." + p.getName(), "");          // çift tıklama işi iki kez yapmasın
        p.closeUI();
        bilgi.evet(c, p);
    }
    else if (secim === "hayir") p.closeUI();
}
```

## Geliştirme fikirleri

- Evet düğmesini üç saniye soluk tutup sonra açmak.
- Sorunun altına silinecek eşya sayısını yazmak.

## İlgili sayfalar

- [Rehber: kapanışı yakalama ve menü ayarları](../../rehberler/arayuz/kapanis-ve-ayarlar.md)
- [Rehber: tuş atama](../../rehberler/grafik/tus-atama.md)
- [Rehber: panel çizimi](../../rehberler/grafik/panel-cizimi.md)
