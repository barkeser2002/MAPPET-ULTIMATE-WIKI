# HologramByPolat.js — ayarHandler() (satır 288)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayarHandler(c)
{
    var oyuncu = c.getSubject();
    var uiContext = oyuncu.getUIContext();
    var son = uiContext.getLast();
    var data = uiContext.getData();

    if (son === "kapat")
    {
        oyuncu.closeUI();

        return;
    }

    if (son === "varsayilan")
    {
        var st = oyuncu.getStates();

        st.reset(K_SURE);
        st.reset(K_Y);
        st.reset(K_ILERI);
        st.reset(K_MENZIL);
        st.reset(K_SADECE);
        st.reset(K_SKIN);
        st.reset(K_KAFA);
        st.reset(K_GM3);

        // Ekranı varsayılan değerlerle yeniden aç
        ayarEkraniAc(c, oyuncu);

        return;
    }

    if (son !== "kaydet" && son !== "olustur") return;

    var yeni = ekrandanOku(data, ayarOku(oyuncu));

    ayarYaz(oyuncu, yeni);

    if (son === "olustur")
    {
        oyuncu.closeUI();
        hologramOlustur(c, oyuncu, yeni);

        return;
    }

    durumYaz(uiContext, "§a● Ayarlar kaydedildi!", 0x55ff55);
}
```
