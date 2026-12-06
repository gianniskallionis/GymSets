package com.giannis.workout_tracker.controller;

import com.giannis.workout_tracker.model.User;
import com.giannis.workout_tracker.repository.ExerciseRepository;
import com.giannis.workout_tracker.repository.UserRepository;
import com.giannis.workout_tracker.repository.WorkoutRepository;
import com.giannis.workout_tracker.repository.WorkoutSetRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
public class AccountController {
    private final UserRepository userRepository;
    private final WorkoutSetRepository workoutSetRepository;
    private final WorkoutRepository workoutRepository;
    private final  ExerciseRepository exerciseRepository;

    @Transactional
    @DeleteMapping("/account")
    public void deleteUser(Authentication authentication){

        workoutRepository.deleteAll(workoutRepository.findByUserUsername(authentication.getName()));
        exerciseRepository.deleteAll(exerciseRepository.findByUserUsername(authentication.getName()));
        userRepository.findByUsername(authentication.getName()).ifPresent(userRepository::delete);
    }






    public AccountController(UserRepository userRepository, WorkoutSetRepository workoutSetRepository, WorkoutRepository workoutRepository, ExerciseRepository exerciseRepository) {
        this.userRepository=userRepository;
        this.workoutSetRepository = workoutSetRepository;
        this.workoutRepository = workoutRepository;
        this.exerciseRepository = exerciseRepository;
    }
}

