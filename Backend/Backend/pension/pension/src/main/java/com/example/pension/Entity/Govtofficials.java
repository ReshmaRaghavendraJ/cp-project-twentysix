package com.example.pension.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.security.SecureRandom;
import java.util.List;

@Entity
@Getter
@Setter
public class Govtofficials
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer officialsid;
    private String name;
    private String age;
    private String phoneno;
    private String password;
    private String emailid;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    public Govtofficials()
    {
        generatepwd();
    }

    public void generatepwd()
    {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom random = new SecureRandom();
        StringBuilder passwordBuilder = new StringBuilder(8);

        for (int i = 0; i < 8; i++) { // Generate an 8-character password
            int index = random.nextInt(chars.length());
            passwordBuilder.append(chars.charAt(index));
        }
        this.password = passwordBuilder.toString();
    }

    public Govtofficials(Integer officialsid, String age, String name, String phoneno, String emailid, String password, String pic, Department department2, City city1, List<Notifications> notifications2) {
        this.officialsid = officialsid;
        this.age = age;
        this.name = name;
        this.phoneno = phoneno;
        this.emailid = emailid;
        this.password = password;
        this.pic = pic;
        this.department2 = department2;
        this.city1 = city1;
        this.notifications2 = notifications2;
    }

    public Integer getOfficialsid() {
        return officialsid;
    }

    public void setOfficialsid(Integer officialsid) {
        this.officialsid = officialsid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAge() {
        return age;
    }

    public void setAge(String age) {
        this.age = age;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public Department getDepartment2() {
        return department2;
    }

    public void setDepartment2(Department department2) {
        this.department2 = department2;
    }

    public List<Notifications> getNotifications2() {
        return notifications2;
    }

    public void setNotifications2(List<Notifications> notifications2) {
        this.notifications2 = notifications2;
    }

    public City getCity1() {
        return city1;
    }

    public void setCity1(City city1) {
        this.city1 = city1;
    }

    @ManyToOne
    @JoinColumn(name="deptid")
    private Department department2;

    @ManyToOne
    @JoinColumn(name="cityid")
    private City city1;

    @OneToMany(mappedBy = "govtofficials3")
    @JsonIgnore
    private List<Notifications> notifications2;

}
