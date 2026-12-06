# Rehber: Script iskeleti: main(c) ve olay nesnesi

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Mappet bir scripti çalıştırırken seçilen fonksiyonu (varsayılan `main`) tek argümanla çağırır: olay nesnesi `c` ([IScriptEvent](../../api/IScriptEvent/index.md)).

```javascript
function main(c)
{
    var p = c.getSubject();              // scripti tetikleyen varlık

    if (!p || !p.isPlayer()) return;     // NPC, mob ya da boş gelebilir

    var dunya = c.getWorld();
    var sunucu = c.getServer();

    p.send("§aMerhaba " + p.getName());
}
```

Olay nesnesinden alınanlar:

- `c.getSubject()`: olayın öznesi. Eşya tıklamasında tıklayan oyuncu, hasar tetikleyicisinde hasar alan varlık.
- `c.getObject()`: olayın karşı tarafı (hasarda saldıran, varlığa tıklamada tıklanan). Çoğu tetikleyicide `null` olur.
- `c.getPlayer()`: subject ya da object oyuncuysa onu verir.
- `c.getWorld()`, `c.getServer()`: dünya ve sunucu.
- `c.getValue("anahtar")`: tetikleyicinin gönderdiği değer, bkz. [tetikleyiciler](tetikleyiciler.md).

Tek dosyada birden çok giriş fonksiyonu olabilir. [`codemandeath.js`](../../root-scripts/codemandeath/index.md) dosyasında `main` ölüm tetikleyicisine, `giris` oyuncu girişine, `cikis` çıkışa bağlanır; tetikleyiciyi kurarken fonksiyon adını yazman yeterlidir. Arayüz açan scriptlerde ikinci fonksiyon genelde `handler` olur, bkz. [ilk menü](../arayuz/ilk-menu.md).

Subject kontrolünü atlama: aynı script komut bloğundan, NPC'den ya da zamanlanmış bir çağrıdan gelirse `getSubject()` oyuncu olmayabilir ve `p.send` hata verir.

Kaynak scriptler: `deneme.js`, `arkayatp.js`, `sylox.js`, [`codemandeath.js`](../../root-scripts/codemandeath/index.md)
