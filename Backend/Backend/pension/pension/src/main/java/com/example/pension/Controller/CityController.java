package com.example.pension.Controller;

import com.example.pension.Entity.City;
import com.example.pension.Repository.CityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class CityController
{
    @Autowired
    CityRepo cityRepo;

    /* Add City Details */
    @PostMapping("/addcity")
    public ResponseEntity<?> addcity(@RequestBody City obj)
    {
        cityRepo.save(obj);
        return new ResponseEntity<>("City Added Successsfully", HttpStatus.OK);
    }

    /* Display All City Details */
    @GetMapping("/displayallcity")
    public ResponseEntity<?> displayallcity()
    {
        List<City> cityList=cityRepo.findAll();
        return new ResponseEntity<>(cityList,HttpStatus.OK);
    }
}
