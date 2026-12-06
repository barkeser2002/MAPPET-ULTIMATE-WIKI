# Rehber: İsim, kimlik ve seçiciyle bulma

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](secici-ile-bulma-2.md)

Bakış ve yarıçap dışında, varlığa doğrudan ulaşmanın üç yolu var ([IScriptServer](../../api/IScriptServer/index.md)).

İsimle oyuncu:

```javascript
var hedef = c.getServer().getPlayer("Steve");   // çevrimiçi değilse null

if (!hedef) { p.send("§cSteve çevrimdışı."); return; }
```

Çevrimiçi mi diye yalnızca sormak için `c.getServer().isOnline(ad)`.

Kimlikle (UUID) herhangi bir varlık:

```javascript
var id = String(npc.getUniqueId());       // oluştururken sakla

// sonra
var e = c.getServer().getEntity(id);      // yüklü değilse ya da öldüyse null
```

NPC ordusu yöneten scriptler ([`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md)) askerlerin kimliklerini JSON listesinde tutar ve her turda `getEntity` ile bulur; bulunamayan kimlik listeden düşer, bkz. [ordu yönetimi](../npc/ordu-yonetimi.md).

Hedef seçiciyle:

```javascript
var SECIM = "@e[tag=mp_sandik]";
var liste = c.getServer().getEntities(SECIM);

if (liste.size() > 0)
{
    var pos = liste.get(0).getPosition();
    // ...
}

for (var i = 0; i < liste.size(); i++) liste.get(i).remove();
```

`sandikbypolat.js` düşen sandığı `/summon` komutuyla ve `Tags:["mp_sandik"]` etiketiyle oluşturur, sonra her 4 tick'te seçiciyle bulup konumunu izler. Etiket, komutla oluşturulan varlığı scriptin tanıması için en kolay yoldur.

Seçici vanilya sözdizimini kullanır: `@a[r=30]`, `@e[type=zombie,r=10]`, `@e[name=Muhafız]`, `@a[x=10,y=64,z=10,r=50,name=!Ali]`.

Hangisi ne zaman:

- Sabit bir oyuncuya bağlı güçlerde (`deicideye.js` kaynağı isimle bulur) `getPlayer`.
- Scriptin kendi oluşturduğu varlıkları sonradan bulmak için kimlik ya da etiket.
