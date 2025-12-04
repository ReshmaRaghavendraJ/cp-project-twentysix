package com.example.pension.Repository;

import com.example.pension.Entity.Notifications;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepo extends JpaRepository<Notifications,Integer>
{
}
