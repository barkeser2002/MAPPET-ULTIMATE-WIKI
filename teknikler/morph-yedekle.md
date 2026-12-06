# Morph'u yedekleme ve geri yükleme

[← Teknikler](index.md) · [← Master](../wiki.md)

Bir oyuncunun morph'unu geçici olarak değiştiren script önce mevcut morph'u saklar, işi bitince ya da yarıda kesilince geri verir.

## Morph → metin
```javascript
function morphMetni(p) {
    var m = p.getMorph();              // AbstractMorph ya da null
    if (!m) return null;
    var t = null;
    try { t = m.toNBT(); } catch (e1) {}
    if (!t) {                          // diğer imza: toNBT(tag)
        try { var C = Java.type("net.minecraft.nbt.NBTTagCompound"); var tag = new C(); m.toNBT(tag); t = tag; } catch (e2) {}
    }
    var s = t ? String(t) : null;      // etiketin metin hâli SNBT'dir
    return (s && s.charAt(0) === "{") ? s : null;
}
```

## Metin → morph
`p.setMorph(mappet.createMorph(snbt))`

## Kurallar
- Yedek, sahne durumunda metin olarak tutulur; aynı metin her tick üretilen pozların da tabanıdır.
- Geri yükleme tek toparlama fonksiyonundadır ve her çıkış yolundan çağrılır.
- Morph'u olmayan oyuncuda yedek `null` olur; ona poz uygulanmaz, geri yükleme de yapılmaz.
- `Java.type` dalı yalnızca yedektir; sınıf engellenirse `catch` ile atlanır ([guvenlik](../guvenlik/index.md)).

Örnek: dovus.js [morphMetni()](../root-scripts/dovus/morphMetni.md), [morphUygula()](../root-scripts/dovus/morphUygula.md), [dovusBitir()](../root-scripts/dovus/dovusBitir.md). API: [`IScriptEntity.getMorph`](../api/IScriptEntity/getMorph.md), [`IScriptEntity.setMorph`](../api/IScriptEntity/setMorph.md), [`IScriptFactory.createMorph`](../api/IScriptFactory/createMorph.md).
