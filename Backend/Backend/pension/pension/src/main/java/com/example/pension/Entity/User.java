package com.example.pension.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class User
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer userid;
    private String username;
    private String emailid;
    private String password;

    public User()
    {
    }

    public User(Integer userid, String username, String emailid, String password, List<Appliedpension> appliedpension3) {
        this.userid = userid;
        this.username = username;
        this.emailid = emailid;
        this.password = password;
        this.appliedpension3 = appliedpension3;
    }

    public Integer getUserid() {
        return userid;
    }

    public void setUserid(Integer userid) {
        this.userid = userid;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Appliedpension> getAppliedpension3() {
        return appliedpension3;
    }

    public void setAppliedpension3(List<Appliedpension> appliedpension3) {
        this.appliedpension3 = appliedpension3;
    }

    @OneToMany(mappedBy = "user1")
    @JsonIgnore
    private List<Appliedpension> appliedpension3;

    @OneToMany(mappedBy = "user2")
    @JsonIgnore
    private List<Notifications> notifications1;

    @OneToMany(mappedBy = "renewalid")
    @JsonIgnore
    private List<Renewal> renewal2;
}
