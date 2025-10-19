//string
let myName:string='Geetha';
let myClz='Rishi'
console.log("iam "+myName +" from "+myClz)
//num
let MyAge:number=20
let myProject=30

//boolean
let isProjectCompleted:boolean=false;
let isProjectDevelopment:boolean=true
//undefined
let isProjectCompletionDate:(undefined|string|number)=undefined
isProjectCompletionDate="30-12-2025"
console.log("project completion date:"+isProjectCompletionDate)

//any
let storeAnyThing:any;
storeAnyThing="iam geethanjali"
storeAnyThing=100;
storeAnyThing=true
console.log("storeAnyThing"+storeAnyThing)

//Array
let mySkills:string[]=["html","css","js","nextjs"]
let SkillsProficiency:number[]=[8,3,2,5]
let mySkillsANDProficiency:(string|number)[]=["html",8,"css",7,"js",8]
mySkills.push("Typescript");
SkillsProficiency.push(10)
mySkillsANDProficiency.pop()
console.log("mySkills: "+mySkillsANDProficiency)
console.log("mySkills: "+mySkills)
console.log("mySkills: "+SkillsProficiency)

//tuple structured array
let interviewDetails:[string,string,number]=["Google",'SDE-1',45]
let [companyName,Role,interviewDuration]=interviewDetails
console.log("company:"+companyName)
console.log("Role:"+Role)
console.log("Duration:"+interviewDuration)
//obj
let projectDetails:{
  ProjectName:string,
  projectDescription:string,
  teamSize:number,
  isCompleted?:Boolean//optinal ?
}={
  ProjectName:"Ai reusme builder",
  projectDescription:"sandjdhneijeijeoirk0",
  teamSize:10,
  isCompleted:false
};
console.log("project details",projectDetails)
//enums
enum projectStatus{
  inProgress="Project is in Progress",
  complete="Project is Completed",
  onHold="project is On Hold "
}
console.log("WHat is the Project status")
console.log(projectStatus.inProgress);
let projectStatus=projectStatus.inProgress;
if(projectStatus==="project is in progress"){
  console.log("project is being delayed");
}


//interface
interface StudentDetails{
  studentName:string,
  studentRollNo:number
}
let a:StudentDetails={studentName:"getha",studentRollNo:50}
console.log("student Details: ",a)

interface projectDetailsInterface
{
  projectName:string,
  projectDescription:string,
  projectStack:string[],
  projectFeatures:string[]
}

console.log("student Details:" a);
let myProject:projectDetailsInterface={
  projectName:"video",
  projectDescription:"hdwedhwudj",
  projectStack:["html","css"],
  projectFeatures:["rjfw","wudj"]
}
console.log(myProject.projectStack)

//Functions
function addTwoNumbers(a:number,b:number):number{
  return a+b;
}
console.log(addTwoNumbers(4,3))

function addTwoNumber(a:number,b:number):void{
 console.log(addTwoNumber(4,3))
}
//try catch
function trail(raiseError:boolean):void{
  try{
    if (raiseError){
      throw new Error("An error occured");
    }
    else{
      console.log("no error")
    }
  }catch(ex){
    console.log("error catch",ex)
  }
}
trail(false)
trail(true)
console.log()