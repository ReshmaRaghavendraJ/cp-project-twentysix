package com.example.pension.Controller;

import com.example.pension.Entity.Category;
import com.example.pension.Repository.CategoryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class CategoryController
{
    @Autowired
    CategoryRepo categoryRepo;

    /* Add Category Details */
    @PostMapping("/addcategory")
    public ResponseEntity<?> addcategory(@RequestBody Category obj)
    {
        categoryRepo.save(obj);
        return new ResponseEntity<>("Category details added Successfully", HttpStatus.OK);
    }

    /* Display All Category */
    @GetMapping("/displayallcategory")
    public ResponseEntity<?> displayallcategory()
    {
        List<Category> categoryList=categoryRepo.findAll();
        return new ResponseEntity<>(categoryList,HttpStatus.OK);
    }
}
