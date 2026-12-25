# IMappetFunctionBuilder.pure

[← IMappetFunctionBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetFunctionBuilder pure(boolean pure)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Fonksiyonu yalnız hesap yapan fonksiyon olarak işaretler. Paneldeki “Saf fonksiyon” ayarıdır.

Bir işarettir, fonksiyonun çalışmasını değiştirmez. Komut çalıştıran, state değiştiren ya da dünyaya dokunan fonksiyonda kullanma.

## Örnek

```javascript
function main(c)
{
    c.getServer().getFunctions().set("kare", mappet.createFunctionBuilder()
        .inputs("sayi")
        .pure(true)
        .returnValue("sayi * sayi"));
}
```
