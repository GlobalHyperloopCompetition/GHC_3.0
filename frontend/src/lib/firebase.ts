// The Firebase client lives at the repository root because the Express server
// (server/) shares it. Frontend code imports it through this module.
export { app, db, storage } from "../../../firebase/config";
