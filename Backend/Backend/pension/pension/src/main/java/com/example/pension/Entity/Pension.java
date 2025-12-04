package com.example.pension.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Pension
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer pensionid;
    private String pensionname;
    @Column(length=1000)
    private String description;

    public Pension()
    {
    }

    public Pension(Integer pensionid, String pensionname, String description, Department department1, List<Appliedpension> appliedpension2) {
        this.pensionid = pensionid;
        this.pensionname = pensionname;
        this.description = description;
        this.department1 = department1;
        this.appliedpension2 = appliedpension2;
    }

    public Integer getPensionid() {
        return pensionid;
    }

    public void setPensionid(Integer pensionid) {
        this.pensionid = pensionid;
    }

    public String getPensionname() {
        return pensionname;
    }

    public void setPensionname(String pensionname) {
        this.pensionname = pensionname;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Department getDepartment1() {
        return department1;
    }

    public void setDepartment1(Department department1) {
        this.department1 = department1;
    }

    public List<Appliedpension> getAppliedpension2() {
        return appliedpension2;
    }

    public void setAppliedpension2(List<Appliedpension> appliedpension2) {
        this.appliedpension2 = appliedpension2;
    }

    @ManyToOne
    @JoinColumn(name="deptid")
    private Department department1;

    @OneToMany(mappedBy = "pension2")
    @JsonIgnore
    private List<Appliedpension> appliedpension2;
}
