# Rehber: Oyuncunun kalıcı NBT verisine yazma

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](oyuncu-nbt-2.md)

State dışında ikinci bir kalıcı depo, oyuncu varlığının kendi NBT verisidir. Forge, `PlayerPersisted` adlı etiketi oyuncu öldüğünde ve boyut değiştirdiğinde korur. [`yedekenvanterwhitegoku.js`](../../root-scripts/yedekenvanterwhitegoku/index.md) ikinci envanteri (çanta) burada tutar.

```javascript
var KEY = "yedek_canta";

function cantaOku(p)
{
    var root = p.getEntityData();
    var var_mi = root.has("PlayerPersisted");
    var persisted = var_mi ? root.getCompound("PlayerPersisted") : mappet.createCompound();
    var slotlar = {};

    if (persisted.has(KEY)) slotlar = JSON.parse(String(persisted.getString(KEY)));

    return { root: root, persisted: persisted, slotlar: slotlar };
}

function cantaYaz(canta, slotlar)
{
    var kopya = mappet.createCompound(String(canta.persisted.getNBTTagCompound()));

    kopya.setString(KEY, JSON.stringify(slotlar));
    canta.root.setCompound("PlayerPersisted", kopya);
}
```

Nasıl çalışır:

- `p.getEntityData()` varlığın Forge veri etiketini verir ([IScriptEntity](../../api/IScriptEntity/index.md)). Üzerinde yapılan değişiklik doğrudan varlığa yazılır.
- Çantadaki her eşya NBT dizgisi olarak saklanır (`stack.serialize()`), geri alınırken `mappet.createItemNBT(dizgi)` ile eşyaya dönüştürülür, bkz. [eşya kaydetme](../envanter/esya-kaydetme.md).
- Yazmadan önce mevcut etiketin kopyası alınır; kopya değiştirilip tek hamlede geri konur.

Eşya taşıyan kodda en önemli şey kopyalanma ve kaybolma hatalarını önlemektir. Script bu yüzden işlemi geri alınabilir yapar:
