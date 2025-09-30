package com.example.Todolistapplication.repository;

import com.example.Todolistapplication.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task,Long> {
}
