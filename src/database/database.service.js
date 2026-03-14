//await userModel.findOne({ email  , password , provider : ProviderEnums.System}).select("-password");



export const findOne = async ({ 
    model, // userModel
    filter ={}, // { email  , password , provider : ProviderEnums.System}
    select ="", //"-password"
    options={}

     }) => {
        let doc = model.findOne(filter)
        if(select.length){
            doc.select(select)
        }if(options.populate){
           doc.populate(options.populate)
        }

        return await doc
};





export const findById = async ({
    model,
    id,}) => {
    return await model.findById(id)
}   
    