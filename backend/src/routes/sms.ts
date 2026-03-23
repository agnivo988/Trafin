import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { parseSMSMessage } from "../utils/sms.js";

const router = Router();

router.use(requireAuth);

router.post(
  "/parse",
  validate(
    z.object({
      message: z.string().min(6)
    })
  ),
  async (request, response) => {
    const parsed = parseSMSMessage(request.body.message);

    if (!parsed) {
      return response.status(422).json({ message: "Unable to parse the SMS." });
    }

    return response.json(parsed);
  }
);

export default router;
