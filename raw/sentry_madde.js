function main(c)
{
    var p = c.getSubject();

    if (!p.isPlayer())
    {
        return;
    }

    var w = p.getWorld();
    var s = p.getStates();
    var pos = p.getPosition();

    /* Bakış ışını: göz hizasından ileri doğru */
    var ex = pos.x;
    var ey = pos.y + 1.62;
    var ez = pos.z;
    var yaw = p.getYaw() * Math.PI / 180;
    var pitch = p.getPitch() * Math.PI / 180;
    var dx = -Math.sin(yaw) * Math.cos(pitch);
    var dy = -Math.sin(pitch);
    var dz = Math.cos(yaw) * Math.cos(pitch);

    var hit = null;
    var last = null;

    for (var i = 1; i <= 120; i++)
    {
        var d = i * 0.25;
        var x = Math.floor(ex + dx * d);
        var y = Math.floor(ey + dy * d);
        var z = Math.floor(ez + dz * d);
        var b = w.getBlock(x, y, z);

        if (!b.isAir())
        {
            hit = {x: x, y: y, z: z, b: b};
            break;
        }

        last = {x: x, y: y, z: z};
    }

    if (s.getNumber("sentry_hold") == 0)
    {
        /* TUT: baktığın bloğu al */
        if (hit == null)
        {
            return;
        }

        var id = hit.b.getBlockId();

        if (id == "minecraft:bedrock")
        {
            return;
        }

        s.setString("sentry_id", id);
        s.setNumber("sentry_meta", hit.b.getMeta());
        s.setNumber("sentry_hold", 1);
        w.removeBlock(hit.x, hit.y, hit.z);
    }
    else
    {
        /* BIRAK: baktığın yere koy (hiçbir şeye bakmıyorsan 6 blok ileri) */
        var tx, ty, tz;

        if (last != null && hit != null)
        {
            tx = last.x; ty = last.y; tz = last.z;
        }
        else
        {
            tx = Math.floor(ex + dx * 6);
            ty = Math.floor(ey + dy * 6);
            tz = Math.floor(ez + dz * 6);
        }

        var st = mappet.createBlockState(s.getString("sentry_id"), s.getNumber("sentry_meta"));
        w.setBlock(st, tx, ty, tz);
        s.setNumber("sentry_hold", 0);
    }
}