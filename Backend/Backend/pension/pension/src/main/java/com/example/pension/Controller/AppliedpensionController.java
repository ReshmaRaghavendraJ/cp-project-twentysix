package com.example.pension.Controller;

import com.example.pension.Entity.Appliedpension;
import com.example.pension.Repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class AppliedpensionController
{
    @Autowired
    AppliedpensionRepo appliedpensionRepo;

    @Autowired
    CategoryRepo categoryRepo;

    @Autowired
    PensionRepo pensionRepo;

    @Autowired
    UserRepo userRepo;

    @Autowired
    DepartmentRepo departmentRepo;


    /* Add Applied Pension Details */
    @PostMapping("/appliedpension/{userid}/{categoryid}/{pensionid}")
    public ResponseEntity<?> appliedpension(@PathVariable Integer userid,@PathVariable Integer categoryid,@PathVariable Integer pensionid,@RequestBody Appliedpension obj)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        var pensioninfo=pensionRepo.findById(pensionid).orElseThrow(()->new RuntimeException("Pensionid not found"));
        obj.setCreateddate(LocalDateTime.now());
        obj.setStatus("Applied");
        obj.setCategory1(categoryinfo);
        obj.setPension2(pensioninfo);
        obj.setUser1(userinfo);
        appliedpensionRepo.save(obj);
        return new ResponseEntity<>("Pension Applied Successfully", HttpStatus.OK);
    }

    /* Display All Applied Pension */
    @GetMapping("/displayallappliedpension")
    public ResponseEntity<?> displayallappliedpension()
    {
        List<Appliedpension> appliedpensionList=appliedpensionRepo.findAll();
        return new ResponseEntity<>(appliedpensionList,HttpStatus.OK);
    }

    /* Display Particular Applied Pension Details - Govt officials */
    @GetMapping("/getappliedpension/{deptid}")
    public ResponseEntity<?> getappliedpension(@PathVariable Integer deptid)
    {
        var deptinfo=departmentRepo.findById(deptid).orElseThrow(()->new RuntimeException("Departmentid not found"));
        List<Appliedpension> appliedpensionList=appliedpensionRepo.findByCategory1_Department3(deptinfo);
        return new ResponseEntity<>(appliedpensionList,HttpStatus.OK);
    }

    /* Approve pension */
    @PutMapping("/approvepension/{appliedpensionid}")
    public ResponseEntity<?> approvepension(@PathVariable Integer appliedpensionid)
    {
        var appliedpensioninfo=appliedpensionRepo.findById(appliedpensionid).orElseThrow(()->new RuntimeException("Appliedpensionid not found"));
        appliedpensioninfo.setStatus("Approved");
        appliedpensioninfo.setApproverejectdate(LocalDateTime.now());
        appliedpensionRepo.save(appliedpensioninfo);
        return new ResponseEntity<>("Pension approved Successfully",HttpStatus.OK);
    }

    /* Reject pension */
    @PutMapping("/rejectpension/{appliedpensionid}")
    public ResponseEntity<?> rejectpension(@PathVariable Integer appliedpensionid)
    {
        var appliedpensioninfo=appliedpensionRepo.findById(appliedpensionid).orElseThrow(()->new RuntimeException("Appliedpensionid not found"));
        appliedpensioninfo.setStatus("Rejected");
        appliedpensioninfo.setApproverejectdate(LocalDateTime.now());
        appliedpensionRepo.save(appliedpensioninfo);
        return new ResponseEntity<>("Pension rejected Successfully",HttpStatus.OK);
    }

    /* Dispaly Particular User's Applied Pension Status */
    @GetMapping("/viewappliedpension/{userid}")
    public ResponseEntity<?> viewappliedpension(@PathVariable Integer userid)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        List<Appliedpension> appliedpensionList=appliedpensionRepo.findByUser1(userinfo);
        return new ResponseEntity<>(appliedpensionList,HttpStatus.OK);
    }

    /* Display Only Approved Pension Details */
    @GetMapping("/displayapprovedpension/{deptid}")
    public ResponseEntity<?> displayapprovedpension(@PathVariable Integer deptid)
    {
        var deptinfo=departmentRepo.findById(deptid).orElseThrow(()->new RuntimeException("Departmentid not found"));
        List<Appliedpension> appliedpensionList=appliedpensionRepo.findByCategory1_Department3AndStatus(deptinfo,"Approved");
        return new ResponseEntity<>(appliedpensionList,HttpStatus.OK);
    }

    /* Display Particular Applied Pension Details  based on category */
    @GetMapping("getapppensions/{categoryid}")
    public ResponseEntity<?> getapppensions(@PathVariable Integer categoryid)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
        List<Appliedpension> appliedpensionList=appliedpensionRepo.findByCategory1(categoryinfo);
        return new ResponseEntity<>(appliedpensionList,HttpStatus.OK);
    }

}
