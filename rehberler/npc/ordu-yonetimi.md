# Rehber: Ordu yönetimi: birliği kaydetme ve emir verme

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ordu-yonetimi-2.md)

Bir oyuncuya bağlı NPC birliği yönetmenin temeli kayıttır: birlik, oyuncunun state'inde tek bir JSON nesnesi olarak durur.

```javascript
var ANAHTAR = "birlik";

function birlikOku(p)
{
    var ham = String(p.getStates().getString(ANAHTAR));

    if (ham) return JSON.parse(ham);

    return { units: [], mode: "follow", dim: 0, anchor: null, target: "" };
}

function birlikYaz(p, veri)
{
    p.getStates().setString(ANAHTAR, JSON.stringify(veri));
}
```

`units` her asker için kimlik tutar (`{ id: "..." }`), `mode` emir kipidir (takip, bekle, saldır), `target` saldırılacak varlığın kimliği, `anchor` beklenecek nokta, `dim` birliğin bulunduğu boyuttur.

Diziliş: askerler sahibin arkasında ikişerli sıralanır. Konum, sahibin yönüne göre döndürülür:

```javascript
function dizilis(p, yaw, sira)
{
    var yan = sira % 2 === 0 ? -0.9 : 0.9;
    var arka = -2.2 - Math.floor(sira / 2) * 1.6;

    return {
        x: p.x + Math.cos(yaw) * yan - Math.sin(yaw) * arka,
        y: p.y,
        z: p.z + Math.sin(yaw) * yan + Math.cos(yaw) * arka
    };
}
```

Çağırma sırasında her diziliş noktası için güvenli zemin aranır; dört asker için dört nokta bulunamazsa hiçbiri çağrılmaz ve oyuncuya "arkanda düz ve boş yer bırak" denir, bkz. [NPC çağırma](npc-cagirma.md).

Tek döngü: bütün birliği sahibi başına bir döngü yönetir. Döngü her turda kaydı okur, her askeri kimliğinden bulur, bulunamayanı listeden düşer ve kipe göre davranır.
