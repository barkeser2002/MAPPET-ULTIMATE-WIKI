# athenarpmerkezi2.js — ticketAct() (satır 636)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](ticketAct.md) · [sonraki](ticketAct-3.md)

```javascript
            if (t.as) notify(c, t.as, ref + name + " yan\u0131t yazd\u0131: " + clip(text, 60), t.id);
            else alertDept(c, TYPES[t.ty].dept, ref + "talebine yan\u0131t geldi (" + name + ")");
        }
        else
        {
            return fail("Yan\u0131t yazma yetkin yok.");
        }

        msg = "Yan\u0131t\u0131n g\u00f6nderildi.";
    }
    else if (act === "note")
    {
        if (!handler) return fail("Dahili not yazma yetkin yok.");
        if (text.length < 2) return fail("Not \u00e7ok k\u0131sa.");

        addMsg(t, name, "int", text, role);
        msg = "Dahili not eklendi (oyuncu g\u00f6rmez).";
    }
    else if (act === "claim")
    {
        if (!handler) return fail("Bu talebi \u00fcstlenme yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");
        if (t.as && lower(t.as) !== lower(name) && !isAdminOf(st, name)) return fail("Talebi zaten " + t.as + " \u00fcstlendi.");

        t.as = name;

        if (t.st === "open") t.st = "prog";

        addMsg(t, "Sistem", "sys", name + " talebi \u00fcstlendi.");
        notify(c, t.by, ref + name + " talebini \u00fcstlendi.", t.id);
        msg = "Talebi \u00fcstlendin.";
    }
    else if (act === "assign")
    {
        if (!handler) return fail("Devretme yetkin yok.");
        if (closed) return fail("Talep kapal\u0131.");

        var to = lower(arg.to || "");
        var staff = deptStaff(st, TYPES[t.ty].dept);

        if (to === "" || staff.indexOf(to) < 0) return fail("Devredilecek ki\u015fi bu departmanda de\u011fil.");

        var shown = displayOf(c, to);

        t.as = shown;

        if (t.st === "open") t.st = "prog";
```
