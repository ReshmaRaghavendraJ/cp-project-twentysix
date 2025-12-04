package com.example.pension.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;

@Entity
@Getter
@Setter

public class Appliedpension
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer appliedpensionid;
    private Integer age;
    private String gender;
    private String address;
    private String phoneno;
    private String aadharcardno;
    private String dob;
    private LocalDateTime createddate;
    private String status;
    private LocalDateTime approverejectdate;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String doc;

    public Appliedpension()
    {
    }

    public Appliedpension(Integer appliedpensionid, Integer age, String gender, String address, String phoneno, String aadharcardno, String dob, LocalDateTime createddate, LocalDateTime approverejectdate, String status, String pic, String doc, Category category1, User user1, Pension pension2, List<Renewal> renewal1) {
        this.appliedpensionid = appliedpensionid;
        this.age = age;
        this.gender = gender;
        this.address = address;
        this.phoneno = phoneno;
        this.aadharcardno = aadharcardno;
        this.dob = dob;
        this.createddate = createddate;
        this.approverejectdate = approverejectdate;
        this.status = status;
        this.pic = pic;
        this.doc = doc;
        this.category1 = category1;
        this.user1 = user1;
        this.pension2 = pension2;
        this.renewal1 = renewal1;
    }

    public Integer getAppliedpensionid() {
        return appliedpensionid;
    }

    public void setAppliedpensionid(Integer appliedpensionid) {
        this.appliedpensionid = appliedpensionid;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getAadharcardno() {
        return aadharcardno;
    }

    public void setAadharcardno(String aadharcardno) {
        this.aadharcardno = aadharcardno;
    }

    public String getDob() {
        return dob;
    }

    public void setDob(String dob) {
        this.dob = dob;
    }

    public LocalDateTime getCreateddate() {
        return createddate;
    }

    public void setCreateddate(LocalDateTime createddate) {
        this.createddate = createddate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getApproverejectdate() {
        return approverejectdate;
    }

    public void setApproverejectdate(LocalDateTime approverejectdate) {
        this.approverejectdate = approverejectdate;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public String getDoc() {
        return doc;
    }

    public void setDoc(String doc) {
        this.doc = doc;
    }

    public Category getCategory1() {
        return category1;
    }

    public void setCategory1(Category category1) {
        this.category1 = category1;
    }

    public Pension getPension2() {
        return pension2;
    }

    public void setPension2(Pension pension2) {
        this.pension2 = pension2;
    }

    public User getUser1() {
        return user1;
    }

    public void setUser1(User user1) {
        this.user1 = user1;
    }

    public List<Renewal> getRenewal1() {
        return renewal1;
    }

    public void setRenewal1(List<Renewal> renewal1) {
        this.renewal1 = renewal1;
    }

    @ManyToOne
    @JoinColumn(name="categoryid")
    private Category category1;

    @ManyToOne
    @JoinColumn(name="pensionid")
    private Pension pension2;

    @ManyToOne
    @JoinColumn(name="userid")
    private User user1;

    @OneToMany(mappedBy = "appliedpension4")
    @JsonIgnore
    private List<Renewal> renewal1;
}
