import mongoose from "mongoose";


const mongoConnection = async()=>{
    try {
        const mongo_url =process.env.mongoUrl;
        await mongoose.connect(mongo_url);
        console.log("DataBase connected!!!!")
        
    } catch (error) {
        console.log("Error!!!!!!!!!!!!!!!!!!!");
        
        
    }
}

export default mongoConnection;
