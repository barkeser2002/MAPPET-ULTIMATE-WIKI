# Rehber: Ordu yönetimi: birliği kaydetme ve emir verme

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ordu-yonetimi-2.md)

```javascript
function emirUygula(server, sahip, npc, veri, sira)
{
    if (veri.mode === "attack")
    {
        var hedef = server.getEntity(veri.target);

        if (hedef && hedef.getHp() > 0) { npc.setTarget(hedef); return; }

        veri.mode = "follow";                 // hedef öldü: takibe dön
        veri.target = "";
    }

    if (veri.mode === "hold") { yuru(npc, veri.anchor, 1.0); return; }

    var yaw = sahip.getYaw() * Math.PI / 180;

    yuru(npc, dizilis(sahip.getPosition(), yaw, sira), 1.2);
}
```

`yuru` işlevi [NPC davranışı](npc-davranis.md) sayfasında. Hedef gösterme, sahibin baktığı varlığı alır ([bakılan varlık](../hedefleme/bakilan-varlik.md)) ve kimliğini kayda yazar; emir kipi "saldır" olur.

Emirler bir menüden ya da tuşla verilir. Menü yalnızca kaydı değiştirir (`veri.mode = "hold"`), döngü bir sonraki turda yeni emri uygular. Arayüz ile davranışı bu şekilde ayırmak ikisini de sade tutar, bkz. [panel iskeleti](../sistemler/panel-iskeleti.md).

Dikkat edilecekler:

- Sahip başka boyuta geçtiyse ya da öldüyse askerleri beklet; boyutlar arası yol bulma yoktur. Script sahibin boyutunu kayıttaki `dim` ile karşılaştırır.
- Yüklü olmayan bölgedeki asker `getEntity` ile bulunamaz ama ölmemiştir. Hemen listeden düşmek yerine birkaç tur bekleyebilirsin; script, son bilinen konumun yüklü olup olmadığına bakar.
- Dağıtma işlevi yaz: listedeki her kimliği bul, `remove()` çağır, kaydı boşalt.
- Büyük ordularda (`knullarmy.js`, 40 asker) döngü aralığını uzat ve her turda askerlerin yalnızca bir kısmını işle.

Kaynak scriptler: `npcherobrinewhitegoku.js`, `sessizbotgokuwhite.js`, `knullarmy.js`
