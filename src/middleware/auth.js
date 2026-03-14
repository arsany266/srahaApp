
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.service.js';


export const auth = (req , res , next)=>{
    let headers = req.headers ;
  if(!headers.authorization){
    return UnauthorizedException({message:  "user Unauthorized"})
  }
  let decoded = jwt.decode(headers.authorization)

    let signature = undefined ;
    switch (decoded.aud) {
      case "admin":
        signature = env.jwtAdminSignature;
        break;
      default:
        signature = env.jwtUserSignature;
        break;
    }

let decodedData = jwt.verify(headers.authorization,signature)
console.log(decodedData);


req.userId = decodedData.id ;
next()

}