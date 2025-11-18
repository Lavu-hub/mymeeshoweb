const database=require("../database10/db1")
const registerStudent=async(req,res)=>{
    try{
        
       console.log(req.body); 
       const db=await database();
       const collection =db.collection('register1');
       const result=await collection.insertOne(req.body);
       if(result.acknowledged==true)
       {
        res.send({
            "status":"Registered succesfulyy",
            "statuscode":200,
            "data":result
        })
       }
       else{
        res.send({
            "status":"oops:something went wrong",
            "statuscode":400,
        })
       }
    }
    catch(err)
    {
        res.send(err)
    }
}
module.exports= {registerStudent}