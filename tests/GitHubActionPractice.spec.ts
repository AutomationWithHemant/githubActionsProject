import {test,expect} from "@playwright/test";
import { AsyncLocalStorage } from "node:async_hooks";

test("Practice Test1", async({page})=>{
    console.log("Starting practice test 1");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    expect(page).toHaveTitle("Swag Labs")
    console.log("End Practice Test 1 ")
})

test("Practice Test2", async({page})=>{
    console.log("Starting practice test 2");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    expect(page).toHaveTitle("Swag Labs wrong")
    console.log("End Practice Test 2 ")
})