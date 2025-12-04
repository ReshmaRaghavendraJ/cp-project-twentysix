package com.example.pension.Repository;

import com.example.pension.Entity.City;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CityRepo extends JpaRepository<City,Integer>
{
}
