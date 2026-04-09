import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import sellersRouter from "./sellers";
import categoriesRouter from "./categories";
import ordersRouter from "./orders";
import servicesRouter from "./services";
import rolesRouter from "./roles";
import aiRouter from "./ai";
import marketplaceRouter from "./marketplace";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/products", productsRouter);
router.use("/sellers", sellersRouter);
router.use("/categories", categoriesRouter);
router.use("/orders", ordersRouter);
router.use("/services", servicesRouter);
router.use("/roles", rolesRouter);
router.use("/ai", aiRouter);
router.use("/marketplace", marketplaceRouter);

export default router;
