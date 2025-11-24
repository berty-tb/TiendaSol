import { Router } from "express";

export const configureCheckoutRouter = (checkoutController) => {
  const router = Router();

  router.post("/", checkoutController.createFromCart.bind(checkoutController));

  return router;
};