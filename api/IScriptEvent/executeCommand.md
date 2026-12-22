# IScriptEvent.executeCommand

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int executeCommand(String command)
```

Komutu olayın bağlamında çalıştırır ve başarılı olan komut sayısını döndürür: 0 hata, 1 başarı, 2 ve üstü seçiciyle birden çok hedef.

Komut sunucu yetkisiyle çalışır; oyuncunun yazdığı metni denetlemeden komuta ekleme.

Yeni sürümde `op`, `deop`, `ban`, `pardon`, `whitelist`, `stop`, `reload` gibi yönetim komutları scriptten çalıştırılamaz (`execute` içinde de); sonuç 0 olur.

## Örnek

```javascript
function main(c)
{
    var ad = c.getSubject().getName();
    var sonuc = c.executeCommand("/give " + ad + " minecraft:apple 3");

    if (sonuc < 1) c.getSubject().send("Komut çalışmadı.");
}
```

Ayrıca bak: [Sohbet ve komutlar](../../rehberler/sohbet-ve-komut/index.md)
