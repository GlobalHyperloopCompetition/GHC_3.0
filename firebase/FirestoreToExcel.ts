import { collection, getDocs } from "firebase/firestore";
import { db } from "./config";

const exportDataToExcel = async (): Promise<void> => {
  try {
    const dataCollection = collection(db, "users");
    const snapshot = await getDocs(dataCollection);
    const data = snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    }));

    console.log(data);
  } catch (error) {
    console.error("Error exporting data to Excel: ", error);
  }
};

export { exportDataToExcel };
