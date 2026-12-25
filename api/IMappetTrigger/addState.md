# IMappetTrigger.addState

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addState(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

State değiştiren adım ekler.

- `state` (zorunlu): state'in adı
- `value`: sayı ya da metin; yalnız `mode: "remove"` ile yazılmayabilir
- `mode`: `"set"` (varsayılan), `"add"` ya da `"remove"`. `add` yalnız sayıyla çalışır
- `target`: `"global"` (varsayılan, sunucu state'i), `"subject"`, `"object"`, `"player"`, `"npc"` ya da `"@p[r=10]"` gibi bir seçici

## Örnek

```javascript
function main(c)
{
    c.getServer().getSettings().getTrigger("player_death").addState({
        key: "olum",
        state: "olum",
        mode: "add",
        value: 1,
        target: "subject"
    });
}
```
