# Rehber: Koruma NPC'lerini sohbetten yönetme

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](koruma-komutlari-2.md)

Koruma düzeni iki scriptten oluşur: biri sürekli çalışıp korunan oyuncuya saldıranlara karşılık verir, diğeri sohbet komutlarıyla bu davranışı açıp kapatır. İkisi ortak bir bayrak üzerinden anlaşır.

Komut scripti (`player_chat` tetikleyicisi):

```javascript
var KORUMA_ADI = "Muhafız";       // koruma NPC'lerinin görünen adı
var YARICAP = 60;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var msg = String(c.getValue("message") || "").trim().toLowerCase();

    if (msg !== ".bırak" && msg !== ".birak" && msg !== ".koru") return;

    c.cancel();

    if (msg === ".koru")
    {
        mappet.set("koruma_aktif", true);
        p.send("§aKoruma modu açık.");
        return;
    }

    mappet.set("koruma_aktif", false);

    var liste = korumalar(c, p);

    for (var i = 0; i < liste.length; i++)
    {
        liste[i].setTarget(null);
        liste[i].clearEntityPatrols();
        liste[i].follow(p.getName());
    }

    p.send("§a" + liste.length + " koruma saldırıyı bıraktı ve seni takip ediyor.");
}
```

Yakındaki korumaları bulma: çevreyi tara, NPC olanları ve adı tutanları al.

```javascript
function korumalar(c, p)
{
    var pos = p.getPosition();
    var hepsi = c.getWorld().getEntities(pos.x, pos.y, pos.z, YARICAP);
    var sonuc = [];

    for (var i = 0; i < hepsi.length; i++)
    {
        var e = hepsi[i];

        if (e && e.isNpc() && e.getName() === KORUMA_ADI) sonuc.push(e);
    }

    return sonuc;
}
```

Ada göre seçmek basittir ama aynı adlı başka NPC'leri de yakalar. Daha sağlam yol şablon kimliğine bakmaktır (`e.getNpcId() === "muhafiz"`) ya da üretirken kimlikleri saklamaktır, bkz. [ordu yönetimi](ordu-yonetimi.md).
