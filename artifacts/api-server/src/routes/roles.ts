import { Router } from "express";
import { db } from "@workspace/db";
import { rolesTable } from "@workspace/db";

const router = Router();

router.get("/", async (_req, res) => {
  const roles = await db.select().from(rolesTable).orderBy(rolesTable.level);
  const enriched = roles.map((r) => ({
    ...r,
    permissions: JSON.parse(r.permissions as string ?? "[]"),
  }));
  return res.json({ roles: enriched });
});

export default router;
