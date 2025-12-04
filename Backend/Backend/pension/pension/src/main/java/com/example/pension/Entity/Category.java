package com.example.pension.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Category
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer categoryid;
    private String category;

    public Category()
    {
    }

    public Category(Integer categoryid, String category, List<Appliedpension> appliedpension1, List<Department> department3) {
        this.categoryid = categoryid;
        this.category = category;
        this.appliedpension1 = appliedpension1;
        this.department3 = department3;
    }

    public Integer getCategoryid() {
        return categoryid;
    }

    public void setCategoryid(Integer categoryid) {
        this.categoryid = categoryid;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public List<Appliedpension> getAppliedpension1() {
        return appliedpension1;
    }

    public void setAppliedpension1(List<Appliedpension> appliedpension1) {
        this.appliedpension1 = appliedpension1;
    }

    public List<Department> getDepartment3() {
        return department3;
    }

    public void setDepartment3(List<Department> department3) {
        this.department3 = department3;
    }

    @OneToMany(mappedBy = "category1")
    @JsonIgnore
    private List<Appliedpension> appliedpension1;

    @OneToMany(mappedBy="category2")
    @JsonIgnore
    private List<Department> department3;
}
