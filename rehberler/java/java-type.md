# Rehber: Java.type: Java sınıfı kullanma

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](java-type-2.md)

Scriptler Nashorn üzerinde çalışır ve Java sınıflarına `Java.type` ile ulaşır:

```javascript
var HashMap = Java.type("java.util.HashMap");
var tablo = new HashMap();

tablo.put("anahtar", 5);

var UUID = Java.type("java.util.UUID");
var kimlik = String(UUID.randomUUID());
```

Statik yöntemler sınıf üzerinden, diğerleri `new` ile üretilen nesne üzerinden çağrılır.

Bu wiki'deki Mappet sürümünde sınıf süzgeci vardır. Kabaca:

- İzinli: `java.util.*` (HashMap, ArrayList, UUID, Timer, Random), temel türler (`java.lang.String`, `Math`, `Integer`, `Double`), Mappet'in kendi sınıfları ve engel listesinde olmayan oyun sınıfları (`net.minecraft.nbt.*`, `net.minecraft.util.*`).
- Engelli: dosya ve ağ (`java.nio.file.*`, `java.net.*`, dosya yazan akışlar), süreç ve iş parçacığı (`Runtime`, `ProcessBuilder`, `System`, `Thread`), yansıma (`java.lang.Class`, `java.lang.reflect.*`), script motoru sınıfları, `net.minecraft.server.*` ve sunucu yazılımının iç sınıfları.

Engelli sınıfta `Java.type` hata fırlatır. `amasyalilokasyon.js` konumları dosyaya yazmak için `java.nio.file.Files` kullanır ve bu yüzden süzgeç açıkken çalışmaz. Dosya gereken işlerin API karşılıkları var: veri için [state](../veri-saklama/state-temelleri.md) ve [JSON kayıt](../veri-saklama/json-kayit.md), yapılar için [şematik](../veri-saklama/dosya-ve-sematik.md).

İsteğe bağlı sınıfı güvenle alma:

```javascript
function sinif(ad)
{
    try { return Java.type(ad); } catch (e) { return null; }
}

var NBT = sinif("net.minecraft.nbt.NBTTagCompound");

if (NBT === null) { /* yedek yola geç */ }
```

Tür dönüşümleri en çok hata çıkan yerdir:
