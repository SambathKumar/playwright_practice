testResults = ["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"]
let passCnt=0;
let failCnt=0;
let skipCnt=0;
let totTstCnt=0

for(; testResults[totTstCnt];totTstCnt++){
    if(testResults[totTstCnt] === "pass")
        passCnt++;
    else if(testResults[totTstCnt] === "fail")
        ++failCnt;
    else if(testResults[totTstCnt] === "skip")
        ++skipCnt;
}
console.log("Total tests:",totTstCnt, "Passed:", passCnt, "Failed:", failCnt, "Skipped:", skipCnt, "Pass Rate:", passCnt/totTstCnt*100,"% VERDICT:");
   
if(passCnt===totTstCnt)
        console.log("Ready for release");
    else if(passCnt>=2)
        console.log("Minor failures.Review before release.");
    else if(passCnt>2)
        console.log("Block release.");

 

