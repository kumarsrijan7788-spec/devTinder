const mongoose = require("mongoose");


const connectionDB = async ()=>{
    await mongoose.connect("mongodb+srv://Kumarsrijan7788:Mahi%407788@clusterfirst.mj6zixy.mongodb.net/devtinder?retryWrites=true&w=majority&appName=ClusterFirst");
}

connectionDB().then(()=>{
    console.log("connected");
}).
catch((err)=>{
    console.log(err);

})