package com.example.pension.Repository;

import com.example.pension.Entity.Pension;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PensionRepo extends JpaRepository<Pension,Integer>
{
}
