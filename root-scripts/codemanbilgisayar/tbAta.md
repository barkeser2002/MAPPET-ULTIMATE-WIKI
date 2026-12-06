# codemanbilgisayar.js — tbAta() (satır 4096)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function tbAta(st, id, v) {
    v = str(v);
    switch (id) {
        case "tb_para": st.para = v; break;
        case "tb_rara": st.rara = v; break;
        case "tb_dara": st.dara = v; break;
        case "tb_kime": if (st.yaz) st.yaz.kime = v; break;
        case "tb_konu": if (st.yaz) st.yaz.konu = v; break;
        case "tb_mesaj": if (st.yaz) st.yaz.icerik = v.substring(0, CONFIG.maxGovde + 500); break;
        case "tb_dosya": if (st.dtaslak) st.dtaslak.icerik = v.substring(0, 20000); break;
        case "tb_baslik": st.baslik = v; break;
        case "tb_modal": if (st.modal) st.modal.ad = v; break;
        case "tb_imza": st.imzaT = v.substring(0, 300); break;
        case "tb_oto": st.otoT = v.substring(0, 500); break;
        case "tb_hb": if (st.hyaz) st.hyaz.baslik = v; break;
        case "tb_hd": if (st.hyaz) st.hyaz.detay = v.substring(0, 3000); break;
    }
}
```
