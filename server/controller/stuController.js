const StuModel = require("../models/stuModel")

const stuSave = async(req,res) => {
const { name, rollno, city, fees } = req.body;
const uplodmodel = await StuModel.create({
     name:name,
    rollno:rollno,
    city:city,
    fess:fees
})
res.send("data save")

}


const DataDisplay = async(req, res) => {
    const data = await StuModel.find();
    
    res.send(data);
    
}


const dataDelte = async (req,res) => {
    const { myidfordel } = req.query
    const datadel = await StuModel.findByIdAndDelete(myidfordel);
    console.log(req.query);
    res.send("manis");
    
}


const ShowEdit = async(req, res) => {
    const { sid } = req.query;
    const datafind = await StuModel.findById(sid);
    // console.log(datafind);
    
    res.send(datafind);
    
}


const saveEdit = async (req, res) =>{
    console.log(req.body);
    const { _id,  name,  rollno,  city, fess,} = req.body;
    const dataupdate = await StuModel.findByIdAndUpdate(_id,{
        name:name,
        rollno:rollno,
        fess:fess,
        city:city
    })
    res.send(dataupdate);
    
}


const searchData = async(req, res) => {
console.log(req.query);
const {rno} = req.query;
const searchdatata = await StuModel.find({"rollno":rno});
   console.log(searchdatata);
   
res.send(searchdatata);

}

module.exports={
    stuSave,
    DataDisplay,
    dataDelte,
    ShowEdit,
    saveEdit,
    searchData
}