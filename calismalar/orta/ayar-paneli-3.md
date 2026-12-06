# Çalışma O5: Ayar paneli

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ayar-paneli-2.md) · [sonraki](ayar-paneli-4.md)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;
    if (String(ctx.getLast()) !== "kaydet") return;

    var d = ctx.getData();
    var st = p.getStates();
    var renk = String(d.getString("renk"));

    st.setNumber("ayar_iz", d.getBoolean("iz") ? 1 : 0);
    st.setNumber("ayar_menzil", Math.max(2, Math.min(32, d.getInt("menzil"))));

    if (RENKLER.indexOf(renk) >= 0) st.setString("ayar_renk", renk);

    p.closeUI();
    p.sendActionBar("§aAyarlar kaydedildi.");
}
```

## Neden böyle

- Okuma tek yerde: `ayarOku`. Panel de, ayarı kullanan yetenek de aynı fonksiyonu çağırır; varsayılanlar iki ayrı yerde yazılıp birbirinden kaymaz.
- `openUI(ui, true)` bileşenlerin ilk değerlerini veriye baştan yazar. Oyuncu hiçbir şeye dokunmadan "Kaydet"e bassa da üç değer okunur. Bu olmadan dokunulmamış bileşenin değeri veride bulunmaz.
- `handler` her değişiklikte çağrılır ama yalnızca "kaydet" kimliğinde iş yapar. Kutuyu işaretleyip paneli ESC ile kapatan oyuncunun ayarı değişmez; beklenen de budur.
- Menzil sunucuda yeniden sınırlanıyor ve renk listeye karşı sınanıyor. `limit` yalnızca oyuncunun ekranındaki kutuyu sınırlar; gelen veriye güvenmek yerine yazmadan önce denetle.
- Liste, seçili satırın metnini verir. Metni saklamak sırayı saklamaktan sağlamdır: listeye yeni renk eklenince eski kayıtlar kaymaz.
