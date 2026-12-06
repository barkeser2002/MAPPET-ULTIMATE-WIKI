# codemanbilgisayar.js — tbDeger() (satır 4078)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// textbox <-> durum
function tbDeger(st, id) {
    switch (id) {
        case "tb_para": return st.para;
        case "tb_rara": return st.rara;
        case "tb_dara": return st.dara;
        case "tb_kime": return st.yaz ? st.yaz.kime : "";
        case "tb_konu": return st.yaz ? st.yaz.konu : "";
        case "tb_mesaj": return st.yaz ? st.yaz.icerik : "";
        case "tb_dosya": return st.dtaslak ? st.dtaslak.icerik : "";
        case "tb_baslik": return st.baslik;
        case "tb_modal": return st.modal ? str(st.modal.ad) : "";
        case "tb_imza": return st.imzaT;
        case "tb_oto": return st.otoT;
        case "tb_hb": return st.hyaz ? st.hyaz.baslik : "";
        case "tb_hd": return st.hyaz ? st.hyaz.detay : "";
    }
    return "";
}
```
