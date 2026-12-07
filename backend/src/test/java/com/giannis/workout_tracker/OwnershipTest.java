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
import java.time.LocalDate;
import static org.hamcrest.Matchers.closeTo;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;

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

    @Test
    void deleteUserTest() throws Exception{

        String tokenK = getTokenByUsername("keep");
        String tokenD = getTokenByUsername("delete");
        String workoutBody = "{\"name\":\"push\",\"year\":2026,\"month\":12,\"day\":5}";


        MvcResult resultWKeep = mockMvc.perform(post("/workouts")  //  Keep creates a workout
                        .header("Authorization", "Bearer " + tokenK)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(workoutBody))
                .andExpect(status().isOk())
                .andReturn();

        MvcResult resultW = mockMvc.perform(post("/workouts")  //  Delete creates a workout
                        .header("Authorization", "Bearer " + tokenD)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(workoutBody))
                .andExpect(status().isOk())
                .andReturn();

        String exerciseBody = "{\"name\":\"Bench press\",\"primaryMuscle\":\"CHEST\",\"listOfSecondaries\":[\"TRICEPS\"]}";
        MvcResult resultE = mockMvc.perform(post("/exercises") //  Delete creates an exercise
                        .header("Authorization", "Bearer " + tokenD)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(exerciseBody))
                .andExpect(status().isOk())
                .andReturn();

        Number workoutIdD = JsonPath.read(resultW.getResponse().getContentAsString(), "$.id");
        Number exerciseIdD = JsonPath.read(resultE.getResponse().getContentAsString(), "$.id");
        Number workoutIdK = JsonPath.read(resultWKeep.getResponse().getContentAsString(), "$.id");

        String setBody = "{\"exerciseId\":" + exerciseIdD + ",\"kg\":50,\"reps\":8}";
        mockMvc.perform(post("/workouts/" + workoutIdD + "/sets")
                        .header("Authorization", "Bearer " + tokenD)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(setBody))
                .andExpect(status().isOk());


          mockMvc.perform(delete("/account")   // Delete , deletes his account
                  .header("Authorization", "Bearer " + tokenD) )
                  .andExpect(status().isOk());


        mockMvc.perform(get("/workouts")
                        .header("Authorization", "Bearer " + tokenD))
                .andExpect(status().isUnauthorized()); // Delete, tries to get deleted workouts and gets 401


        mockMvc.perform(get("/workouts")
                        .header("Authorization", "Bearer " + tokenK))
                .andExpect(status().isOk())  // Keep gets  his own workout
                .andExpect(content().string(containsString("\"id\":" + workoutIdK)));




    }
    @Test
    void weeklyVolumeTest() throws Exception {
        String tokenU = getTokenByUsername("weeklyuser");
        String tokenO = getTokenByUsername("weeklyother");

        String exerciseBody = "{\"name\":\"Bench press\",\"primaryMuscle\":\"CHEST\",\"listOfSecondaries\":[\"TRICEPS\"]}";
        MvcResult resultE = mockMvc.perform(post("/exercises")  // creates an exercise
                        .header("Authorization", "Bearer " + tokenU)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(exerciseBody))
                .andExpect(status().isOk())
                .andReturn();
        Number exerciseId = JsonPath.read(resultE.getResponse().getContentAsString(), "$.id");

        LocalDate today = LocalDate.now();
        LocalDate old = today.minusDays(8); // always before the current week
        String todayBody = "{\"name\":\"thisweek\",\"year\":%d,\"month\":%d,\"day\":%d}" // Today's date
                .formatted(today.getYear(), today.getMonthValue(), today.getDayOfMonth());
        String oldBody = "{\"name\":\"oldweek\",\"year\":%d,\"month\":%d,\"day\":%d}"  // Old date
                .formatted(old.getYear(), old.getMonthValue(), old.getDayOfMonth());

        MvcResult resultToday = mockMvc.perform(post("/workouts") // create a workout for today
                        .header("Authorization", "Bearer " + tokenU)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(todayBody))
                .andExpect(status().isOk())
                .andReturn();
        Number todayWorkoutId = JsonPath.read(resultToday.getResponse().getContentAsString(), "$.id");

        MvcResult resultOld = mockMvc.perform(post("/workouts")  // creating an OLD workout ( doesn't count in weekly volume)
                        .header("Authorization", "Bearer " + tokenU)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(oldBody))
                .andExpect(status().isOk())
                .andReturn();
        Number oldWorkoutId = JsonPath.read(resultOld.getResponse().getContentAsString(), "$.id");

        String setBody = "{\"exerciseId\":" + exerciseId + ",\"kg\":50,\"reps\":8}";

        for (int i = 0; i < 2; i++) { // 2 sets in this week's workout
            mockMvc.perform(post("/workouts/" + todayWorkoutId + "/sets")
                            .header("Authorization", "Bearer " + tokenU)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(setBody))
                    .andExpect(status().isOk());
        }
        for (int i = 0; i < 3; i++) { // 3 sets in the old workout, they must not be counted
            mockMvc.perform(post("/workouts/" + oldWorkoutId + "/sets")
                            .header("Authorization", "Bearer " + tokenU)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(setBody))
                    .andExpect(status().isOk());
        }

        mockMvc.perform(get("/workouts/weekly-volume") // only the 2 sets of this week: chest 2, triceps 2/3
                        .header("Authorization", "Bearer " + tokenU))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.CHEST").value(2.0))
                .andExpect(jsonPath("$.TRICEPS").value(closeTo(2.0 / 3, 0.0001)));

        mockMvc.perform(get("/workouts/weekly-volume") // another user has no data, so he gets an empty result
                        .header("Authorization", "Bearer " + tokenO))
                .andExpect(status().isOk())
                .andExpect(content().string("{}"));

        mockMvc.perform(get("/workouts/weekly-volume")) // without a token
                .andExpect(status().isUnauthorized());
    }
    @Test
    void updateSetTest() throws Exception {
        String tokenO = getTokenByUsername("setowner");
        String tokenI = getTokenByUsername("setintruder");

        MvcResult resultE = mockMvc.perform(post("/exercises")  // owner creates an exercise
                        .header("Authorization", "Bearer " + tokenO)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Bench press\",\"primaryMuscle\":\"CHEST\",\"listOfSecondaries\":[\"TRICEPS\"]}"))
                .andExpect(status().isOk())
                .andReturn();
        Number exerciseId = JsonPath.read(resultE.getResponse().getContentAsString(), "$.id");

        MvcResult resultW = mockMvc.perform(post("/workouts") // owner creates a workout
                        .header("Authorization", "Bearer " + tokenO)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"push\",\"year\":2026,\"month\":12,\"day\":5}"))
                .andExpect(status().isOk())
                .andReturn();
        Number workoutId = JsonPath.read(resultW.getResponse().getContentAsString(), "$.id");

        MvcResult resultS = mockMvc.perform(post("/workouts/" + workoutId + "/sets") // owner creates a set
                        .header("Authorization", "Bearer " + tokenO)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"exerciseId\":" + exerciseId + ",\"kg\":50,\"reps\":8}"))
                .andExpect(status().isOk())
                .andReturn();
        Number setId = JsonPath.read(resultS.getResponse().getContentAsString(), "$.setId");

        mockMvc.perform(put("/sets/" + setId) //  owner changes his set
                        .header("Authorization", "Bearer " + tokenO)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"kg\":60,\"reps\":10}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.kg").value(60.0))
                .andExpect(jsonPath("$.reps").value(10));

        mockMvc.perform(get("/workouts/" + workoutId + "/sets") // the change is saved
                        .header("Authorization", "Bearer " + tokenO))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].kg").value(60.0))
                .andExpect(jsonPath("$[0].reps").value(10));

        mockMvc.perform(put("/sets/" + setId) // another user cannot change it
                        .header("Authorization", "Bearer " + tokenI)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"kg\":1,\"reps\":1}"))
                .andExpect(status().isNotFound());

        mockMvc.perform(put("/sets/" + setId) // negative weight is rejected
                        .header("Authorization", "Bearer " + tokenO)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"kg\":-5,\"reps\":10}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void repeatWorkoutTest() throws Exception {
        String tokenO = getTokenByUsername("repeatowner");
        String tokenI = getTokenByUsername("repeatintruder");

        MvcResult resultE = mockMvc.perform(post("/exercises")  // owner creates an exercise
                        .header("Authorization", "Bearer " + tokenO)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Bench press\",\"primaryMuscle\":\"CHEST\",\"listOfSecondaries\":[\"TRICEPS\"]}"))
                .andExpect(status().isOk())
                .andReturn();
        Number exerciseId = JsonPath.read(resultE.getResponse().getContentAsString(), "$.id");

        MvcResult resultW = mockMvc.perform(post("/workouts") // owner creates a workout
                        .header("Authorization", "Bearer " + tokenO)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"push\",\"year\":2026,\"month\":1,\"day\":5}"))
                .andExpect(status().isOk())
                .andReturn();
        Number workoutId = JsonPath.read(resultW.getResponse().getContentAsString(), "$.id");

        for (String setBody : new String[]{    // owner creates 2 sets
                "{\"exerciseId\":" + exerciseId + ",\"kg\":50,\"reps\":8}",
                "{\"exerciseId\":" + exerciseId + ",\"kg\":60,\"reps\":6}"}) {
            mockMvc.perform(post("/workouts/" + workoutId + "/sets")
                            .header("Authorization", "Bearer " + tokenO)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(setBody))
                    .andExpect(status().isOk());
        }

        mockMvc.perform(post("/workouts/" + workoutId + "/repeat") // another user cannot repeat it
                        .header("Authorization", "Bearer " + tokenI))
                .andExpect(status().isNotFound());

        LocalDate today = LocalDate.now();
        MvcResult resultR = mockMvc.perform(post("/workouts/" + workoutId + "/repeat") // owner repeats the creation of the workout
                        .header("Authorization", "Bearer " + tokenO))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("push"))
                .andExpect(jsonPath("$.year").value(today.getYear()))
                .andExpect(jsonPath("$.month").value(today.getMonthValue()))
                .andExpect(jsonPath("$.day").value(today.getDayOfMonth()))
                .andReturn();
        Number newId = JsonPath.read(resultR.getResponse().getContentAsString(), "$.id");

        mockMvc.perform(get("/workouts/" + newId + "/sets") // the copy has the same two sets
                        .header("Authorization", "Bearer " + tokenO))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].kg").value(50.0))
                .andExpect(jsonPath("$[0].reps").value(8))
                .andExpect(jsonPath("$[1].kg").value(60.0))
                .andExpect(jsonPath("$[1].reps").value(6));

        mockMvc.perform(get("/workouts/" + workoutId + "/sets") // the original is untouched
                        .header("Authorization", "Bearer " + tokenO))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }




}