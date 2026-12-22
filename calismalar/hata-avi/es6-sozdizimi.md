# Hata avı H1: Hiç çalışmayan script

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](es6-sozdizimi-2.md)

**Düzey:** başlangıç · **Konu:** [Nashorn kuralları](../../rehberler/temeller/nashorn-kurallari.md)

## Hatalı kod

```javascript
const MENZIL = 10;

function main(c)
{
    let p = c.getSubject();
    let yakin = c.getWorld().getEntities(p.getPosition().x, p.getPosition().y, p.getPosition().z, MENZIL);
    let adlar = [];

    for (let i = 0; i < yakin.size(); i++) adlar.push(yakin.get(i).getName());

    p.send(`Yakında ${adlar.length} varlık var: ${adlar.join(", ")}`);
    c.scheduleScript(20, (e) => p.send("1 saniye geçti"));
}
```

## Belirti

Eşyaya tıklanınca hiçbir şey olmuyor. Mesaj yok, parçacık yok; sohbette de hata görünmüyor. Sunucu kayıtlarında scriptin adıyla birlikte bir sözdizimi hatası var.

## İpucu

Kodun mantığında hata yok. Tarayıcıda ya da Node'da sorunsuz çalışır. Sorun, Mappet'in JavaScript motorunun yaşında.

## Neden

Mappet scriptleri Java 8'in Nashorn motoruyla çalıştırır; dili 2009 tarihli ES5'tir. Ters tırnaklı şablon dizgisini ve ok fonksiyonunu (`=>`) okuyamaz. `const` ile `let` Mappet'in yeni sürümünde çalışır, eskisinde onlar da hatadır. Sözdizimi hatası olan dosya hiç yüklenmez: tek satırı bile çalışmaz ve hata yükleme anında sunucu kaydına düşer.

## Düzeltilmiş

```javascript
var MENZIL = 10;

function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();
    var yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, MENZIL);
    var adlar = [];

    for (var i = 0; i < yakin.size(); i++) adlar.push(yakin.get(i).getName());

    p.send("Yakında " + adlar.length + " varlık var: " + adlar.join(", "));
    c.scheduleScript(20, function (e) { p.send("1 saniye geçti"); });
}
```
