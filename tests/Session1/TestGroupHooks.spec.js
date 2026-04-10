import { test, expect } from "@playwright/test"

test.beforeAll(async()=>{
    console.log("Inside Test Before All");
})

test.beforeEach(async()=>{
     console.log("Inside Test Before Each");
})

test.afterEach(async()=>{
     console.log("Inside Test After Each");
})

test.afterAll(async()=>{
    console.log("Inside Test After All");
})

test('Test Method 001', async ({page})=>{
     console.log("Inside Describe Test Method 001");
})

test('Test Method 002', async ({page})=>{
     console.log("Inside  Describe Test Method 002");
})

















// test('Test Method 001', async ({page})=>{
//      console.log("Inside Test Method 001");
// })

// test('Test Method 002', async ({page})=>{
//      console.log("Inside Test Method 002");
// })

// test('Test Method 00201', async ({page})=>{
//      console.log("Inside  Describe Test Method 002");
// })

// test('Test Method 00202', async ({page})=>{
     
// })

