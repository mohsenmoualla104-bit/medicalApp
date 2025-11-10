// import { Client, Account, Avatars, ID, Databases } from 'react-native-appwrite';

// const client = new Client();
//   client
//   .setEndpoint('https://cloud.appwrite.io/v1')
//   .setProject('690e40a200168f948f99')   // Your Project ID
//   .setPlatform('medicalApp');   // Your package name / bundle identifier 

// export const account = new Account(client)
// export const avatars = new Avatars(client)
// export const databases = new Databases(client)
// export { ID };




import { Client, Account, Databases, ID } from 'react-native-appwrite';

const client = new Client()
  .setEndpoint('https://cloud.appwrite.io/v1') // غيّر إذا عندك self-hosted
  .setProject('690e40a200168f948f99')
  .setPlatform('medicalApp'); // نفس bundle identifier

export const account = new Account(client);
export const databases = new Databases(client);
export { ID };