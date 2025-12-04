package com.example.pension.Controller;

import com.example.pension.DTO.Emaildata;
import com.example.pension.Entity.Notifications;
import com.example.pension.Repository.GovtofficialsRepo;
import com.example.pension.Repository.NotificationRepo;
import com.example.pension.Repository.UserRepo;
import com.example.pension.SmtpServices.SmtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@CrossOrigin("*")

public class NotificationController
{
    @Autowired
    NotificationRepo notificationRepo;

    @Autowired
    UserRepo userRepo;

    @Autowired
    GovtofficialsRepo govtofficialsRepo;

    @Autowired
    private SmtpService smtpservice;

    /* Display Approved Applied Pension - to Send Notification for renewal */
    @PostMapping("/sendnotifications/{userid}/{officialsid}")
    public ResponseEntity<?> sendNotification(
            @PathVariable Integer userid,
            @PathVariable Integer officialsid) {

        var user = userRepo.findById(userid)
                .orElseThrow(() -> new RuntimeException("User ID not found"));

        var official = govtofficialsRepo.findById(officialsid)
                .orElseThrow(() -> new RuntimeException("Official ID not found"));

        Notifications obj = new Notifications();
        obj.setNotifydate(LocalDateTime.now());
        obj.setUser2(user);
        obj.setGovtofficials3(official);
        obj.setStatus("Sent");

        Emaildata email = new Emaildata();
        email.setRecipient(user.getEmailid());
        email.setSubject("Pension Renewal Notification");
        email.setMessage(
                "Dear " + user.getUsername() + ",\n\n" +
                        "This is a reminder that your pension requires renewal. " +
                        "Please visit the portal and update your documents.\n\n" +
                        "Thank you,\nPension Department");

        smtpservice.sendMail(email);

        notificationRepo.save(obj);

        return ResponseEntity.ok("Notification Sent Successfully");
    }

}
