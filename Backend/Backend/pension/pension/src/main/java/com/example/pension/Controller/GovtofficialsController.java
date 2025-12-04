package com.example.pension.Controller;

import com.example.pension.Entity.Govtofficials;
import com.example.pension.Repository.CityRepo;
import com.example.pension.Repository.DepartmentRepo;
import com.example.pension.Repository.GovtofficialsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class GovtofficialsController
{
    @Autowired
    GovtofficialsRepo govtofficialsRepo;

    @Autowired
    CityRepo cityRepo;

    @Autowired
    DepartmentRepo departmentRepo;

    /* Government Official Login Check */
    @GetMapping("/govtofficialslogincheck/{emailid}/{password}")
    public ResponseEntity<?> govtofficialslogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Govtofficials> govtofficialsOptional=govtofficialsRepo.findByEmailid(emailid);
        if(!govtofficialsOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is not found", HttpStatus.NOT_FOUND);
        }
        var govtofficialsinfo=govtofficialsOptional.get();
        if(govtofficialsinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(govtofficialsinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* Add Government Officials Details */
    @PostMapping("/addgovtofficials/{cityid}/{deptid}")
    public ResponseEntity<?> addgovtofficials(@PathVariable Integer cityid,@PathVariable Integer deptid,@RequestBody Govtofficials obj)
    {
        var cityinfo=cityRepo.findById(cityid).orElseThrow(()->new RuntimeException("Cityid not found"));
        var deptinfo=departmentRepo.findById(deptid).orElseThrow(()->new RuntimeException("Deptid not found"));
        obj.setCity1(cityinfo);
        obj.setDepartment2(deptinfo);
        obj.generatepwd();
        govtofficialsRepo.save(obj);
        return new ResponseEntity<>("Government Officials added Successfully",HttpStatus.OK);
    }

    /* Display All government Officials */
    @GetMapping("/displayallgovtofficials")
    public ResponseEntity<?> displayallgovtofficials()
    {
        List<Govtofficials> govtofficialsList=govtofficialsRepo.findAll();
        return new ResponseEntity<>(govtofficialsList,HttpStatus.OK);
    }

    /* Display Particular Government Officials Details */
    @GetMapping("/getofficials/{officialsid}")
    public ResponseEntity<?> getofficials(@PathVariable Integer officialsid)
    {
        var officialsinfo=govtofficialsRepo.findById(officialsid).orElseThrow(()->new RuntimeException("Officialsid not found"));
        return new ResponseEntity<>(officialsinfo,HttpStatus.OK);
    }


    /* Update Password */
    @PutMapping("updatepassword/{officialsid}")
    public ResponseEntity<?> updatepassword(@PathVariable Integer officialsid,@RequestBody Govtofficials obj)
    {
        var govtofficialsinfo=govtofficialsRepo.findById(officialsid).orElseThrow(()->new RuntimeException("Govtofficials id  not found"));
        govtofficialsinfo.setPassword(obj.getPassword());
        govtofficialsRepo.save(govtofficialsinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }

}
