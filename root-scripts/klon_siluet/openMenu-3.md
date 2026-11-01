# klon_siluet.js — openMenu() (satır 172)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](openMenu-2.md)

```javascript
            var mc = ui.morph(m, true).id("pick").rx(0.5, left + W + 14).y(96).wh(90, 150);
            try { mc.rotation(-4, 0); } catch (e2) {}
            try { mc.distance(38); }   catch (e3) {}
            try { mc.tooltip("§f§lSiluet kiligi\n§7Tikla -> morph secici acilir.\n§8Secmezsen kendi morphun kullanilir."); } catch (e4) {}
        }
    }
    catch (e) {}

    ui.label(kilikLabel(st)).id("kilik")
        .rx(0.5, left + W + 14).y(250).wh(90, 12).anchorX(0).labelAnchor(0, 0.5).color(0xffffff);

    ui.button("§7Kendi kiligim").id("sifirla")
        .rx(0.5, left + W + 14).y(266).wh(90, 20).anchorX(0).background(0x24242a)
        .tooltip("§f§lKendi kiligim\n§7Secili morphu birakir, tekrar senin\n§7o anki morphunu kullanir.");

    ui.icon("close").id("close").rx(1, -30).y(8).wh(20, 20);

    p.openUI(ui);
}
```
