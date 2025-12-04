package com.example.pension.Controller;

import com.example.pension.Entity.Admin;
import com.example.pension.Repository.AdminRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
@CrossOrigin("*")

public class AdminController
{
    @Autowired
    AdminRepo adminRepo;

    /* Admin Login Check */
    @GetMapping("/adminlogincheck/{emailid}/{password}")
    public ResponseEntity<?> adminlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Admin> adminOptional=adminRepo.findByEmailid(emailid);
        if(!adminOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid not found", HttpStatus.NOT_FOUND);
        }
        var admininfo=adminOptional.get();
        if(admininfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(admininfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }
}
