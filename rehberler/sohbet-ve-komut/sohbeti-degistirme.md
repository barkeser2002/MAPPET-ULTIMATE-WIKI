# Rehber: Sohbeti değiştirme: yakın sohbet, stil, dinleme

[← Sohbet ve komutlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sohbeti-degistirme-2.md)

Sohbet mesajının kendisini biçimlendirmenin yolu: özgün mesajı iptal et, yerine kendi biçimini istediğin oyunculara gönder.

Yakın sohbet (yalnızca 30 blok içindekiler duyar):

```javascript
var MENZIL = 30;

function main(c)
{
    var p = c.getSubject();
    var msg = String(c.getValue("message") || "");

    if (msg === "" || msg.charAt(0) === ".") return;      // komutlara karışma

    c.cancel();

    var pp = p.getPosition();
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.length; i++)
    {
        var o = liste[i];

        if (o.getDimension() !== p.getDimension()) continue;

        var d = o.getPosition().subtract(pp).length();

        if (d <= MENZIL) o.send("§7" + p.getName() + ": §f" + msg);
    }
}
```

Özgün metni gizleyen tek şey `c.cancel()` çağrısıdır. `YaziStiliByPolat.js` ayrıca `c.setValue("message", "")` yazar, ama bu sohbeti etkilemez: Mappet değeri scripte kopyalar, geri okumaz. Yalnızca aynı tetikleyicide sonra çalışan blokların göreceği değeri değiştirir.

Stil seçimi oyuncuya özeldir ve state'te tutulur. Script iki stil sunar: biri mesajı sade beyaz sohbet satırı olarak dağıtır, diğeri yakındakilerin ekranının ortasında başlık olarak gösterir:

```javascript
function jsonKacis(t)
{
    return String(t).replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/[\r\n]+/g, " ");
}

function baslikGonder(c, oyuncu, msg)
{
    var ad = oyuncu.getName();

    c.executeCommand("/title " + ad + " times 5 50 15");
    c.executeCommand("/title " + ad + " subtitle {\"text\":\"\"}");
    c.executeCommand("/title " + ad + " title {\"text\":\"" + jsonKacis(msg) + "\",\"color\":\"dark_red\"}");
}
```
