package com.example.pension.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Notifications
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer notifyid;
    private LocalDateTime notifydate;
    private String status;

    public Notifications()
    {
    }

    public Notifications(Integer notifyid, LocalDateTime notifydate, String status, User user2, Govtofficials govtofficials3) {
        this.notifyid = notifyid;
        this.notifydate = notifydate;
        this.status = status;
        this.user2 = user2;
        this.govtofficials3 = govtofficials3;
    }

    public Integer getNotifyid() {
        return notifyid;
    }

    public void setNotifyid(Integer notifyid) {
        this.notifyid = notifyid;
    }

    public LocalDateTime getNotifydate() {
        return notifydate;
    }

    public void setNotifydate(LocalDateTime notifydate) {
        this.notifydate = notifydate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public User getUser2() {
        return user2;
    }

    public void setUser2(User user2) {
        this.user2 = user2;
    }

    public Govtofficials getGovtofficials3() {
        return govtofficials3;
    }

    public void setGovtofficials3(Govtofficials govtofficials3) {
        this.govtofficials3 = govtofficials3;
    }

    @ManyToOne
    @JoinColumn(name="userid")
    private User user2;

    @ManyToOne
    @JoinColumn(name="officialsid")
    private Govtofficials govtofficials3;
}
