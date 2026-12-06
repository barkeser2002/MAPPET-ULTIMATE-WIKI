# Rehber: Morph oluşturma ve uygulama

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](morph-olusturma-2.md)

Morph bir NBT kaydıdır. `mappet.createMorph` NBT metninden morph üretir, `setMorph` uygular.

```javascript
function main(c)
{
    var p = c.getSubject();

    // oyuncunun kendi skiniyle Blockbuster oyuncu modeli
    var morph = mappet.createMorph('{Skin:"' + p.getName() + '",Name:"blockbuster.player"}');

    p.setMorph(morph);
}
```

Temel işlemler:

- `varlik.getMorph()`: şu anki morph. Yoksa `null`.
- `oyuncu.setMorph(morph)`: uygular. `oyuncu.setMorph(null)` morph'u kaldırır, oyuncu normal haline döner.
- `mappet.toNBT(morph).stringify()`: morph'u metne çevirir. Saklamak ve karşılaştırmak için bu kullanılır.
- `mappet.createMorph(metin)`: metinden yeniden morph üretir.

Morph NBT'sini elle yazmak yerine oyunda hazırla: Mappet ya da Blockbuster'ın morph düzenleyicisinde kur, sonra şu scriptle metnini al:

```javascript
function main(c)
{
    var p = c.getSubject();
    var m = p.getMorph();

    p.send(m ? mappet.toNBT(m).stringify() : "Morph yok");
}
```

Çıkan metni scriptte sabit olarak kullan. Tek tırnak içine al, çünkü NBT metni çift tırnak içerir.

Geçici dönüşüm kalıbı (`hologram2.js`): değiştirmeden önce eskisini state'e yaz, bitince geri yükle.

```javascript
function eskiyiSakla(p)
{
    var st = p.getStates(), m = p.getMorph();

    st.setString("eski_morph", m ? mappet.toNBT(m).stringify() : "");
}

function eskiyeDon(p)
{
    var st = p.getStates();
    var metin = st.getString("eski_morph");

    p.setMorph(metin ? mappet.createMorph(metin) : null);
    st.reset("eski_morph");
}
```

Morph'un bir alanını değiştirmek için NBT üzerinde çalış:

```javascript
var nbt = mappet.toNBT(p.getMorph());

nbt.setString("Skin", "baskaskin");
p.setMorph(mappet.createMorph(nbt));
```
