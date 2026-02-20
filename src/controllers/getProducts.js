// products_master
import {
    ProductMaster
} from "../models/index.js";

export const getProducts = async (req,res)=>{
    try{

        const result = await ProductMaster.findAll();

        return res.json({
            result
        });

    }
    catch(err)
    {
        console.log(`Error in fetching products:,${err}`);
    }
}