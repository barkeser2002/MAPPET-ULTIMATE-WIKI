# test.js — durumOku() (satır 1039)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](durumOku.md)

```javascript
        duvar: DUVARLAR[ayar.duvar],

        start: stNum(p, "pc_start", 0) === 1,
        bildirim: stNum(p, "pc_bildirim", 0) === 1,
        ctx: stNum(p, "pc_ctx", 0) === 1,
        ctxX: stNum(p, "pc_ctx_x", 0),
        ctxY: stNum(p, "pc_ctx_y", 0),

        modal: modal,
        modalTur: modalTur,
        modalId: stStr(p, "pc_modal_id", ""),
        modalAd: stStr(p, "pc_modal_ad", ""),

        mailTab: mailTab,
        mailSec: stStr(p, "pc_mail_sec", ""),
        mailSayfa: Math.max(0, Math.floor(stNum(p, "pc_mail_sayfa", 0))),
        mailKime: stStr(p, "pc_mail_kime", ""),
        mailKonu: stStr(p, "pc_mail_konu", ""),
        mailIcerik: stStr(p, "pc_mail_icerik", ""),

        fileFolder: fileFolder,
        fileSec: fileSec,
        fileSayfa: Math.max(0, Math.floor(stNum(p, "pc_file_sayfa", 0))),
        fileAra: stStr(p, "pc_file_ara", ""),
        fileTaslak: stStr(p, "pc_file_taslak", ""),
        fileTaslakId: stStr(p, "pc_file_taslak_id", ""),

        paintAlet: paintAlet,
        paintRenk: paintRenk,
        paintFirca: paintFirca,
        paintBas: stStr(p, "pc_paint_bas", ""),
        paintBaslik: stStr(p, "pc_paint_baslik", ""),

        galeriSec: stStr(p, "pc_galeri_sec", ""),
        galeriSayfa: Math.max(0, Math.floor(stNum(p, "pc_galeri_sayfa", 0))),

        newsKat: newsKat,
        newsSec: stStr(p, "pc_news_sec", ""),
        newsSayfa: Math.max(0, Math.floor(stNum(p, "pc_news_sayfa", 0))),

        ayarTab: ayarTab,
        mesaj: stStr(p, "pc_mesaj", ""),
        mesajTs: stNum(p, "pc_mesaj_ts", 0)
    };
    st.overlay = !!(st.start || st.bildirim || st.ctx || st.modal);
    return st;
}
```
