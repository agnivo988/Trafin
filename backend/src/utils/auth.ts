import jwt from "jsonwebtoken";

import { env } from "../config.js";

export const signToken = (userId: string) =>
  jwt.sign({ sub: userId }, env.JWT_SECRET, {
    expiresIn: "7d"
  });
