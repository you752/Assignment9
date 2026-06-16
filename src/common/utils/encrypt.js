import CryptoJS from "crypto-js";

export const encryptPhone = (phone) => {
  return CryptoJS.AES.encrypt(
    phone,
    process.env.SECRET_KEY
  ).toString();
};

export const decryptPhone = (phone) => {
  const bytes = CryptoJS.AES.decrypt(
    phone,
    process.env.SECRET_KEY
  );

  return bytes.toString(CryptoJS.enc.Utf8);
};