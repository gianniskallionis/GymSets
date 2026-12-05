package com.giannis.workout_tracker;

import com.jayway.jsonpath.JsonPath;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.junit.jupiter.api.Test;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.hamcrest.Matchers.containsString;


@SpringBootTest
@AutoConfigureMockMvc
class OwnershipTest {

    @Autowired
    private MockMvc mockMvc;

    /**
     * Registers and Logs in a user with the given username and returns his token
     * @param username the username given as a parameter
     * @return the token of the user
     * @throws Exception if user already exists
     */
    private String getTokenByUsername (String username) throws Exception {
    String body = "{\"username\":\"%s\",\"password\":\"test1234\"}".formatted(username);
    mockMvc.perform(post("/auth/register")
            .contentType(MediaType.APPLICATION_JSON)
            .content(body));

    MvcResult result = mockMvc.perform(post("/auth/login")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(body))
            .andExpect(status().isOk())
            .andReturn();

    String json = result.getResponse().getContentAsString();
    return JsonPath.read(json, "$.token");
}

    /**
     * makes an http request to /workouts with the given token and verifies the req goes through
     *
     */
    @Test
    void authTest() throws Exception {
        String token = getTokenByUsername("giannis");

        mockMvc.perform(get("/workouts")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk());
    }


    /**
     *
     * @throws Exception
     */
    @Test
    void foreignWorkoutTest() throws Exception{
        String workoutBody = "{\"name\":\"push\",\"year\":2026,\"month\":12,\"day\":5}";
    String tokenG=getTokenByUsername("giannis");
    String tokenM=getTokenByUsername("maria");
        MvcResult result = mockMvc.perform(post("/workouts") // creates a workout named push
                        .header("Authorization", "Bearer " + tokenG)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(workoutBody))
                .andExpect(status().isOk())
                .andReturn();

        Number workoutId = JsonPath.read(result.getResponse().getContentAsString(), "$.id");
        mockMvc.perform(delete("/workouts/" + workoutId) // Maria tries to delete giannis's  workout
                        .header("Authorization", "Bearer " + tokenM))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/workouts")
                        .header("Authorization", "Bearer " + tokenG))
                .andExpect(status().isOk())  // giannis deletes his own workout
                .andExpect(content().string(containsString("\"id\":" + workoutId)));

    }
    @Test
    void listTest() throws Exception {
        String workoutBody = "{\"name\":\"push\",\"year\":2026,\"month\":12,\"day\":5}";
        String tokenG = getTokenByUsername("giannis");
        String tokenM = getTokenByUsername("maria");
        MvcResult result = mockMvc.perform(post("/workouts")
                        .header("Authorization", "Bearer " + tokenG)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(workoutBody))
                .andExpect(status().isOk())
                .andReturn();

        Number workoutId = JsonPath.read(result.getResponse().getContentAsString(), "$.id");

        mockMvc.perform(get("/workouts")
                        .header("Authorization", "Bearer " + tokenM))
                .andExpect(status().isOk())
                .andExpect(content().string(not(containsString("\"id\":" + workoutId))));
    }

    @Test
    void foreignExerciseTest() throws Exception {
        String exerciseBody = "{\"name\":\"Bench press\",\"primaryMuscle\":\"CHEST\",\"listOfSecondaries\":[\"TRICEPS\"]}";
        String tokenG = getTokenByUsername("giannis");
        String tokenM = getTokenByUsername("maria");
        MvcResult result = mockMvc.perform(post("/exercises")
                        .header("Authorization", "Bearer " + tokenG)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(exerciseBody))
                .andExpect(status().isOk())
                .andReturn();

        Number exerciseId = JsonPath.read(result.getResponse().getContentAsString(), "$.id");

        mockMvc.perform(delete("/exercises/" + exerciseId)
                        .header("Authorization", "Bearer " + tokenM))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/exercises")
                        .header("Authorization", "Bearer " + tokenG))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("\"id\":" + exerciseId)));
    }




}