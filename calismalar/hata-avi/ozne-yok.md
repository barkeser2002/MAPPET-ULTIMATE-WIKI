# Hata avı H2: Komut bloğundan çalışınca çöken script

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ozne-yok-2.md)

**Düzey:** başlangıç · **Konu:** [script iskeleti](../../rehberler/temeller/script-iskeleti.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();

    st.add("ziyaret", 1);
    p.send("§aHoş geldin, " + p.getName() + "! Bu " + st.getNumber("ziyaret") + ". gelişin.");
}
```

## Belirti

Eşyadan çalıştırınca sorun yok. Aynı script bir komut bloğundan `/mp script exec ~ selam` ile ya da bir NPC'nin tetikleyicisinden çalıştırıldığında hata veriyor: ilkinde "null üzerinde getStates çağrılamaz", ikincisinde "send bir fonksiyon değil".

## İpucu

`c.getSubject()` her zaman bir oyuncu mu döndürür? Scripti kim başlattıysa özne odur.

## Neden

Özne, tetikleyiciye göre değişir:

- Komutta hedef `~` yazılırsa özne yoktur; `getSubject()` `null` döner ve ilk yöntem çağrısı çöker.
- NPC tetikleyicisinde özne NPC'dir. NPC'nin state'i vardır ama `send`, `sendActionBar`, `openUI` gibi oyuncu yöntemleri yoktur.
- `entity_damaged` gibi sunucu tetikleyicilerinde özne herhangi bir canlı olabilir; sıradan mobda `getStates()` da `null` döner.

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    st.add("ziyaret", 1);
    p.send("§aHoş geldin, " + p.getName() + "! Bu " + st.getNumber("ziyaret") + ". gelişin.");
}
```
