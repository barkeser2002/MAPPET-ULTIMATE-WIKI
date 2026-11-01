# klon_siluet.js — menuHandler() (satır 289)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](menuHandler.md) · [sonraki](menuHandler-3.md)

```javascript
            setOpt(st, "ghost", pr.ghost);
            setOpt(st, "life",  pr.life);
            setOpt(st, "alpha", pr.alpha);
            setOpt(st, "min",   pr.min);
            st.setNumber(ST_PART, pr.part);
            st.setNumber(ST_MODE, pr.mode);
            refreshAll(ctx, st);
            click(p, 1.9);
        }
        return;
    }

    // --- Sayisal - / + ---
    if (last.indexOf("dec_") === 0 || last.indexOf("inc_") === 0)
    {
        var dir = last.indexOf("inc_") === 0 ? 1 : -1;
        var opt = findOpt(last.substring(4));
        if (opt)
        {
            setOpt(st, opt.id, getOpt(st, opt) + dir * opt.step);

            var lbl = ctx.get("v_" + opt.id);
            if (lbl) lbl.label(optLabel(st, opt));
            push(ctx);
            click(p, dir > 0 ? 1.8 : 1.2);
        }
        return;
    }

    // --- Tetik modu ---
    if (last === "mode")
    {
        st.setNumber(ST_MODE, (modeIdx(st) + 1) % MODES.length);

        var mb = ctx.get("mode");
        if (mb) { mb.label(modeLabel(st)); mb.tooltip(modeTip(st)); }
        push(ctx);
        click(p, 1.6);
        return;
    }

    // --- Ac/kapa secenekleri ---
    if (last.indexOf("flag_") === 0)
    {
        var fl = findFlag(last.substring(5));
        if (fl)
        {
            var nv = st.getNumber(fl.st) === 1 ? 0 : 1;
            st.setNumber(fl.st, nv);

            var fb = ctx.get(last);
            if (fb) { fb.label(flagLabel(fl, nv === 1)); fb.background(nv === 1 ? 0x1f6e3a : 0x24242a); }
            push(ctx);
            click(p, nv === 1 ? 1.8 : 1.1);
        }
        return;
    }

    // --- Partikul dongusu ---
```
