package com.example.pension.Controller;

import com.example.pension.Entity.Department;
import com.example.pension.Repository.CategoryRepo;
import com.example.pension.Repository.DepartmentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class DepartmentController
{
    @Autowired
    DepartmentRepo departmentRepo;

    @Autowired
    CategoryRepo categoryRepo;

    /* Add Departmetn Details */
    @PostMapping("/adddepartment/{categoryid}")
    public ResponseEntity<?> adddepartment(@PathVariable Integer categoryid,@RequestBody Department obj)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
        obj.setCategory2(categoryinfo);
        departmentRepo.save(obj);
        return new ResponseEntity<>("Department added Successfully", HttpStatus.OK);
    }

    /* Display All Department */
    @GetMapping("/displayalldepartments")
    public ResponseEntity<?>  displayalldepartments()
    {
        List<Department> departmentList=departmentRepo.findAll();
        return new ResponseEntity<>(departmentList,HttpStatus.OK);
    }
}
