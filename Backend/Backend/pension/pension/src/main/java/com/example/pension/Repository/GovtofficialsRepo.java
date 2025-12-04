package com.example.pension.Repository;

import com.example.pension.Entity.Govtofficials;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GovtofficialsRepo extends JpaRepository<Govtofficials,Integer>
{
    Optional<Govtofficials> findByEmailid(String emailid);
}
