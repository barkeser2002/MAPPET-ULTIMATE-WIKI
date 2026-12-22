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

Bu sunucunun Mappet'inde sınıf süzgeci vardır ve izin listesiyle çalışır: listede olmayan her sınıf kapalıdır.

- Açık: `java.util.*` koleksiyonları ve araçları (HashMap, ArrayList, UUID, Timer, Random), `java.math.*`, temel türler (`java.lang.String`, `Math`, `Integer`, `Double`), birkaç tekil oyun sınıfı (`net.minecraft.nbt.NBTTagCompound`, `net.minecraft.potion.PotionEffect`).
- Kapalı: geri kalan her şey. `net.minecraft.util.*`, `java.lang.System`, `java.nio.file.*` ve Mappet'in kendi sınıflarının çoğu da buna girer.

Tam liste: [sınıf filtresi](../../yenilikler/script/sandbox-5.md). Kapalı sınıfta `Java.type` hata fırlatır ve sunucu günlüğüne `[Mappet-Guard] BLOCKED Java.type: <sınıf>` satırı düşer. `amasyalilokasyon.js` konumları dosyaya yazmak için `java.nio.file.Files` kullanır ve bu yüzden süzgeç açıkken çalışmaz. Dosya gereken işlerin API karşılıkları var: veri için [state](../veri-saklama/state-temelleri.md) ve [JSON kayıt](../veri-saklama/json-kayit.md), yapılar için [şematik](../veri-saklama/dosya-ve-sematik.md).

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
