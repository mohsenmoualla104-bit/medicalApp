// import { databases, ID } from "./appwrite";

// // حط IDs تبع قاعدة البيانات والـ Collection
// const DATABASE_ID = "690f0ef7000b734eb73b";
// const COLLECTION_ID = "messages";

// // حط هون ID الطبيب الثابت يلي أنشأته من Dashboard
// export const DOCTOR_ID = "690ffeb100369e6ede52";

// // إرسال رسالة من المريض للطبيب
// export async function sendMessageFromPatient(patientId, messageText) {
//   try {
//     await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
//       sender_id: patientId,
//       receiver_id: DOCTOR_ID,
//       message: messageText,
//       is_from_doctor: false,
//     });
//     console.log("Message sent successfully!");
//   } catch (error) {
//     console.error("Error sending message:", error.message);
//     throw error;
//   }
// }

// // إرسال رد من الطبيب للمريض
// export async function sendMessageFromDoctor(doctorId, patientId, messageText) {
//   try {
//     await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
//       sender_id: doctorId,
//       receiver_id: patientId,
//       message: messageText,
//       is_from_doctor: true,
//     });
//     console.log("Reply sent successfully!");
//   } catch (error) {
//     console.error("Error sending reply:", error.message);
//     throw error;
//   }
// }

// // جلب الرسائل بين المريض والطبيب
// export async function getMessagesBetween(patientId, doctorId) {
//   try {
//     const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID);
//     const messages = result.documents.filter(
//       (msg) =>
//         (msg.sender_id === patientId && msg.receiver_id === doctorId) ||
//         (msg.sender_id === doctorId && msg.receiver_id === patientId)
//     );
//     return messages;
//   } catch (error) {
//     console.error("Error fetching messages:", error.message);
//     return [];
//   }
// }






import { databases, ID } from "./appwrite";

// حط IDs تبع قاعدة البيانات والـ Collection تبعك
const DATABASE_ID = "690f0ef7000b734eb73b";
const COLLECTION_ID = "messages";

// حط هون ID الطبيب الثابت يلي أنشأته من Dashboard
export const DOCTOR_ID = "690ffeb100369e6ede52";

// إرسال رسالة من المريض للطبيب
export async function sendMessageFromPatient(patientId, messageText) {
  try {
    const res = await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
      sender_id: patientId,
      receiver_id: DOCTOR_ID,
      message: messageText,
      is_from_doctor: false,
    });
    console.log("Message sent successfully:", res.$id);
    return res;
  } catch (error) {
    console.error("Error sending patient message:", error.message);
    throw error;
  }
}

// إرسال رد من الطبيب للمريض
export async function sendMessageFromDoctor(doctorId, patientId, messageText) {
  try {
    const res = await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
      sender_id: doctorId,
      receiver_id: patientId,
      message: messageText,
      is_from_doctor: true,
    });
    console.log("Doctor reply sent:", res.$id);
    return res;
  } catch (error) {
    console.error("Error sending doctor reply:", error.message);
    throw error;
  }
}

// جلب الرسائل بين مريض وطبيب
export async function getMessagesBetween(patientId, doctorId) {
  try {
    const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID);
    const messages = result.documents.filter(
      (msg) =>
        (msg.sender_id === patientId && msg.receiver_id === doctorId) ||
        (msg.sender_id === doctorId && msg.receiver_id === patientId)
    );
    console.log("Messages loaded:", messages.length);
    return messages.sort((a, b) => new Date(a.$createdAt) - new Date(b.$createdAt));
  } catch (error) {
    console.error("Error fetching messages:", error.message);
    return [];
  }
}