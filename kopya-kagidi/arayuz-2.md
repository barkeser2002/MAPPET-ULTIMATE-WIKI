# Kopya kâğıdı: Arayüz

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](arayuz.md)

## Yerleşim

| Çağrı | Anlamı |
| --- | --- |
| `.xy(10, 20)`, `.wh(120, 20)` | Piksel olarak konum ve boyut. |
| `.rxy(0.5, 0.5)`, `.rwh(1, 1)` | Üst bileşene oranla, 0 ile 1 arası. |
| `.rx(0.5, -60)`, `.ry(1, -30)` | Oran ve piksel kaydırma birlikte. |
| `.anchor(0.5, 0.5)` | Bileşenin hangi noktası konuma otursun: 0.5 ortası. |
| `.tooltip("...")` | Üstüne gelince çıkan açıklama. |
| `.visible(false)`, `.enabled(false)` | Gizler; görünür ama tıklanmaz yapar. |
| `ui.column(4, 10)`, `ui.row(4)`, `ui.grid(4)` | İçindekileri dizen kutu; yeni kurucu döndürür. |
| `ui.getCurrent()` | Kutunun kendisi; konumu ve boyutu ona verilir. |

Renkler: [renk kodları](renk-kodlari.md). Tuş kodları: [tuş atama](../rehberler/grafik/tus-atama.md).

## Handler iskeleti

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var data = ctx.getData();

    if (son === "kaydet") p.send("§aYazdığın: " + data.getString("ad"));
}
```

Handler her etkileşimde çağrılır, yalnızca butonda değil: yazı kutusuna her harf yazıldığında da ([hata avı H8](../calismalar/hata-avi/her-tusta-handler.md)).

## Açık menüyü değiştirme

| Çağrı | İş |
| --- | --- |
| `ctx.get("id")` | Bileşeni verir; yoksa `null`. |
| `ctx.get("id").label("Yeni yazı")` | Yazısını değiştirir (etiket, buton, toggle). |
| `ctx.sendToPlayer()` | Değişiklikleri yollar. Handler dışında, örneğin döngüde değiştirdiysen çağır. |
| `ctx.getHotkey()` | `keybind` ile atanan tuşun eylem adı. |
| `ctx.getContext()` | Sağ tık menüsünden seçilen eylem. |

Kendini yenileyen menü: [çalışma İ3](../calismalar/ileri/canli-menu.md).
