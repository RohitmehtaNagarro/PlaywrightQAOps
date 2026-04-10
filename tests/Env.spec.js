import{test} from "@playwright/test"

test("Test Env", async({})=>{
    console.log(process.env.URL);
    console.log(process.env.USER);
})