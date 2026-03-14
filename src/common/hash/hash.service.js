import {hash ,compare} from 'bcrypt'
import {env} from '../../../config/index.js'



export const hashPassword = async (password) => {
    return await hash(password ,  Number (env.salt))
}

export const comparePassword = async (password , hashedPassword) => {
    return await compare(password , hashedPassword)
}   