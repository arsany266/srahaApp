import { userModel } from "../../database/model/index.js";
import { ConflictException, NotFoundException } from "../../common/utils/responce/index.js";
import { ProviderEnums } from "../../common/enums/enum.service.js"; 
import { findOne } from "../../database/database.service.js";
// import {hash ,compare} from 'bcrypt' // 5las b2ina msh m7tagmha hena 3shan e7na 3mlnaha f folder common/hash/index.js 3shan n3ml abstraction w n7ot kol el logic elly 3ala 2nha hena w n3ml export l functions de w n3ml import l functions de hena w nst5dmha
import { hashPassword , comparePassword } from "../../common/hash/index.js";
import { findById } from "../../database/database.service.js";
import jwt from "jsonwebtoken";
import { UnauthorizedException } from "../../common/utils/responce/index.js";
import { env } from "../../../config/env.service.js";



export const signup = async (data) => {
  let { userName, email, password } = data;
  let existUser = await findOne({ model:userModel , filter : {email} });
  if (existUser) {
    return ConflictException({ message: "user already exist", status: 400 });
  } else {
    let hashedPassword = await hashPassword(password)
    let addedUser = await userModel.insertOne({ userName, email, password : hashedPassword });
    return addedUser;
  }
};



export const Login = async (data ,host) => {
  let { email, password } = data;
//   await userModel.findOne({ email  , password , provider : ProviderEnums.System}); de al tari2a elntania 2blma n3ml databsae.service.js
  let existUser = await findOne({model:userModel , filter : { email  , provider : ProviderEnums.System} })
  
  if (existUser) {
    let signature = undefined ;
    let audience = undefined ;
    switch (existUser.role) {
      case "0":
        signature = env.jwtAdminSignature;
        audience = "admin"
        break;
      default:
        signature = env.jwtUserSignature;
        audience = "user"
        break;
    }
    console.log(signature);

    const isMatched = await comparePassword(password , existUser.password)
    if(isMatched){
      let token = jwt.sign({id : existUser._id} , signature , {
        // expiresIn : "1d", //token hayeb2a valid le 24 sa3a
        // notBefore : "30s", //token msh hayeb2a valid abl 30s mn ma y3ml login
        // issuer: host,  //token hayeb2a valid lma y3ml login mn host da bs w msh hayeb2a valid lma y3ml login mn host tani
        audience ,   
      }) //momkn el expire da yt8ir l time tani 
    return {existUser,token}
    }
  }
   return  NotFoundException({message:  "user Not Found"})
  
};


export const getUserById = async (userID) => { //headers de el front end howaa elli bib3tha 2nma e7na bn smiluate mn postman

  let existUser = await findById({model:userModel , id : userID})
  if(!existUser){
    return NotFoundException({message:  "user Not Found"})
  }
  return existUser





  // let existUser = await findById({model:userModel , id})
  // if(!existUser){
  //   return NotFoundException({message:  "user Not Found"})
  // }
  // return existUser
}









// export const Login = async (data) => {
//   let { email, password } = data;
//   let existEmail = await userModel.findOne({ email });
//   if (existEmail) {
//     if (existEmail.password == password) {
//       return "welcome";
//     } else {
//       return "wrong Password";
//     }
//   } else {
//     return "wromg E-mail";
//   }

// };
