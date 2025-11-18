const express=require('express');
const router=express.Router();
const st=require('../controller/student.js');
const ct=require('../controller/course.js');
const pt=require('../controller/teacher.js');
const rt=require('../controller/register.js');
const lt=require('../controller/login.js');

router.get("/testapi",(req,res)=>{
    res.send({
        status:"api called"
    })
})
router.get('/getdatastudent',st.getStudentList)
router.post('/insertdatastudent',st.insertStudent)
router.put('/putdatastudent',st.updateStudent)
router.delete('/deletedatastudent/:name',st.deleteStudent)

router.get('/getdatacourse',ct.getCourseList)
router.post('/insertdatacourse',ct.insertCourse)
router.put('/putdatacourse',ct.updateCourse)
router.delete('/deletedatacourse/:id',ct.deleteCourse)

router.get('/getdatateacher',pt.getteacher)
router.post('/insertdatateacher',pt.insertteacher)
router.put('/updatedatateacher',pt.updateteacher)
router.delete('/deletedatateacher/:name',pt.deleteteacher)

router.post('/registerstudentdata',rt.registerStudent)
router.post('/loginstudentdata',lt.loginStudent)


module.exports=router;