# IScriptPlayer.getCooldown

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getCooldown(int inventorySlot)
float getCooldown(IScriptItemStack item)
```

Eşyanın kalan beklemesini **oran** olarak döndürür: 1 yeni başladı, 0 hazır. Yuva numarası ya da eşya yığını verilebilir.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    if (p.getCooldown(p.getMainItem()) > 0)
    {
        p.sendActionBar("§cHenüz hazır değil");
        return;
    }

    p.setCooldown(p.getMainItem(), 100); // 5 saniye
    p.send("Yetenek kullanıldı!");
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
