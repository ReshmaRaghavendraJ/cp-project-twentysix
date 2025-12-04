package com.example.pension.Controller;

import com.example.pension.Entity.Renewal;
import com.example.pension.Repository.AppliedpensionRepo;
import com.example.pension.Repository.GovtofficialsRepo;
import com.example.pension.Repository.RenewalRepo;
import com.example.pension.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;

@RestController
@CrossOrigin("*")

public class RenewalController
{
    @Autowired
    RenewalRepo renewalRepo;

    @Autowired
    UserRepo userRepo;

    @Autowired
    AppliedpensionRepo appliedpensionRepo;



      /* Upload Renewals */
    @PostMapping("/uploadrenewals/{userid}/{appliedpensionid}")
    public ResponseEntity<?> uploadrenewals(
            @PathVariable Integer userid,
            @PathVariable Integer appliedpensionid,
            @RequestBody Renewal obj) {

        var userinfo = userRepo.findById(userid)
                .orElseThrow(() -> new RuntimeException("Userid not found"));

        var appliedpensioninfo = appliedpensionRepo.findById(appliedpensionid)
                .orElseThrow(() -> new RuntimeException("Appliedpensionid not found"));

        Renewal renewal = new Renewal();

        renewal.setUser3(userinfo);                     // set user
        renewal.setAppliedpension4(appliedpensioninfo); // set applied pension

        renewal.setRenewaldate(LocalDateTime.now());    // auto-set date
        renewal.setRenewalstatus("Pending");            // or obj.getRenewalstatus()
        renewal.setPic(obj.getPic());                  // base64 image string
        renewal.setLat(obj.getLat());
        renewal.setLon(obj.getLon());

        renewalRepo.save(renewal);

        return ResponseEntity.ok("Renewal Uploaded Successfully!");
    }

    /* Display Particular Govt Officials Renewals Details */
    @GetMapping("/getrenewalstatus/{appliedpensionid}")
    public ResponseEntity<?> getrenewalstatus(@PathVariable Integer appliedpensionid)
    {
        var appliedpensioninfo=appliedpensionRepo.findById(appliedpensionid).orElseThrow(()->new RuntimeException("Appliedpensionid not found"));
        List<Renewal> renewalList=renewalRepo.findByAppliedpension4(appliedpensioninfo);
        return new ResponseEntity<>(renewalList, HttpStatus.OK);
    }

    /* Update Alive Status */
    @PutMapping("/updatealive/{renewalid}")
    public ResponseEntity<?> updatealive(@PathVariable Integer renewalid)
    {
        var renewalinfo=renewalRepo.findById(renewalid).orElseThrow(()->new RuntimeException("Renewalid not found"));
        renewalinfo.setRenewalstatus("Still Alive");
        renewalRepo.save(renewalinfo);
        return new ResponseEntity<>("User Still Alive, So Continue paying pension",HttpStatus.OK);
    }

    /* Update Expire Status */
    @PutMapping("/updateexpire/{renewalid}")
    public ResponseEntity<?> updateexpire(@PathVariable Integer renewalid)
    {
        var renewalinfo=renewalRepo.findById(renewalid).orElseThrow(()->new RuntimeException("Renewalid not found"));
        renewalinfo.setRenewalstatus("Expired");
        renewalRepo.save(renewalinfo);
        return new ResponseEntity<>("User Expired, So Stop paying pension",HttpStatus.OK);
    }

    /* Display Renewal Details - User */
    @GetMapping("/getrenewals/{userid}")
    public ResponseEntity<?> getrenewals(@PathVariable Integer userid)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        List<Renewal> renewalList=renewalRepo.findByUser3(userinfo);
        return new ResponseEntity<>(renewalList,HttpStatus.OK);
    }

    /* Display All Renewal Pension Details */
    @GetMapping("/getallrenewalpension")
    public ResponseEntity<?> getallrenewalpension()
    {
        List<Renewal> renewalList=renewalRepo.findAll();
        return new ResponseEntity<>(renewalList,HttpStatus.OK);
    }
}
