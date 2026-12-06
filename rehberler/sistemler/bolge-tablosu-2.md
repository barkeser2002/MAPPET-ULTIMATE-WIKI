# Rehber: Bölge tablosu: tek tıklama alanıyla bütün panel

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](bolge-tablosu.md) · [sonraki](bolge-tablosu-3.md)

Katman sırası tıklama önceliğini belirler. Üst katman (açılır pencere) açıksa yalnızca onun bölgeleri aranır; böylece pencerenin arkasındaki düğmeler tıklanamaz.

Boş alanı yutma ve dışarı tıklayınca kapatma: üst katman çizilirken üç sıra bölge kaydedilir. Arama sondan başladığı için en son kaydedilen kazanır.

```javascript
A.hits.push([0, 0, W, H, "ovl_kapat"]);      // en altta: pencerenin dışı kapatır
A.hits.push([px, py, pw, ph, "yok"]);        // pencere gövdesi tıklamayı yutar
dugme(A, px + 10, py + 30, 60, 16, "Tamam", "modal_ok");   // en üstte düğmeler
```

`"yok"` bulunan ama hiçbir şey yapmayan eylemdir; pencerenin içindeki boş yere tıklamak pencereyi kapatmaz.

Sağ tık: tıklama verisinin beşinci değeri fare düğmesidir (0 sol, 1 sağ). Script sağ tıkta, tıklanan yerde açılır menü gösterir; üst katman açıkken sağ tık onu kapatır.

Ekran boyutunu ölçme: tıklama verisi hem piksel konumunu hem ekrana oranını verir. İkisini bölünce ekranın boyutu çıkar ve panel ona göre boyutlandırılabilir.

```javascript
var lx = liste.getFloat(0), ly = liste.getFloat(1);     // piksel
var fx = liste.getFloat(2), fy = liste.getFloat(3);     // 0 ile 1 arası oran

if (fx > 0.0005 && fy > 0.0005 && lx >= 2 && ly >= 2)
{
    var ekranW = Math.round(lx / fx), ekranH = Math.round(ly / fy);

    // panel ekrana sığmıyorsa küçük düzenle yeniden aç
}

// tıklama alanı bütün ekranı kaplıyor, panel (W x H) ortada duruyorsa panel içi konum
var px = Math.round(lx - (Math.floor(ekranW / 2) - Math.floor(W / 2)));
var py = Math.round(ly - (Math.floor(ekranH / 2) - Math.floor(H / 2)));
```
