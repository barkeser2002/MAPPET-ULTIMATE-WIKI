# Rehber: Oyuncunun kalıcı NBT verisine yazma

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](oyuncu-nbt.md)

```javascript
var eski = inv.getStack(index);

try
{
    inv.setStack(index, yeni);
    cantaYaz(canta, yeniSlotlar);
}
catch (hata)
{
    inv.setStack(index, eski);                               // envanteri geri al
    canta.root.setCompound("PlayerPersisted", canta.persisted);
    throw hata;
}
```

Ayrıca oyuncu bir slotu seçtiği an o eşyanın "parmak izi" (NBT dizgisi) saklanır; taşıma anında slot hâlâ aynı eşyayı tutmuyorsa işlem iptal edilir. İki tıklama arasında eşya değişmişse yanlış eşya taşınmaz.

State mi, NBT mi: çoğu veri için [state](state-temelleri.md) daha basit ve panelden görülebilir. Varlık NBT'si, verinin başka modlar ya da komutlarla (`/entitydata`) da okunması gerektiğinde ya da state temizlense bile kalması istendiğinde tercih edilir.

Kaynak scriptler: [`yedekenvanterwhitegoku.js`](../../root-scripts/yedekenvanterwhitegoku/index.md)
