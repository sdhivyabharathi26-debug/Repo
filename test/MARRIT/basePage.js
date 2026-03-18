const{test,expect}=require('@playwright/test')
const path = require('node:path');

class BasePage{
    constructor(){
       this.page=page()
 }   
 // launch url
 async launchUrl(url){
    await this.page.goto(url);
 }
 // title
 async title(){
    const title = await this.page.title();
    console.log(title);
 }
 // get Url
 async CurrentUrl(){
    const url = await this.page.url();
    console.log(url);
 }
 // waitforTime
 async waitforTimeout(){
    await this.page.waitforTimeout(5000);
 }
// To close Browser
 async closeBrowser(){
    await this.page.close();
 }
 // To pass the value
 async fill(webelement,value){
    await this.page.locatoe(webelement).fill(value);
 }
 // click
 async btnClick(locator){
    await this.page.locator(locator).click();
 }
 // refresh
 async refresh(){
    await this.page.reload();
 }
 // backward
 async back(){
    await this.page.goBack();
 }
 // forward
 async forward(){
    await this.page.goForward();
 }
// visible
 async visible(){
    await this.page.isvisible();
 }
// enable
 async enable(){
    await this.page.isEnable();
 }
//  hover
 async hover(locateElement){
    await this.page.locator(locateElement).hover();
 }
// doubleClick
 async doubleClick(locateElement){
    await this.page.locator(locateElement).dbClick();
 }
// pressKey
 async pressKey(key){
   await this.page.keyboard.press(key);
 }
// getElementText
 async getElementText(webelement){
   await this.page.locator(webelement).innerText();
 }
//rightClick
 async rightClick(webelement){
   await this.page.locator(webelement).click({button:'right'}); 
 }
// screenshot
 async Screenshot(filename){
   await this.page.screenshot({path:'screenshots {filename}.png'});
 }
// clear
 async clear(webelement){
   await this.page.locator(webelement).clear();
 }
// dragTo
 async dragTo(){
   await this.page.locator(xpath).dragTo();
 }
// selectOption
 async selectOption(xpath){
   await this.page.locator(xpath).click();
 }
//  check
 async check(){
   await this.page.locator(locator).check();
 }
// uncheck
 async uncheck(){
   await this.page.locator(locator).uncheck();
 }

}

 module.exports=BasePage;     