package com.giannis.workout_tracker;

import com.jayway.jsonpath.JsonPath;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.junit.jupiter.api.Test;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;


@SpringBootTest
@AutoConfigureMockMvc
class OwnershipTest {

    @Autowired
    private MockMvc mockMvc;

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


    @Test
    void authTest() throws Exception {
        String token = getTokenByUsername("giannis");

        mockMvc.perform(get("/workouts")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk());
    }










}