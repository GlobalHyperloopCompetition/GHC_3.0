import type { Request, Response } from "express";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { clearSession, readSessionToken, setSession } from "./auth";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function contact(req: Request, res: Response): Promise<void> {
  const body = req.body as Record<string, unknown>;
  if (
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string" ||
    !body.name.trim() ||
    !body.email.trim() ||
    !body.message.trim()
  ) {
    res.status(400).json({
      success: false,
      message: "Name, email, and message are required.",
    });
    return;
  }

  const form = new URLSearchParams({
    "entry.1272740819": body.name,
    "entry.1671601578": body.email,
    "entry.1973693697": body.message,
  });

  try {
    await fetch(
      "https://docs.google.com/forms/u/4/d/e/1FAIpQLSdA2w18RBe2lW7Xyxq1cdo8sk-oE_jlmR8YGlbKlyNtdqK_Iw/formResponse",
      {
        method: "POST",
        body: form,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      },
    );
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(502).json({
      success: false,
      message: "Failed to submit contact form.",
    });
  }
}

export async function subscribe(req: Request, res: Response): Promise<void> {
  if (!isRecord(req.body) || typeof req.body.email !== "string") {
    res.status(400).json({
      sucess: false,
      message: "A valid email is required.",
    });
    return;
  }

  try {
    const subscriptions = collection(db, "newsLettersubscription");
    const existing = await getDocs(
      query(subscriptions, where("email", "==", req.body.email)),
    );
    if (!existing.empty) {
      res.status(400).json({
        sucess: false,
        message: "Subscription already exists",
      });
      return;
    }
    await addDoc(subscriptions, { email: req.body.email });
    res.json({ sucess: true, message: "Subscription added successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      sucess: false,
      message: "Something went wrong",
    });
  }
}

export async function register(req: Request, res: Response): Promise<void> {
  if (!isRecord(req.body) || typeof req.body.email !== "string") {
    res.status(400).json({
      success: false,
      message: "Invalid registration data.",
    });
    return;
  }

  try {
    const users = collection(db, "users");
    const result = await getDocs(query(users, where("email", "==", req.body.email)));
    const existing = result.docs[0];
    const existingData = existing?.data();

    if (
      existingData?.email &&
      existingData.teamname &&
      existingData.homeUniversity
    ) {
      res.status(400).json({
        success: false,
        message: "Sign Up completed, to edit your details please login.",
      });
      return;
    }

    if (existing) {
      await setDoc(
        doc(db, "users", existing.id),
        {
          teamname: req.body.teamname,
          homeUniversity: req.body.homeUniversity,
          activemembers: req.body.activemembers,
          attendeventmembers: req.body.attendeventmembers,
          teamrepresentetive: req.body.teamrepresentetive,
          emailrepresentetive: req.body.emailrepresentetive,
          country: req.body.country,
          postalcode: req.body.postalcode,
          category: req.body.category,
          phone: req.body.phone,
          emailUpdates: req.body.emailUpdates,
        },
        { merge: true },
      );
      res.json({
        success: true,
        message: "User details updated successfully",
      });
      return;
    }

    res.status(404).json({ success: false, message: "User not found." });
  } catch (error) {
    console.warn(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function registrations(_req: Request, res: Response): Promise<void> {
  try {
    const snapshot = await getDocs(collection(db, "users"));
    res.json({
      success: true,
      data: snapshot.docs.map((item) => ({ id: item.id, ...item.data() })),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch registrations.",
    });
  }
}

export async function fileSubmission(
  req: Request,
  res: Response,
): Promise<void> {
  const body = req.body as Record<string, unknown>;
  if (!isRecord(body) || typeof body.email !== "string" || !isRecord(body.files)) {
    res.status(400).json({
      success: false,
      message: "Invalid submission data.",
    });
    return;
  }

  try {
    const users = collection(db, "users");
    const result = await getDocs(query(users, where("email", "==", body.email)));
    if (result.empty) {
      res.status(404).json({ success: false, message: "User not found." });
      return;
    }

    const user = result.docs[0].data() as {
      teamname: string;
      uid: string;
    };
    const data: Record<string, string> = {
      email: body.email,
      teamname: user.teamname,
      uid: user.uid,
      created_at: new Date().toISOString(),
    };
    const fields: Record<string, string> = {
      demonstrationFile: "demonstrationFile",
      design: "designfile",
      cdr: "cdr",
      pds: "pds",
      technology: "technology",
      network: "network",
      business: "business",
    };
    for (const [sourceField, firestoreField] of Object.entries(fields)) {
      const value = body.files[sourceField];
      if (typeof value === "string") {
        data[firestoreField] = value;
      }
    }

    await addDoc(collection(db, "submissions"), data);
    res.json({ success: true, message: "Files uploaded successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to save file URLs.",
    });
  }
}

export async function getAllUsers(_req: Request, res: Response): Promise<void> {
  try {
    const snapshot = await getDocs(collection(db, "users"));
    res.setHeader("Cache-Control", "no-store");
    res.json(
      snapshot.docs.map((item) => ({ id: item.id, ...item.data() })),
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function getUser(req: Request, res: Response): Promise<void> {
  const session = readSessionToken(req);
  const email = req.params.email;
  if (!session) {
    res.status(401).json({ success: false, message: "Unauthorized" });
    return;
  }
  if (!email || email !== session.email) {
    res.status(401).json({ success: false, message: "Unauthorized" });
    return;
  }

  try {
    const result = await getDocs(
      query(collection(db, "users"), where("email", "==", email)),
    );
    if (result.empty) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }
    res.json({
      success: true,
      team: { id: result.docs[0].id, ...result.docs[0].data() },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export function session(req: Request, res: Response): void {
  const user = readSessionToken(req);
  res.setHeader("Cache-Control", "no-store");
  res.json({ user });
}
