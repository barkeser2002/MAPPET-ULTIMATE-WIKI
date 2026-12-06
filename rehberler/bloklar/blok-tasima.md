# Rehber: Blok alma ve başka yere koyma

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](blok-tasima-2.md)

"Bloğu al, taşı, bırak" türü güçler iki çalıştırmadan oluşur: ilkinde blok kaydedilip silinir, ikincisinde bakılan yere konur. Arada ne tutulduğu oyuncunun state'indedir.

```javascript
function main(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var world = c.getWorld();
    var iz = p.rayTraceBlock(6);

    if (!iz || !iz.isBlock()) { p.sendActionBar("§7Bir bloğa bak"); return; }

    var v = iz.getBlock();

    if (!st.has("tasinan_id")) al(p, st, world, v);
    else birak(p, st, world, v);
}

function al(p, st, world, v)
{
    var b = world.getBlock(v.x, v.y, v.z);
    var id = String(b.getBlockId());

    if (id === "minecraft:bedrock" || world.hasTileEntity(v.x, v.y, v.z))
    {
        p.sendActionBar("§cBu blok taşınamaz");
        return;
    }

    st.setString("tasinan_id", id);
    st.setNumber("tasinan_meta", b.getMeta());
    world.setBlock(mappet.createBlockState("minecraft:air", 0), v.x, v.y, v.z);
}

function birak(p, st, world, v)
{
    var y = v.y + 1;                          // bakılan bloğun üstü

    if (!world.getBlock(v.x, y, v.z).isAir()) { p.sendActionBar("§cÜstü dolu"); return; }

    world.setBlock(mappet.createBlockState(st.getString("tasinan_id"), st.getNumber("tasinan_meta")), v.x, y, v.z);
    st.reset("tasinan_id");
    st.reset("tasinan_meta");
}
```

`iz.getBlock()` bakılan bloğun tam sayı konumunu verir. Yukarıdaki örnek bloğu hep üste koyar. `sentry_madde.js` daha doğal davranır: bakış doğrultusunda çeyrek blokluk adımlarla ilerler, bloğa girmeden önceki son boş noktayı hatırlar ve bloğu oraya koyar; hiçbir şeye bakılmıyorsa 6 blok ileriye bırakır. Adım adım ışın için bkz. [bakılan blok](../hedefleme/bakilan-blok.md).
