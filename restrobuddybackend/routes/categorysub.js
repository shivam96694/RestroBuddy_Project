var express =require('express');
var router =express.Router();
var pool=require("./pool")

router.get('/fetch_all_category',function(req,res,next){
    try{
        pool.query("select * from category",function(error,result){
            if(error)
                {
                    res.status(500).json({data:[],message:'Database error,Pls contact database administrator....',status:false})
                }
                else
                {
                    res.status(200).json({data:result,message:'successfull...',status:true})
            
                }
        })
    }
    catch(e)
{
    res.status(500).json({data:[],message:'Critical error,Pls contact database administrator....',status:false})

}
})

router.post('/fetch_all_subcategory', function(req, res, next) {
    try
    {
    pool.query("select * from subcategory where categoryid=?",[req.body.categoryid],function(error,result){
        if(error)
        {
            res.status(500).json({data:[],message:'Database error,Pls contact database administrator....',status:false})
        }
        else
        {
            res.status(200).json({data:result,message:'successfull...',status:true})
    
        }
    })
    }
    catch(e)
    {
        res.status(500).json({data:[],message:'Critical error,Pls contact database administrator....',status:false})
    
    }

});
module.exports = router;