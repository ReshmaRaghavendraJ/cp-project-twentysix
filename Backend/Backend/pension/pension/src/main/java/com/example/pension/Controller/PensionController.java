package com.example.pension.Controller;

import com.example.pension.Entity.Department;
import com.example.pension.Entity.Pension;
import com.example.pension.Repository.DepartmentRepo;
import com.example.pension.Repository.PensionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class PensionController
{
    @Autowired
    PensionRepo pensionRepo;

    @Autowired
    DepartmentRepo departmentRepo;

    /* Add Pension */
    @PostMapping("/addpension/{deptid}")
    public ResponseEntity<?> addpension(@PathVariable Integer deptid, @RequestBody Pension obj)
    {
        var departmentinfo=departmentRepo.findById(deptid).orElseThrow(()->new RuntimeException("Department id not found"));
        obj.setDepartment1(departmentinfo);
        pensionRepo.save(obj);
        return new ResponseEntity<>("Pension added Successfully", HttpStatus.OK);
    }

    /* Display All Pension */
    @GetMapping("/displayallpension")
    public ResponseEntity<?> displayallpension()
    {
        List<Pension> pensionList=pensionRepo.findAll();
        return new ResponseEntity<>(pensionList,HttpStatus.OK);
    }
}
