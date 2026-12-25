# IMappetTrigger.update

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger update(String key, Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Adımın yalnız yazdığın alanlarını değiştirir, ötekiler kalır. Alanlar, adımı ekleyen yöntemdekiyle aynıdır.

Bu `key` yoksa hata verir. Adımın türü ve `key` adı değişmez; başka tür gerekiyorsa aynı `key` ile yeniden ekle.

## Örnek

```javascript
function main(c)
{
    var giris = c.getServer().getSettings().getTrigger("player_login");

    giris.addCommand({key: "ipucu", command: "/tell @s Menü için M tuşuna bas"});
    giris.update("ipucu", {frequency: 3}); // komut aynı kalır
}
```
