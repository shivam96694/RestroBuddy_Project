var express = require('express');
var router = express.Router();
var pool = require('./pool.js')
var upload = require('./multer.js')

router.post('/submit_food', upload.single('fileicon'), function (req, res, next) {
    console.log("Body", req.body)
    console.log("Files", req.files)
    try {
        pool.query("insert into fooditem (restaurantid, categoryid, subcategoryid, fooditemname, foodtype, ingredients, price, offerprice, icon, createdat, updatedat, status,quantitytype) values(?,?,?,?,?,?,?,?,?,?,?,?,?)", [
            req.body.restaurantid,
            req.body.categoryid,
            req.body.subcategoryid,
            req.body.fooditemname,
            req.body.foodtype,
            req.body.ingredients,
            req.body.price,
            req.body.offerprice,
            req.file.filename,
            req.body.createdat,
            req.body.updatedat,
            req.body.status,
            req.body.quantitytype

        ], function (error, result) {
            if (error) {
                console.log("error", error)
                res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false })
            }
            else {
                res.status(200).json({ message: 'Food Successfully Registerd....', status: true })
            }

        })
    }

    catch (e) {
        console.log("error", e)
        res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })

    }
})

router.get('/display_all', function (req, res) {
    try {
        pool.query("select F.*,(select R.restaurantname from restaurant R where R.restaurantid=F.restaurantid  ) as restaurantname,(select S.subcategoryname from subcategory S where S.subcategoryid=F.subcategoryid  ) as subcategoryname,(select C.categoryname from category C where C.categoryid=F.categoryid  ) as categoryname from fooditem F", function (error, result) {
            if (error) {
                console.log("error", error)
                res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false })
            }
            else {
                res.status(200).json({ message: 'Success', data: result, status: true })
            }

        })
    }
    catch (e) {
        console.log("error", e)
        res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })

    }
})


router.post('/delete_food_data', function (req, res, next) {
    console.log("Body", req.body)
    try {
        pool.query("delete from fooditem where fooditemid=? ", [
            req.body.fooditemid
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


router.post('/edit_food_data', function (req, res, next) {
    console.log("Body", req.body)

    try {
        pool.query("update fooditem set restaurantid=?,categoryid=?, subcategoryid=?, fooditemname=?, foodtype=?, ingredients=?, price=?, offerprice=?, createdat=?, updatedat=?, status=?,quantitytype=?  where fooditemid=?", [
            req.body.restaurantid,
            req.body.categoryid,
            req.body.subcategoryid,
            req.body.fooditemname,
            req.body.foodtype,
            req.body.ingredients,
            req.body.price,
            req.body.offerprice,
            req.body.createdat,
            req.body.updatedat,
            req.body.status,
            req.body.quantitytype,
            req.body.fooditemid], function (error, result) {
                if (error) {
                    console.log("error", error)
                    res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false })
                }
                else {
                    res.status(200).json({ message: 'Food Successfully Registerd....', status: true })
                }
            })
    }
    catch (e) {
        console.log("error", e)
        res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })
    }
})

router.post('/edit_food_images', upload.single('picture'), function (req, res, next) {
    console.log("Body", req.body)
    try {
        pool.query("update fooditem set icon=? where fooditemid=?", [req.file.filename, req.body.fooditemid],
            function (error, result) {

                if (error) {
                    console.log("error", error)
                    res.status(500).json({ message: 'Database error,Pls contact database administrator....', status: false })
                }
                else {
                    res.status(200).json({ message: `Food Icon image edited Successfully ...`, status: true })
                }
            })
    }
    catch (e) {
        console.log("error", error)
        res.status(500).json({ data: [], message: 'Critical error,Pls contact database administrator....', status: false })

    }
})


module.exports = router;