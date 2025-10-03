var express=require('express')
var router =express.Router();
var pool =require('./pool.js')
var upload =require('./multer.js')

router.post('/submit_subcategory',upload.single('fileicon'),function(req,res,next){
    console.log("Body", req.body)
    console.log("Files", req.files)

try{
    pool.query("insert into subcategory(restaurantid,categoryid,subcategoryname, icon, createdat, updatedat) values (?,?,?,?,?,?)",[req.body.restaurantid, req.body.categoryid, req.body.subcategoryname,req.file.filename,req.body.createdat, req.body.updatedat],function(error,result){
        if(error){
         console.log("error",error)  
         res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false }) 
        }
        else {
            res.status(200).json({ message: 'Subcategory Successfully Registerd....', status: true })
        }
    })
}
catch (e) {
    console.log("error", error)
    res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })
}
})

router.get('/display_all',function(req,res){
    try{
        pool.query("select S.*,(select R.restaurantname from restaurant R where R.restaurantid=S.restaurantid) as restaurantname,(select C.categoryname from category C where C.categoryid=S.categoryid) as categoryname from subcategory S",function(error,result){
            if(error)
                { console.log("error",error)
                 res.status(500).json({message:'Database error,Pls contact database administrator....',status:false})
                }
                else{
                 res.status(200).json({message:'Success',data:result,status:true})
                }
             
        })
    }
    catch(e){
        console.log("error",e)
        res.status(500).json({data:[],message:'Critical error,Pls contact database administrator....',status:false})

    }
})


router.post('/delete_subcategory_data', function(req, res, next) {
    console.log("Body",req.body)
    try {
pool.query("delete from subcategory where subcategoryid=? ",[
    req.body.subcategoryid
],function(error,result){
   if(error)
   { console.log("error",error)
    res.status(500).json({message:'Database error,Pls contact database administrator....',status:false})
   }
   else{
    res.status(200).json({message:'Subcategory Data Deleted Successfully ...',status:true})
   }

})
    }
    catch(e)
    { console.log("error",error)
        res.status(500).json({data:[],message:'Critical error,Pls contact database administrator....',status:false})

    }
});


router.post('/edit_subcategory_data',  function (req, res, next) {
    console.log("Body", req.body)

    try {
        pool.query("update subcategory set restaurantid=?,categoryid=?, subcategoryname=?, createdat=?, updatedat=? where subcategoryid=?", [req.body.restaurantid,req.body.categoryid, req.body.subcategoryname,req.body.createdat, req.body.updatedat,req.body.subcategoryid], function (error, result) {
            if (error) {
                console.log("error", error)
                res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false })
            }
            else {
                res.status(200).json({ message: 'Subcategory Successfully Registerd....', status: true })
            }
        })
    }
    catch (e) {
        console.log("error", e)
        res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })
    }
})

router.post('/edit_subcategory_images',upload.single('picture'), function(req, res, next) {
    console.log("Body",req.body)
try{
pool.query("update subcategory set icon=? where subcategoryid=?",[req.file.filename,req.body.subcategoryid],
    function(error,result){
        
        if(error)
            { console.log("error",error)
                res.status(500).json({message:'Database error,Pls contact database administrator....',status:false})
               }
               else{
                res.status(200).json({message:`Subcategory Icon image edited Successfully ...`,status:true})
               }
    })
}
catch(e)
{ console.log("error",error)
    res.status(500).json({data:[],message:'Critical error,Pls contact database administrator....',status:false})

}
})


module.exports = router;