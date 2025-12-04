package com.example.pension.Repository;

import com.example.pension.Entity.Appliedpension;
import com.example.pension.Entity.Renewal;
import com.example.pension.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RenewalRepo extends JpaRepository<Renewal,Integer>
{
    List<Renewal> findByAppliedpension4(Appliedpension appliedpensioninfo);

    List<Renewal> findByUser3(User userinfo);
}
