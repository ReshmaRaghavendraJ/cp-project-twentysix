package com.example.pension.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Department
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer deptid;
    private String deptname;
    @Column(length = 1000)
    private String description;

    public Department()
    {
    }

    public Department(Integer deptid, String deptname, String description, Category category2, List<Pension> pension1, List<Govtofficials> govtofficials1) {
        this.deptid = deptid;
        this.deptname = deptname;
        this.description = description;
        this.category2 = category2;
        this.pension1 = pension1;
        this.govtofficials1 = govtofficials1;
    }

    public Integer getDeptid() {
        return deptid;
    }

    public void setDeptid(Integer deptid) {
        this.deptid = deptid;
    }

    public String getDeptname() {
        return deptname;
    }

    public void setDeptname(String deptname) {
        this.deptname = deptname;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<Govtofficials> getGovtofficials1() {
        return govtofficials1;
    }

    public void setGovtofficials1(List<Govtofficials> govtofficials1) {
        this.govtofficials1 = govtofficials1;
    }

    public List<Pension> getPension1() {
        return pension1;
    }

    public void setPension1(List<Pension> pension1) {
        this.pension1 = pension1;
    }

    public Category getCategory2() {
        return category2;
    }

    public void setCategory2(Category category2) {
        this.category2 = category2;
    }

    @OneToMany(mappedBy = "department2")
    @JsonIgnore
    private List<Govtofficials> govtofficials1;

    @OneToMany(mappedBy = "department1")
    @JsonIgnore
    private List<Pension> pension1;

    @ManyToOne
    @JoinColumn(name="categoryid")
    private Category category2;
}
