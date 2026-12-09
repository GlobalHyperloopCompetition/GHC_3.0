import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { OAuth2Client } from "google-auth-library";
import {
  collection,
  getDocs,
  query,
  where,
  addDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import {
  clearSession,
  googleClient,
  setSession,
  sessionCookieOptions,
  type SessionUser,
} from "./auth";
import {
  contact,
  fileSubmission,
  getAllUsers,
  getUser,
  register,
  registrations,
  session,
  subscribe,
} from "./routes";

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(
  cors({
    origin: process.env.WEB_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));

app.get("/healthz", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/auth/session", session);

app.get("/api/auth/signin/google", (req, res) => {
  const client = googleClient();
  const callbackUrl =
    process.env.GOOGLE_CALLBACK_URL ||
    `http://127.0.0.1:${port}/api/auth/callback/google`;
  const url = client.generateAuthUrl({
    access_type: "offline",
    scope: ["openid", "email", "profile"],
    redirect_uri: callbackUrl,
  });
  res.redirect(url);
});

app.get("/api/auth/callback/google", async (req, res) => {
  const code = typeof req.query.code === "string" ? req.query.code : "";
  if (!code) {
    res.status(400).json({ success: false, message: "Missing authorization code." });
    return;
  }

  try {
    const client = googleClient();
    const callbackUrl =
      process.env.GOOGLE_CALLBACK_URL ||
      `http://127.0.0.1:${port}/api/auth/callback/google`;
    const { tokens } = await client.getToken({
      code,
      redirect_uri: callbackUrl,
    });
    if (!tokens.id_token) {
      res.status(401).json({ success: false, message: "Google login failed." });
      return;
    }

    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_ID,
    });
    const payload = ticket.getPayload();
    if (!payload?.email) {
      res.status(401).json({ success: false, message: "Google login failed." });
      return;
    }

    const users = collection(db, "users");
    const existing = await getDocs(query(users, where("email", "==", payload.email)));
    if (existing.empty) {
      await addDoc(users, {
        name: payload.name || "",
        email: payload.email,
        profilePictureUrl: payload.picture || "",
        uid: payload.sub,
        emailVerified: payload.email_verified || false,
      });
    }

    const user: SessionUser = {
      email: payload.email,
      name: payload.name || "",
      picture: payload.picture || "",
      uid: payload.sub,
    };
    setSession(res, user);
    res.redirect(process.env.WEB_ORIGIN || "http://localhost:5173/");
  } catch (error) {
    console.error(error);
    res.status(401).json({ success: false, message: "Google login failed." });
  }
});

app.post("/api/auth/signout", (req, res) => {
  clearSession(res);
  res.json({ success: true });
});

app.post("/api/contact", contact);
app.post("/api/subscription", subscribe);
app.post("/api/register", register);
app.get("/api/register", registrations);
app.post("/api/filesubmission", fileSubmission);
app.get("/api/user/getAll", getAllUsers);
app.get("/api/user/:email", getUser);

app.listen(port, "127.0.0.1", () => {
  console.log(`Node API listening on http://127.0.0.1:${port}`);
});
