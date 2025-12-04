package com.example.pension.Controller;

import com.example.pension.Entity.Govtofficials;
import com.example.pension.Entity.User;
import com.example.pension.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class UserController
{
    @Autowired
    UserRepo userRepo;

    /* User Login Check */
    @GetMapping("/userlogincheck/{emailid}/{password}")
    public ResponseEntity<?> userlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<User> userOptional=userRepo.findByEmailid(emailid);
        if(!userOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is not found", HttpStatus.NOT_FOUND);
        }
        var userinfo=userOptional.get();
        if(userinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(userinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* User Register */
    @PostMapping("/userregister")
    public ResponseEntity<?> userregister(@RequestBody User obj)
    {
        userRepo.save(obj);
        return new ResponseEntity<>("User Registered Successfully",HttpStatus.OK);
    }

    /* Display All Users */
    @GetMapping("displayallusers")
    public ResponseEntity<?> displayallusers()
    {
        List<User> userList=userRepo.findAll();
        return new ResponseEntity<>(userList,HttpStatus.OK);
    }

    /* Display Particular User Details */
    @GetMapping("/getuser/{userid}")
    public ResponseEntity<?> getofficials(@PathVariable Integer userid)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        return new ResponseEntity<>(userinfo,HttpStatus.OK);
    }


    /* Update Password */
    @PutMapping("updatepaswd/{userid}")
    public ResponseEntity<?> updatepaswd(@PathVariable Integer userid,@RequestBody User obj)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid id  not found"));
        userinfo.setPassword(obj.getPassword());
        userRepo.save(userinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }
}
