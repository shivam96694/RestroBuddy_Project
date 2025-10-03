var express = require('express');
var router = express.Router();
var pool=require('./pool.js')
var upload=require('./multer.js')

router.post('/submit_time',function(req,res,next){
    console.log("Body",req.body)
    try {
        pool.query("insert into timing (restaurantid, status, timeopen, timeclose, createdat, updatedat) values (?,?,?,?,?,?)",[
            req.body.restaurantid, 
            req.body.status, 
            req.body.timeopen,
            req.body.timeclose,  
            req.body.createdat, 
    req.body.updatedat 
            
        ],function(error,result){
           if(error)
           { console.log("error",error)
            res.status(500).json({message:'Database error,Pls contact database administrator....',status:false})
           }
           else{
            res.status(200).json({message:'Time Successfully Registerd ...',status:true})
           }
        
        })
            }
            catch(e)
            { console.log("error",error)
                res.status(500).json({data:[],message:'Critical error,Pls contact database administrator....',status:false})
        
            }

})



router.get('/display_all',function(req,res){
    try{
        pool.query("select T.*,(select R.restaurantname from restaurant R where R.restaurantid=T.restaurantid  ) as restaurantname from Timing T",function(error,result){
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

router.post('/edit_time_data', function (req, res, next) {
    console.log("Body", req.body)

    try {
        pool.query("update timing set restaurantid=?,timeopen=?, timeclose=?, createdat=?, updatedat=?, status=? where timeid=?", [
            req.body.restaurantid,
            req.body.timeopen,
            req.body.timeclose,
            req.body.createdat,
            req.body.updatedat,
            req.body.status,
            req.body.timeid], function (error, result) {
                if (error) {
                    console.log("error", error)
                    res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false })
                }
                else {
                    res.status(200).json({ message: 'time Successfully Registerd....', status: true })
                }
            })
    }
    catch (e) {
        console.log("error", e)
        res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })
    }
})


router.post('/delete_time_data', function (req, res, next) {
    console.log("Body", req.body)
    try {
        pool.query("delete from timing where timeid=? ", [
            req.body.timeid
        ], function (error, result) {
            if (error) {
                console.log("error", error)
                res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false })
            }
            else {
                res.status(200).json({ message: 'Food Data Deleted Successfully ...', status: true })
            }

        })
    }
    catch (e) {
        console.log("error", error)
        res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })

    }
});
module.exports = router;