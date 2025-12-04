package com.example.pension.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Renewal
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer renewalid;
    private LocalDateTime renewaldate;
    private String renewalstatus;
    private String lat;
    private String lon;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;


    public Renewal()
    {
    }

    public Renewal(Integer renewalid, LocalDateTime renewaldate, String lat, String renewalstatus, String pic, String lon, Appliedpension appliedpension4, User user3) {
        this.renewalid = renewalid;
        this.renewaldate = renewaldate;
        this.lat = lat;
        this.renewalstatus = renewalstatus;
        this.pic = pic;
        this.lon = lon;
        this.appliedpension4 = appliedpension4;
        this.user3 = user3;
    }

    public Integer getRenewalid() {
        return renewalid;
    }

    public void setRenewalid(Integer renewalid) {
        this.renewalid = renewalid;
    }

    public LocalDateTime getRenewaldate() {
        return renewaldate;
    }

    public void setRenewaldate(LocalDateTime renewaldate) {
        this.renewaldate = renewaldate;
    }

    public String getRenewalstatus() {
        return renewalstatus;
    }

    public void setRenewalstatus(String renewalstatus) {
        this.renewalstatus = renewalstatus;
    }

    public String getLat() {
        return lat;
    }

    public void setLat(String lat) {
        this.lat = lat;
    }

    public String getLon() {
        return lon;
    }

    public void setLon(String lon) {
        this.lon = lon;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public Appliedpension getAppliedpension4() {
        return appliedpension4;
    }

    public void setAppliedpension4(Appliedpension appliedpension4) {
        this.appliedpension4 = appliedpension4;
    }

    public User getUser3() {
        return user3;
    }

    public void setUser3(User user3) {
        this.user3 = user3;
    }

    @ManyToOne
    @JoinColumn(name="appliedpensionid")
    private Appliedpension appliedpension4;

    @ManyToOne
    @JoinColumn(name="userid")
    private User user3;
}
