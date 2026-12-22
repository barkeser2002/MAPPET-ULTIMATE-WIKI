# IScriptPlayer.sendRaw

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void sendRaw(INBT message)
```

JSON metin bileşeniyle mesaj gönderir (`/tellraw` gibi): tıklanabilir ve üzerine gelince açıklama gösteren yazılar yapılır. Parametre NBT nesnesidir.

## Örnek

```javascript
function main(c)
{
    var mesaj = mappet.createCompound('{text:"[Eve dön]",color:"green",clickEvent:{action:"run_command",value:"/spawn"},hoverEvent:{action:"show_text",value:"Tıkla"}}');

    c.getSubject().sendRaw(mesaj);
}
```

Ayrıca bak: [INBT](../INBT/index.md)
