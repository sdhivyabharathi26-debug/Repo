describe("All Suite",function(){

    it('Test Case 1',function(){

        console.log("Test 1-Create Account")  
    })
    it('Test Case 2',function(){
    
        console.log("Test 2-Login")
    })    

    before('Before Suite',function(){

        console.log("Browser Launch")
    })

    after('after suite',function(){
        console.log('Browser Close')
        
    })
    beforeEach('Before Each Test',function(){
        console.log('Before Test')
    })

    afterEach('After Each Test',function(){
        console.log('After Test')

    })
})
