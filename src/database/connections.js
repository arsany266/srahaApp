import mongoose from "mongoose";
export const databaseConnections = async () => {
  const connection = await mongoose
    .connect("mongodb://localhost:27017/sra7aApp")

    .then(() => {
      console.log("database connected");
    })
    .catch((err) => {
      console.log(err);
    });
};
