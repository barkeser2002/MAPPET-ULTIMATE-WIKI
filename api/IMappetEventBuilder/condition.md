# IMappetEventBuilder.condition

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder condition(String expression)
IMappetEventBuilder condition(String expression, IMappetEventBuilder then)
IMappetEventBuilder condition(String expression, IMappetEventBuilder then, IMappetEventBuilder otherwise)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İfadeye göre devam eder ya da kol seçer.

- Yalnız ifade: doğru değilse event burada durur
- İfade ve kollar: doğruysa `then`, değilse `otherwise` çalışır; sonraki adımlar iki durumda da çalışır
- Kollar ayrı `mappet.createEventBuilder()` sonuçlarıdır; ikisi birden boş olamaz
- Oyuncunun state'i `state("ad", subject)`, sunucununki `state("ad")` diye okunur. Koşulda `"@s"` çalışmaz

## Örnek

```javascript
function main(c)
{
    c.getServer().getEvents().set("seviye_odulu", mappet.createEventBuilder()
        .condition("state(\"seviye\", subject) >= 5",
            mappet.createEventBuilder().command("/give @s minecraft:diamond"),
            mappet.createEventBuilder().command("/tell @s Seviyen yetmiyor"))
        .command("/tell @s Bu satır iki durumda da çalışır"));
}
```
