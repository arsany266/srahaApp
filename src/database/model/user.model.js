import mongoose from "mongoose";
import { GenderEnums, ProviderEnums ,RoleEnums } from "../../common/enums/enum.service.js";



 const usersSchema = new mongoose.Schema({
    firstName: {
        type : String,
        required : true , 
        minLength:2,
        maxLenght : 20
    },
    lastName: {
        type : String,
        required : true , 
        minLength:2,
        maxLenght : 20
    },
    email:{
       type : String,
        required : true , 
        unique : true
    },
    password:{
       type : String,
        required : true , 
    },
    phone: String, 
    DOB:String , 
    gender :{
        type:String,
        enum : Object.values(GenderEnums),
        default: GenderEnums.Male
    },
    provider:{
        type : String,
        enum : Object.values(ProviderEnums),
        default : ProviderEnums.System
    },
    role :{
        type : String,
        enum : Object.values(RoleEnums),
        default : RoleEnums.User
    }


})



usersSchema.virtual('userName').set(function (value) { //mahmoud sakr ['mahmoud' , 'sakr']
   let [firstName , lastName] =  value.split(' ')
   this.firstName = firstName
   this.lastName = lastName
}).get(function () {
    return `${this.firstName}${this.lastName}`
})
// virtual key da by3ml setter w getter w by3ml concatenate l firstName w lastName w by3ml return l userName w da by5ali el front end y3ml send l userName bas w el back end y3ml split l userName da 3ala 7asab space w y7ot el firstName f el firstName field w y7ot el lastName f el lastName field

export const userModel = mongoose.model('user' , usersSchema)

//mongoose.model howa elli bi3ml create l table el user wkman bia5od el schema el shak elli ana 2dito lih

