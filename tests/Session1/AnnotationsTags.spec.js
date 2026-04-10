import {test} from '@playwright/test'

test('Test 001', async()=>{
    console.log('Inside Test001');
})

test.skip('Test 002', async()=>{
    console.log('Inside Test002');
})


test('Test 003', async()=>{
    console.log('Inside Test003');
})

test.fixme('Test 004', async()=>{
    console.log('Inside Test004');
})

test('Test 005', async()=>{
    test.slow();
    console.log('Inside Test005');
})

test('Test 006', async()=>{
    test.fail();
    console.log('Inside Test006');
})



test('Test 007 @smoke', async()=>{
    console.log('Inside Test007');
})


test('Test 008 @regression', async()=>{
    console.log('Inside Test008');
})

test('Test 009',{tag: '@run'}, async()=>{
    console.log('Inside Test009');
})

