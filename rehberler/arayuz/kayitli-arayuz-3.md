# Rehber: Arayüzü kaydet, adıyla aç

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](kayitli-arayuz-2.md)

## Oyuncuya göre değişen menü

Kayıtlı menü herkes için aynıdır. Fiyat, bakiye ya da oyuncu adı gibi kişiye göre değişen yazıları, menüyü açtıktan sonra doldur:

```javascript
function main(c)
{
    var p = c.getSubject();
    var ui = mappet.getUI("market");

    if (!ui) return;

    p.openUI(ui);

    var ctx = p.getUIContext();

    ctx.get("al").label("Satın al (" + p.getStates().getNumber("altin") + " altın)");
    ctx.sendToPlayer();
}
```

`openUI(ui)` bir değer döndürmez; `if (!p.openUI(ui)) return;` yazarsan alttaki satırlar hiç çalışmaz.

Bileşenler her oyuncuda baştan değişiyorsa (envanter, çevrimiçi oyuncular) kaydetmek yerine menüyü her açılışta `createUI` ile kurmak daha kolaydır: [ilk menü](ilk-menu.md).

## Bilinmesi gerekenler

- `mappet.createAthenaUI()` ile yapılan ekran kaydedilemez.
- Menü panelde birinin önünde açıksa `set` hata verir; kapatınca yeniden dene.
- Yalnız `createUI` sonucunun kendisini kaydedebilirsin. `ui.button(...)` ya da bir sütunun verdiği nesneyi `set` ile yazamazsın.

Kaydetme ve adıyla açma oyunda denendi. Kişiye göre doldurma örneği oyunda ayrıca çalıştırılmadı.

## İlgili sayfalar

- [Açık menüyü canlı güncelleme](canli-guncelleme.md)
- Başvuru: [scriptten event, arayüz ve tetik oluşturma](../../yenilikler/script/icerik-api.md), [arayüz editörü](../../yenilikler/script/ui-editoru.md)
- Örnek: [tek scriptle sunucu kurulumu](../../ornekler/sunucu-rp/tek-scriptle-kurulum.md)
