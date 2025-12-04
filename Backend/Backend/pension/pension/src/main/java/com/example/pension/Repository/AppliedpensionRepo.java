package com.example.pension.Repository;

import com.example.pension.Entity.Appliedpension;
import com.example.pension.Entity.Category;
import com.example.pension.Entity.Department;
import com.example.pension.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AppliedpensionRepo extends JpaRepository<Appliedpension,Integer>
{
    List<Appliedpension> findByCategory1_Department3(Department deptinfo);

    List<Appliedpension> findByUser1(User userinfo);

    List<Appliedpension> findByCategory1_Department3AndStatus(Department deptinfo, String approved);

    List<Appliedpension> findByCategory1(Category categoryinfo);
}
